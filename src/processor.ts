import {
  EvmBatchProcessor,
  Log as _Log,
  Transaction as _Transaction,
} from "@subsquid/evm-processor";
import ChainConfig from "./config/config";
import * as certABI from "@/abi/cert";

export async function Processor(
  chain: ChainConfig,
): Promise<EvmBatchProcessor> {
  try {
    const contractList = chain.getContractList();
    if (
      !contractList ||
      contractList.length < 1 ||
      !chain.getRPC() ||
      !chain.getFromBlock()
    ) {
      throw new Error(`Configuration for chain ${chain} is incomplete.`);
    }

    const toIndexContract = Array.isArray(contractList)
      ? contractList
      : [contractList];
    console.log(
      `Setting up processor for contracts: ${toIndexContract.join(", ")}`,
    );

    const topics: string[] | undefined = [
      certABI.events.Approval.topic,
      certABI.events.ApprovalForAll.topic,
      certABI.events.EIP712DomainChanged.topic,
      certABI.events.OwnershipTransferred.topic,
      certABI.events.PermitForAllUsed.topic,
      certABI.events.PermitUsed.topic,
      certABI.events.Transfer.topic,
    ];

    const unique_topic = [...new Set(topics)];

    const processor = new EvmBatchProcessor()
      .setGateway(chain.getGateway())
      .setRpcEndpoint({
        url: chain.getRPC(),
        rateLimit: 10,
      })
      .setFinalityConfirmation(10)
      .setFields({
        log: {
          topics: true,
          data: true,
          logIndex: true,
        },
        transaction: {
          hash: true,
          from: true,
          to: true,
        },
      })
      .addLog({
        address: toIndexContract,
        topic0: unique_topic,
        transaction: true,
      })
      .setBlockRange({ from: chain.getFromBlock() });
    return processor;
  } catch (error) {
    console.error("PROCESSOR ERROR", error);
    throw error;
  }
}
