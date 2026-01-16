import { In } from "typeorm";
import { Context, TransferEventData } from "@/pkg/event/types";
import { getOrRegister } from "./account";
import { Account, Transfer, NFT, NFTAttribute } from "@/model/transformed";
import ChainConfig from "@/config";
import { getMetadata } from "@/external/metadata";

export async function TransferStorage(
  ctx: Context,
  transferDataList: TransferEventData[],
  nft: NFT,
  chainConfig: ChainConfig
): Promise<void> {
  console.log(
    `Processing ${transferDataList.length} transfers in blocks ${ctx.blocks[0]?.header.height} - ${ctx.blocks[ctx.blocks.length - 1]?.header.height}`
  );

  const uniqueTransfersMap = new Map<string, TransferEventData>();
  for (const transfer of transferDataList) {
    if (!uniqueTransfersMap.has(transfer.id)) {
      uniqueTransfersMap.set(transfer.id, transfer);
    }
  }
  const uniqueTransfers = Array.from(uniqueTransfersMap.values());

  let accountIds = new Set<string>();
  for (let t of uniqueTransfers) {
    accountIds.add(t.from);
    accountIds.add(t.to);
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
  let transfersStore: Transfer[] = [];
  for (let t of uniqueTransfers) {
    let { id, blockNumber, timestamp, txHash, from, to, tokenId } = t;
    transfersStore.push(
      new Transfer({
        id,
        blockNumber,
        timestamp,
        txHash,
        from,
        to,
        tokenId,
        nft,
      })
    );
  }

  if (transfersStore.length > 0) {
    await ctx.store.upsert(transfersStore);

    if (chainConfig.fetchMetdadata()) {
      let nftAttributes: NFTAttribute[] = [];
      for (const tx of transfersStore) {
        const response = await getMetadata(tx.tokenId, Number(tx.blockNumber), chainConfig);
        if (response.data.statusCode) {
          console.log(`Failed to fetch metadata for tokenId ${tx.tokenId}`);
          continue;
        }
        const metadata = response.data;
        const attributeMap = new Map<string, string>();
        const attributes = metadata.attributes;
        for (const attr of attributes) {
          attributeMap.set(attr.name, attr.value);
        }

        const nftAttribute = new NFTAttribute({
          id: `${nft.contractAddress}-${tx.tokenId}`,
          contractAddress: nft.contractAddress,
          status: attributeMap.get("status") || "",
          weight: attributeMap.get("weight") || "",
          certNumber: attributeMap.get("cert_number") || "",
          customerId: attributeMap.get("customer_id") || "",
          issueDate: attributeMap.get("issue_date") || "",
          activeStatus: attributeMap.get("active_status") || "",
        });

        nftAttributes.push(nftAttribute);
      }

      if (nftAttributes.length > 0) {
        await ctx.store.upsert(nftAttributes);
        console.log(`Stored ${nftAttributes.length} NFT attributes`);
      }
    }
  }
}
