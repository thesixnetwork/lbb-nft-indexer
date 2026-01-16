import { Entity, PrimaryColumn, Index, Column, OneToMany } from "typeorm";
import { Transfer } from "./transfer.model";

@Entity({ name: "nft_attribute" })
export class NFTAttribute {
  constructor(props?: Partial<NFTAttribute>) {
    Object.assign(this, props);
  }

  @PrimaryColumn({
    name: "id",
    type: "text",
    primaryKeyConstraintName: "PK_nft_attribute_id",
  })
  id!: string;

  @Index("IDX_nft_attr_contract_address")
  @Column({ name: "contract_address", type: "text", nullable: false })
  contractAddress!: string;

  @Column({ name: "status", type: "text", nullable: false })
  status!: string;

  @Column({ name: "weight", type: "text", nullable: false })
  weight!: string;

  @Index("IDX_nft_attr_cert_number")
  @Column({ name: "cert_number", type: "text", nullable: false })
  certNumber!: string;

  @Index("IDX_nft_attr_cert_id")
  @Column({ name: "customer_id", type: "text", nullable: false })
  customerId!: string;

  @Column({ name: "issue_date", type: "text", nullable: false })
  issueDate!: string;

  @Column({ name: "active_status", type: "text", nullable: false })
  activeStatus!: string;
}
