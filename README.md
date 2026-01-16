# LBB NFT INDEXER

This repo contains minimal code for indexing (event listening) EVM Smart Contracts of ERC721 and its related contracts.

## ABOUT INDEXER

[Squid SDK](https://docs.sqd.ai/sdk/) is a powerful TypeScript toolkit for building indexers on top of SQD Network, featuring:

- High-level libraries for extracting and filtering the SQD Network data in what can be thought of as Extract-Transform-Load (ETL) pipelines
- Ergonomic tools for decoding and normalizing raw data and efficiently accessing network state
- Pluggable data sinks to save data into Postgres, files (local or S3), or BigQuery
- An expressive GraphQL server with a schema-based config
- Seamless handling of unfinalized blocks and chain reorganizations for real-time data ingestion
- Rapid data extraction and decoding for local analytics

The SDK is a go-to choice for production solutions and prototypes of:

- Custom APIs based on data from sets of smart contracts
- Low-cost, highly performant in-house data pipelines

that can work in real-time settings (<1s chain latency). Take a look at the list of concrete, real-world applications for which Squid SDK was a good fit.

## Why SQD SDK Over Other Tools?

1. SQD SDK allows you to store only **focused** information and prevents bloat info such as unnecessary block info and others.
2. It allows us to modify and implement logic as much as we need.
3. It supports multiple kinds of chains such as EVM and Solana-based.

## Prerequisites

- Node.js v18+
- PostgreSQL (or Docker for running DB)

## Quick Start

Please visit the official documentation at [Quick Start](https://docs.sqd.ai/sdk/quickstart/)

## How to Use This Repo

### 1. Create Database and Schema

Create database and schema using the [example](./db/init/init-db.sql)

### 2. Install Dependencies

Install packages with npm, yarn, or bun (your choice):

```bash
npm install
```

### 3. Generate TypeORM Classes

To edit indexer tables, modify `schema.graphql` and run:

```bash
npm run typegen
```

This command generates TypeORM classes based on the schema.

### 4. Configure Project

Modify information of the project at [config](/src/config/config.ts):

```
NFT_ADDRESS=STRING_CONTRACT_ADDRESS
FROMBLOCK=NUMBER_CONTRACT_DEPLOYED_AT_BLOCK
```

### 5. Build the Project

Before being able to start the indexing server, we must build our code:

```bash
npm run build
```

### 6. Run Database Migrations

If the database tables don't exist, use:

```bash
npm run migrate:gen
```

To generate migration scripts, and then run:

```bash
npm run migrate:apply
```

### 7. Start the Indexer

```bash
npm run start:index
```

### 8. (Optional) Start GraphQL Server

SQD indexer provides a GraphQL endpoint. To run it, use:

```bash
npm run start:graphql
```

Visit the GraphQL playground at [http://localhost:4350/graphql](http://localhost:4350/graphql)
