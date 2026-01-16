export type SupportedChain = "MAINNET" | "TESTNET";

export interface EndpointENV {
  GateWay?: string;
  RPC: string;
  FROMBLOCK: number;
  NFT_ADDRESS: string;
  NFT_SCHEMA: string;
  METADATA_API: string;
  FETCH_METADATA: boolean;
}

class ChainConfig implements EndpointENV {
  private static readonly SUPPORTED_CHAINS: readonly SupportedChain[] = ["MAINNET", "TESTNET"] as const;
  GateWay!: string;
  RPC!: string;
  WEBSOCKET!: string;
  FROMBLOCK!: number;
  NFT_ADDRESS: string;
  NFT_SCHEMA!: string;
  METADATA_API!: string;
  FETCH_METADATA!: boolean;

  public readonly chain: SupportedChain;

  constructor(chainName: string) {
    if (!ChainConfig.isChainSupported(chainName)) {
      throw new Error(`Unsupported chain: ${chainName}.  Supported: ${ChainConfig.SUPPORTED_CHAINS.join(", ")}`);
    }

    this.chain = chainName;
    const config = CONFIG[chainName];
    this.NFT_ADDRESS = config.NFT_ADDRESS;
    Object.assign(this, config);
  }

  public getChainName(): string {
    return this.chain;
  }

  public getNFTAddress(): string | undefined {
    return this.NFT_ADDRESS;
  }

  public getGateway(): string {
    return this.GateWay;
  }

  public getRPC(): string {
    return this.RPC;
  }

  public getWebSocket(): string {
    return this.WEBSOCKET;
  }

  public getFromBlock(): number {
    return this.FROMBLOCK;
  }

  public getContractList(): string[] {
    const contracts: string[] = [];
    if (this.NFT_ADDRESS) contracts.push(this.NFT_ADDRESS);
    return contracts;
  }

  public getMetataPath(): string {
    return this.METADATA_API;
  }

  public fetchMetdadata(): boolean {
    return this.FETCH_METADATA;
  }

  public getSchemaCode(): string {
    return this.NFT_SCHEMA;
  }

  public getConfig(): EndpointENV {
    return {
      GateWay: this.GateWay,
      RPC: this.RPC,
      FROMBLOCK: this.FROMBLOCK,
      NFT_ADDRESS: this.NFT_ADDRESS,
      NFT_SCHEMA: this.NFT_SCHEMA,
      METADATA_API: this.METADATA_API,
      FETCH_METADATA: this.FETCH_METADATA,
    };
  }

  public static getSupportedChains(): SupportedChain[] {
    return ["MAINNET", "TESTNET"];
  }

  public static isChainSupported(chain: string): chain is SupportedChain {
    return (["MAINNET", "TESTNET"] as string[]).includes(chain);
  }
}

export const CONFIG: Record<SupportedChain, EndpointENV> = {
  MAINNET: {
    RPC: process.env.MAINNET_RPC_HTTP || "https://sixnet-rpc-evm.sixprotocol.net",
    FROMBLOCK: Number.MAX_SAFE_INTEGER, // replace with actual number
    NFT_ADDRESS: "0x0000000000000000000000000000000000000000".toLowerCase(),
    NFT_SCHEMA: "",
    METADATA_API: "https://gen2-api.sixprotocol.com/api/nft/metadata/",
    FETCH_METADATA: true,
  },
  TESTNET: {
    RPC: process.env.TESTNET_RPC_HTTP || "https://rpc-evm.fivenet.sixprotocol.net",
    FROMBLOCK: 16518300,
    NFT_ADDRESS: "0xcb52CCaC298ce8529BdC76C7427dBBA6748D2a3B".toLowerCase(),
    NFT_SCHEMA: "62406871.lbbv01",
    METADATA_API: "https://gen2-api.fivenet.sixprotocol.com/api/nft/metadata/",
    FETCH_METADATA: true,
  },
};

export default ChainConfig;
