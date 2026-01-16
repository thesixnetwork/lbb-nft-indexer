import * as certABI from "@/abi/cert";
import { Context } from "../pkg/event/types";
import { NFT } from "@/model/transformed";

export async function getOrDecodeNFT(ctx: Context, address: string): Promise<NFT> {
  try {
    let block = ctx.blocks[ctx.blocks.length - 1].header;
    let contract = new certABI.Contract(ctx, block, address);

    console.log(`Fetching token details for: ${address}`);

    const name = await contract.name();
    const symbol = await contract.symbol();

    const tokenId = address;

    return new NFT({
      id: tokenId,
      contractAddress: address,
      name,
      symbol,
    });
  } catch (error) {
    console.error(`Failed to fetch token details for ${address}:`, error);
    throw error;
  }
}
