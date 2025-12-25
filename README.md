# LBB NFT INDEXER

This repo contain minimal code to indexing (event listening) EVM SmartContract of ERC721 and its related contracts

## ABOUT INDEXER

[Squid SDK](https://docs.sqd.ai/sdk/) is a powerful Typescript toolkit for building indexers on top of SQD Network, featuring

High-level libraries for extracting and filtering the SQD Network data in what can be though of as Extract-Transform-Load (ETL) pipelines
Ergonomic tools for decoding and normalizing raw data and efficiently accessing network state
Pluggable data sinks to save data into Postgres, files (local or s3) or BigQuery
An expressive GraphQL server with a schema-based config
Seamless handling of unfinalized blocks and chain reorganizations for real-time data ingestion
rapid data extraction and decoding for local analytics
The SDK is a go-to choice for production solutions and prototypes of

custom APIs based on data from sets of smart contracts, and
low-cost, highly performant in-house data pipelines
that can work in real time setting (<1s chain latency). Take a look at the list of concrete, real-world applications for which Squid SDK was a good fit.

## Why SQD SDK over other tool?

1. SQD SDK store allow only store **focus** information and prevent bloat info such as block info and others.
2. It allow us to modify and implement logic as must as we need.
3. It support multiple kind of chain such as EVM and Solana base.

### Prerequisites

- NodeJS v18+
- PostgresDB (or Docker for running DB)

### Quilck Start

Please visit official document for at [Quick Start](https://docs.sqd.ai/sdk/quickstart/)

### How to use this repo
Create database and schema [exmaple](./db//init/init-db.sql)

1. Install package with npm, yarn or bun (you choose)
```bash
npm install
```

2. To edit indexer table modify schema.graphql and run

```bash
npm run typegen
```

this command generate TypeORM classes based on the schema

3. Modify information of Projcect at [config](/src/config/config.ts)
NFT_ADDRESS=STRING_CONTRACT_ADDRESS
FROMBLOCK=NUMBER_CONTRACT_DEPOYED_AT_BLOCK

4. Before able to start indexering server we must build our code
```bash
npm run build
```

If table of database didn't exist use 
```bash
npm run migrate:gen
```
To generate migration script

and run
```bash
npm run migrate:apply
```

```bash
npm run start:index
```

4. (option) SQD indexer provide graphql endpoint to run it use

```bash
npm run start:graphql
```

Visit graphql homepage at localhost:4350/graphql
[GraphQL](http://localhost:4350/graphql)