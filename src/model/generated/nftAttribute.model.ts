import {
  Entity as Entity_,
  Column as Column_,
  PrimaryColumn as PrimaryColumn_,
  StringColumn as StringColumn_,
  Index as Index_,
} from "@subsquid/typeorm-store";

@Entity_()
export class NFTAttribute {
  constructor(props?: Partial<NFTAttribute>) {
    Object.assign(this, props);
  }

  @PrimaryColumn_()
  id!: string;

  @Index_()
  @StringColumn_({ nullable: false })
  contractAddress!: string;

  @StringColumn_({ nullable: false })
  status!: string;

  @StringColumn_({ nullable: false })
  goldStandard!: string;

  @StringColumn_({ nullable: false })
  weight!: string;

  @Index_()
  @StringColumn_({ nullable: false })
  certNumber!: string;

  @Index_()
  @StringColumn_({ nullable: false })
  customerId!: string;

  @StringColumn_({ nullable: false })
  issueDate!: string;

  @StringColumn_({ nullable: false })
  activeStatus!: string;
}
