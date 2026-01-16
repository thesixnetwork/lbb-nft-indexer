import { TypeormDatabase } from "@subsquid/typeorm-store";
import ChainConfig, { CONFIG, SupportedChain, DBCONFIG } from "@/config";
import { Processor } from "./processor";
import { TransferEventData, NFTEventData } from "./pkg/event/types";
import { CertificateEventFilter } from "./pkg/event/cert";
import { NFT } from "./model/transformed";
import { getOrDecodeNFT, TransferStorage, EventStorage } from "./controller";

async function main(chain: SupportedChain): Promise<any> {
  console.log(`Starting indexer for chain: ${chain}`);
  const chainConfig = new ChainConfig(chain);
  try {
    const processor = await Processor(chainConfig);

    const db = new TypeormDatabase({
      supportHotBlocks: true,
      stateSchema: DBCONFIG.INDEXER_SCHEMA,
    });
    console.log(`STATE_SCHEMA environment variable:`, DBCONFIG.INDEXER_SCHEMA);
    console.log(`INDEXER NUMBER: `, DBCONFIG.INDEXER_NUMBER);
    console.log(`Processor configured for ${chain} with gateway: ${CONFIG[chain].GateWay}`);
    console.log(`Using RPC endpoint: ${CONFIG[chain].RPC}`);

    processor.run(db, async (ctx) => {
      try {
        let allTransferData: TransferEventData[] = [];
        let allOtherEventsData: NFTEventData[] = [];
        for (let block of ctx.blocks) {
          const blockNumber = block.header.height;
          const timestamp = block.header.timestamp;

          for (let log of block.logs) {
            const topic = log.topics[0];
            const nftEvent = CertificateEventFilter(topic, blockNumber, timestamp, log);

            if (nftEvent && nftEvent.nftEventData) {
              allOtherEventsData.push(nftEvent.nftEventData);
            }

            if (nftEvent && nftEvent.transferEvent) {
              allTransferData.push(nftEvent.transferEvent);
            }
          }
        }

        let nft: NFT | undefined;
        const contractAddress = chainConfig.getNFTAddress() ? chainConfig.NFT_ADDRESS : CONFIG[chain].NFT_ADDRESS;

        if (allOtherEventsData.length > 0 || allTransferData.length > 0) {
          // init nft contract if doesn't exist
          nft = await ctx.store.get(NFT, contractAddress);

          if (nft == null) {
            console.log(`Token not found in database, fetching from contract: ${contractAddress}`);
            try {
              nft = await getOrDecodeNFT(ctx, contractAddress);
              await ctx.store.insert(nft);
              console.log(`Token ${nft.symbol} inserted successfully`);
            } catch (error) {
              console.error(`Failed to fetch token ${contractAddress}:`, error);
              throw error;
            }
          }
        }

        if (allTransferData.length > 0) {
          await TransferStorage(
            ctx,
            allTransferData,
            nft ? nft : (nft = await getOrDecodeNFT(ctx, contractAddress)),
            chainConfig
          );
        }

        if (allOtherEventsData.length > 0) {
          await EventStorage(
            ctx,
            allOtherEventsData,
            nft ? nft : (nft = await getOrDecodeNFT(ctx, contractAddress)),
            chainConfig
          );
        }
      } catch (error) {
        console.error("Error in processing loop:", error);
        throw error;
      }
    });
  } catch (error) {
    console.error(`Error in main function for chain ${chain}:`, error);
    throw error;
  }
}

main("TESTNET")
  .then((res: any) => {
    console.log("Running Indexer successful");
  })
  .catch((e: any) => {
    console.error("Indexer error:", e);
    process.exit(1);
  });
