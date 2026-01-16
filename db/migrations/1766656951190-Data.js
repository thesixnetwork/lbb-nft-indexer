module.exports = class Data1766656951190 {
  name = "Data1766656951190";

  async up(db) {
    await db.query(
      `CREATE TABLE "transfer" ("id" text NOT NULL, "block_number" numeric NOT NULL DEFAULT '0', "timestamp" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "tx_hash" text NOT NULL DEFAULT '0x', "from" text NOT NULL DEFAULT '0x', "to" text NOT NULL DEFAULT '0x', "token_id" numeric NOT NULL DEFAULT '0', "NFT_id" text, CONSTRAINT "PK_transfer_id" PRIMARY KEY ("id"))`
    );
    await db.query(`CREATE INDEX "IDX_transfer_block_number" ON "transfer" ("block_number") `);
    await db.query(`CREATE INDEX "IDX_transfer_timestamp" ON "transfer" ("timestamp") `);
    await db.query(`CREATE INDEX "IDX_transfer_tx_hash" ON "transfer" ("tx_hash") `);
    await db.query(`CREATE INDEX "IDX_transfer_from" ON "transfer" ("from") `);
    await db.query(`CREATE INDEX "IDX_transfer_to" ON "transfer" ("to") `);
    await db.query(`CREATE INDEX "IDX_transfer_tokenId" ON "transfer" ("token_id") `);
    await db.query(`CREATE INDEX "IDX_transfer_nft_contract" ON "transfer" ("NFT_id") `);
    await db.query(`CREATE INDEX "IDX_transfer_from_time" ON "transfer" ("from", "timestamp") `);
    await db.query(`CREATE INDEX "IDX_transfer_to_time" ON "transfer" ("to", "timestamp") `);
    await db.query(`CREATE INDEX "IDX_transfer_from_token_time" ON "transfer" ("from", "NFT_id", "timestamp") `);
    await db.query(`CREATE INDEX "IDX_transfer_to_token_time" ON "transfer" ("to", "NFT_id", "timestamp") `);
    await db.query(
      `CREATE TABLE "nft" ("id" text NOT NULL, "contract_address" text NOT NULL, "name" text NOT NULL DEFAULT '', "symbol" text NOT NULL DEFAULT '', CONSTRAINT "PK_nft_id" PRIMARY KEY ("id"))`
    );
    await db.query(`CREATE INDEX "IDX_nft_contract_address" ON "nft" ("contract_address") `);
    await db.query(`CREATE INDEX "IDX_nft_name" ON "nft" ("name") `);
    await db.query(`CREATE INDEX "IDX_nft_symbol" ON "nft" ("symbol") `);
    await db.query(
      `CREATE TABLE "nft_event" ("id" text NOT NULL, "block_number" numeric NOT NULL DEFAULT '0', "timestamp" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "tx_hash" text NOT NULL DEFAULT '0x', "from" text NOT NULL DEFAULT '0x', "to" text DEFAULT '0x', "token_id" numeric DEFAULT '0', "operator" boolean NOT NULL DEFAULT false, "event_type" character varying(20) NOT NULL DEFAULT 'Unknown', "nft_id" text, CONSTRAINT "PK_events_id" PRIMARY KEY ("id"))`
    );
    await db.query(`CREATE INDEX "IDX_event_block_number" ON "nft_event" ("block_number") `);
    await db.query(`CREATE INDEX "IDX_event_timestamp" ON "nft_event" ("timestamp") `);
    await db.query(`CREATE INDEX "IDX_event_tx_hash" ON "nft_event" ("tx_hash") `);
    await db.query(`CREATE INDEX "IDX_event_from" ON "nft_event" ("from") `);
    await db.query(`CREATE INDEX "IDX_event_to" ON "nft_event" ("to") `);
    await db.query(`CREATE INDEX "IDX_event_tokenId" ON "nft_event" ("token_id") `);
    await db.query(`CREATE INDEX "IDX_event_nft_address" ON "nft_event" ("nft_id") `);
    await db.query(`CREATE INDEX "IDX_event_event_type" ON "nft_event" ("event_type") `);
    await db.query(`CREATE TABLE "account" ("id" text NOT NULL, CONSTRAINT "PK_account_id" PRIMARY KEY ("id"))`);
    await db.query(
      `ALTER TABLE "transfer" ADD CONSTRAINT "FK_transfer_nft_id" FOREIGN KEY ("NFT_id") REFERENCES "nft"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`
    );
    await db.query(
      `ALTER TABLE "nft_event" ADD CONSTRAINT "FK_event_nft_id" FOREIGN KEY ("nft_id") REFERENCES "nft"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`
    );
  }

  async down(db) {
    await db.query(`DROP TABLE "transfer"`);
    await db.query(`DROP INDEX "indexer"."IDX_transfer_block_number"`);
    await db.query(`DROP INDEX "indexer"."IDX_transfer_timestamp"`);
    await db.query(`DROP INDEX "indexer"."IDX_transfer_tx_hash"`);
    await db.query(`DROP INDEX "indexer"."IDX_transfer_from"`);
    await db.query(`DROP INDEX "indexer"."IDX_transfer_to"`);
    await db.query(`DROP INDEX "indexer"."IDX_transfer_tokenId"`);
    await db.query(`DROP INDEX "indexer"."IDX_transfer_nft_contract"`);
    await db.query(`DROP INDEX "indexer"."IDX_transfer_from_time"`);
    await db.query(`DROP INDEX "indexer"."IDX_transfer_to_time"`);
    await db.query(`DROP INDEX "indexer"."IDX_transfer_from_token_time"`);
    await db.query(`DROP INDEX "indexer"."IDX_transfer_to_token_time"`);
    await db.query(`DROP TABLE "nft"`);
    await db.query(`DROP INDEX "indexer"."IDX_nft_contract_address"`);
    await db.query(`DROP INDEX "indexer"."IDX_nft_name"`);
    await db.query(`DROP INDEX "indexer"."IDX_nft_symbol"`);
    await db.query(`DROP TABLE "nft_event"`);
    await db.query(`DROP INDEX "indexer"."IDX_event_block_number"`);
    await db.query(`DROP INDEX "indexer"."IDX_event_timestamp"`);
    await db.query(`DROP INDEX "indexer"."IDX_event_tx_hash"`);
    await db.query(`DROP INDEX "indexer"."IDX_event_from"`);
    await db.query(`DROP INDEX "indexer"."IDX_event_to"`);
    await db.query(`DROP INDEX "indexer"."IDX_event_tokenId"`);
    await db.query(`DROP INDEX "indexer"."IDX_event_nft_address"`);
    await db.query(`DROP INDEX "indexer"."IDX_event_event_type"`);
    await db.query(`DROP TABLE "account"`);
    await db.query(`ALTER TABLE "transfer" DROP CONSTRAINT "FK_transfer_nft_id"`);
    await db.query(`ALTER TABLE "nft_event" DROP CONSTRAINT "FK_event_nft_id"`);
  }
};
