import axios, { AxiosResponse } from "axios";
import { MetadataResponse } from "@/pkg/event/types";
import ChainConfig from "@/config";

export async function getMetadata(
  tokenID: bigint,
  blockNumber: number,
  chainConfig: ChainConfig
): Promise<AxiosResponse<MetadataResponse, any>> {
  const strBlockNumber = blockNumber.toString();
  const queryPath = `${chainConfig.METADATA_API}/${chainConfig.NFT_SCHEMA}/${tokenID.toString()}?name=true&withGlobal=false&height=${strBlockNumber}`;

  const result = await axios.get<MetadataResponse>(queryPath);
  return result;
}
