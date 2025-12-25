import { Entity, PrimaryColumn, Index, Column, OneToMany } from "typeorm";

@Entity({ name: "account" })
export class Account {
  constructor(props?: Partial<Account>) {
    Object.assign(this, props);
  }

  @PrimaryColumn({
    name: "id",
    type: "text",
    primaryKeyConstraintName: "PK_account_id",
  })
  id!: string;
}
