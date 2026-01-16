import { In } from "typeorm";
import { Context, NFTEventData } from "../pkg/event/types";
import { getOrRegister } from "./account";
import { Account, NFTEvents } from "@/model/transformed";
import { NFT, NFTAttribute } from "@/model/transformed";
import { EventType } from "@/model/generated";
import ChainConfig from "@/config";
import { getMetadata } from "@/external/metadata";

export async function EventStorage(
  ctx: Context,
  nftEventDataList: NFTEventData[],
  nft: NFT,
  chainConfig: ChainConfig
): Promise<void> {
  console.log(
    `Processing ${nftEventDataList.length} Event in blocks ${ctx.blocks[0]?.header.height} - ${ctx.blocks[ctx.blocks.length - 1]?.header.height}`
  );

  const uniqueEventMap = new Map<string, NFTEventData>();
  for (const event of nftEventDataList) {
    if (!uniqueEventMap.has(event.id)) {
      uniqueEventMap.set(event.id, event);
    }
  }
  const uniqueEvents = Array.from(uniqueEventMap.values());

  let accountIds = new Set<string>();
  for (let e of uniqueEvents) {
    if (e.from) accountIds.add(e.from);
    if (e.to) accountIds.add(e.to);
  }

  let accounts = await ctx.store
    .findBy(Account, { id: In([...accountIds]) })
    .then((q) => new Map(q.map((i) => [i.id, i])));
  // Create missing accounts
  for (let accountId of accountIds) {
    getOrRegister(accounts, accountId);
  }
  const accountsArray = Array.from(accounts.values());
  await ctx.store.upsert(accountsArray);
  let nftEventStore: NFTEvents[] = [];
  let mintNFTEvent: NFTEvents[] = [];
  for (let t of uniqueEvents) {
    let { id, blockNumber, timestamp, txHash, from, to, tokenId, operator, eventType } = t;

    // get new token that never fetch
    if (eventType == EventType.safeMintEvent) {
      mintNFTEvent.push(
        new NFTEvents({
          id,
          eventType,
          blockNumber,
          timestamp,
          txHash,
          from,
          to,
          tokenId,
          operator,
          nft,
        })
      );
    }

    nftEventStore.push(
      new NFTEvents({
        id,
        eventType,
        blockNumber,
        timestamp,
        txHash,
        from,
        to,
        tokenId,
        operator,
        nft,
      })
    );
  }

  if (nftEventStore.length > 0) {
    await ctx.store.upsert(nftEventStore);
  }

  if (mintNFTEvent.length > 0 && chainConfig.fetchMetdadata()) {
    let metadata: NFTAttribute[] = [];
    for (const mint of mintNFTEvent) {
      const metadata = await getMetadata(mint.tokenId, Number(mint.blockNumber), chainConfig);
      if (metadata.data.statusCode) {
        continue;
      }
    }
  }
}
