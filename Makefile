#!/usr/bin/make -#!/usr/bin/make -f
DOCKER := $(shell which docker)
COMPOSE :=$(shell which docker-compose)

.PHONY: start stop db-start

start: 
	@echo "Start Indexer Docker service"
	$(COMPOSE) --profile all up -d

stop:
	@echo "Stop Indexer Docker service"
	$(COMPOSE) --profile all down 

db-start:
	@echo "Start Db"
	$(COMPOSE) -f docker-compose.db.yml up -d

db-stop:
	@echo "Start Db"
	$(COMPOSE) -f docker-compose.db.yml down
