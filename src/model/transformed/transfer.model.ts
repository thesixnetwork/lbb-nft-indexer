import { Entity, PrimaryColumn, Index, Column, JoinColumn, ManyToOne } from "typeorm";
import { bigintTransformer } from "@/pkg/utils/transformers";
import { NFT } from "./nft.model";

@Index("IDX_transfer_to_token_time", ["to", "nft", "timestamp"])
@Index("IDX_transfer_from_token_time", ["from", "nft", "timestamp"])
@Index("IDX_transfer_to_time", ["to", "timestamp"])
@Index("IDX_transfer_from_time", ["from", "timestamp"])
@Entity({ name: "transfer" })
export class Transfer {
  constructor(props?: Partial<Transfer>) {
    Object.assign(this, props);
  }

  @PrimaryColumn({
    name: "id",
    type: "text",
    primaryKeyConstraintName: "PK_transfer_id",
  })
  id!: string;

  @Index("IDX_transfer_block_number")
  @Column({ name: "block_number", type: "numeric", nullable: false, transformer: bigintTransformer, default: "0" })
  blockNumber!: bigint;

  @Index("IDX_transfer_timestamp")
  @Column({ name: "timestamp", type: "timestamp with time zone", nullable: false, default: () => "CURRENT_TIMESTAMP" })
  timestamp!: Date;

  @Index("IDX_transfer_tx_hash")
  @Column({ name: "tx_hash", type: "text", nullable: false, default: "0x" })
  txHash!: string;

  @Index("IDX_transfer_from")
  @Column({ name: "from", type: "text", nullable: false, default: "0x" })
  from!: string;

  @Index("IDX_transfer_to")
  @Column({ name: "to", type: "text", nullable: false, default: "0x" })
  to!: string;

  @Index("IDX_transfer_tokenId")
  @Column({ name: "token_id", type: "numeric", nullable: false, transformer: bigintTransformer, default: "0" })
  tokenId!: bigint

  @Index("IDX_transfer_nft_contract")
  @ManyToOne(() => NFT, { nullable: true })
  @JoinColumn({
    name: "NFT_id",
    foreignKeyConstraintName: "FK_transfer_nft_id",
  })
  nft!: NFT;

}
