import {
  BlockHeader,
  DataHandlerContext,
  EvmBatchProcessor,
  EvmBatchProcessorFields,
  Log as _Log,
  Transaction as _Transaction,
} from "@subsquid/evm-processor";
import { Store } from "@subsquid/typeorm-store";
import { EventType } from "@/model/generated";

export type Fields = EvmBatchProcessorFields<typeof EvmBatchProcessor>;
export type Context = DataHandlerContext<Store, Fields>;
export type Block = BlockHeader<Fields>;
export type Log = _Log<Fields>;
export type Transaction = _Transaction<Fields>;

export interface TransferEventData {
  id: string;
  blockNumber: bigint;
  timestamp: Date;
  txHash: string;
  from: string;
  to: string;
  tokenId: bigint;
  contractAddress: string;
}

export interface NFTEventData {
  id: string;
  blockNumber: bigint;
  timestamp: Date;
  txHash: string;
  eventType: EventType;
  from?: string;
  to?: string;
  tokenId?: bigint;
  operator?: boolean;
  contractAddress?: string;
}

export type NFTEvent = {
  transferEvent: TransferEventData | null;
  nftEventData: NFTEventData | null;
};
