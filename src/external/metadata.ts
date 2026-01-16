import axios, { AxiosResponse } from "axios";
import { MetadataResponse } from "@/pkg/event/types";
import ChainConfig from "@/config";

// NOTE: (by @ddee_dev) may data at that block is pruned we can fix it by using 'latest' as height as query filter to fetch at lastst block
export async function getMetadata(
  tokenID: bigint,
  blockNumber: number,
  chainConfig: ChainConfig
): Promise<AxiosResponse<MetadataResponse, any>> {
  const strBlockNumber = blockNumber.toString() || "latest";

  let api_url = chainConfig.METADATA_API;

  if (chainConfig.METADATA_API.endsWith("/")) {
    api_url = chainConfig.METADATA_API.slice(0, chainConfig.METADATA_API.length - 1);
  }

  const queryPath = `${api_url}/${chainConfig.NFT_SCHEMA}/${tokenID.toString()}?name=true&withGlobal=false&height=${strBlockNumber}`;
  const result = await axios.get<MetadataResponse>(queryPath);
  return result;
}
