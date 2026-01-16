import { Entity, PrimaryColumn, Index, Column, OneToMany } from "typeorm";
import { Transfer } from "./transfer.model";
import { NFTEvents } from "./event.model";

@Entity({ name: "nft" })
export class NFT {
  constructor(props?: Partial<NFT>) {
    Object.assign(this, props);
  }

  @PrimaryColumn({
    name: "id",
    type: "text",
    primaryKeyConstraintName: "PK_nft_id",
  })
  id!: string;

  @Index("IDX_nft_contract_address")
  @Column({ name: "contract_address", type: "text", nullable: false })
  contractAddress!: string;

  @Index("IDX_nft_name")
  @Column({ name: "name", type: "text", nullable: false, default: "" })
  name!: string;

  @Index("IDX_nft_symbol")
  @Column({ name: "symbol", type: "text", nullable: false, default: "" })
  symbol!: string;

  @OneToMany(() => Transfer, (e) => e.nft)
  transfers!: Transfer[];

  @OneToMany(() => NFTEvents, (e) => e.nft)
  events!: NFTEvents[];
}
