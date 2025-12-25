import {
  Entity,
  PrimaryColumn,
  Index,
  Column,
  JoinColumn,
  ManyToOne,
} from "typeorm";
import { NFT } from "./nft.model";
import { EventType } from "@/model/generated/_eventType";
import { bigintTransformer } from "@/pkg/utils/transformers";

@Entity({ name: "nft_event" })
export class NFTEvents {
  constructor(props?: Partial<NFTEvents>) {
    Object.assign(this, props);
  }

  @PrimaryColumn({
    name: "id",
    type: "text",
    primaryKeyConstraintName: "PK_events_id",
  })
  id!: string;

  @Index("IDX_event_block_number")
  @Column({
    name: "block_number",
    type: "numeric",
    nullable: false,
    transformer: bigintTransformer,
    default: "0",
  })
  blockNumber!: bigint;

  @Index("IDX_event_timestamp")
  @Column({
    name: "timestamp",
    type: "timestamp with time zone",
    nullable: false,
    default: () => "CURRENT_TIMESTAMP",
  })
  timestamp!: Date;

  @Index("IDX_event_tx_hash")
  @Column({ name: "tx_hash", type: "text", nullable: false, default: "0x" })
  txHash!: string;

  @Index("IDX_event_from")
  @Column({ name: "from", type: "text", nullable: false, default: "0x" })
  from!: string;

  @Index("IDX_event_to")
  @Column({ name: "to", type: "text", nullable: true, default: "0x" })
  to!: string;

  @Index("IDX_event_tokenId")
  @Column({
    name: "token_id",
    type: "numeric",
    nullable: true,
    transformer: bigintTransformer,
    default: "0",
  })
  tokenId!: bigint;

  @Column({ name: "operator", type: "bool", nullable: false, default: false })
  operator!: boolean;

  @Index("IDX_event_nft_address")
  @ManyToOne(() => NFT, { nullable: true })
  @JoinColumn({
    name: "nft_id",
    foreignKeyConstraintName: "FK_event_nft_id",
  })
  nft!: NFT;

  @Index("IDX_event_event_type")
  @Column("varchar", {
    name: "event_type",
    length: 20,
    nullable: false,
    default: EventType.Unknown,
  })
  eventType!: EventType;
}
