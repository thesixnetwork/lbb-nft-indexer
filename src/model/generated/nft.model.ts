import {
  Entity as Entity_,
  Column as Column_,
  PrimaryColumn as PrimaryColumn_,
  StringColumn as StringColumn_,
  Index as Index_,
  OneToMany as OneToMany_,
} from "@subsquid/typeorm-store";
import { Transfer } from "./transfer.model";
import { Event } from "./event.model";

@Entity_()
export class NFT {
  constructor(props?: Partial<NFT>) {
    Object.assign(this, props);
  }

  @PrimaryColumn_()
  id!: string;

  @Index_()
  @StringColumn_({ nullable: false })
  contractAddress!: string;

  @StringColumn_({ nullable: false })
  name!: string;

  @StringColumn_({ nullable: false })
  symbol!: string;

  @OneToMany_(() => Transfer, (e) => e.nft)
  transfers!: Transfer[];

  @OneToMany_(() => Event, (e) => e.nft)
  events!: Event[];
}
