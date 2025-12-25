import { In } from "typeorm";
import { Context, TransferEventData } from '../event/types';
import { getOrRegister } from '../handler/account';
import { Account, Transfer } from '@/model/transformed';
import { NFT } from "@/model/transformed";
export async function TransferStorage(ctx: Context, transferDataList: TransferEventData[], nft: NFT): Promise<void> {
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

    let accounts = await ctx.store.findBy(Account, { id: In([...accountIds]) }).then((q) => new Map(q.map((i) => [i.id, i])));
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
                nft: nft,
            })
        );
    }

    if (transfersStore.length > 0) {
        await ctx.store.upsert(transfersStore);
    }
}