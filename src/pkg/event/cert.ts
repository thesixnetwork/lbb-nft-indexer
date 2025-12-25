import { Log } from "@subsquid/evm-processor";
import { generateDeterministicTransferId } from "../utils/deterministicId";
import * as certABI from "@/abi/cert";
import { EventType } from "@/model/generated";
import { NFTEvent } from "./types";

export function CertificateEventFilter(
  topic: string,
  height: number,
  _timestamp: number,
  log: Log,
): NFTEvent | null {
  let result: NFTEvent;

  const eventId = generateDeterministicTransferId(
    height,
    log.transaction?.hash || "0x",
    log.logIndex || 0,
  );
  const contractAddress = log.address.toLowerCase();
  const blockNumber = BigInt(height);
  const timestamp = new Date(_timestamp);
  const txHash = log.transaction?.hash || "0x";
  const signer = log.transaction?.from.toLowerCase();

  if (topic === certABI.events.Approval.topic) {
    const approval: certABI.ApprovalEventArgs =
      certABI.events.Approval.decode(log);
    result = {
      nftEventData: {
        eventType: EventType.Approval,
        from: approval.owner.toLowerCase(),
        to: approval.approved.toLowerCase(),
        tokenId: approval.tokenId,
        id: eventId,
        contractAddress,
        blockNumber,
        timestamp,
        txHash,
      },
      transferEvent: null,
    };
    return result;
  }

  if (topic === certABI.events.ApprovalForAll.topic) {
    const approval: certABI.ApprovalForAllEventArgs =
      certABI.events.ApprovalForAll.decode(log);
    result = {
      nftEventData: {
        eventType: EventType.ApprovalForAll,
        from: approval.owner.toLowerCase(),
        to: approval.operator.toLowerCase(),
        operator: approval.approved,
        id: eventId,
        contractAddress,
        blockNumber,
        timestamp,
        txHash,
      },
      transferEvent: null,
    };

    return result;
  }

  if (topic === certABI.events.EIP712DomainChanged.topic) {
    result = {
      nftEventData: {
        eventType: EventType.EIP712DomainChanged,
        from: signer,
        id: eventId,
        contractAddress,
        blockNumber,
        timestamp,
        txHash,
      },
      transferEvent: null,
    };

    return result;
  }

  if (topic === certABI.events.OwnershipTransferred.topic) {
    const ownershipTransfer: certABI.OwnershipTransferredEventArgs =
      certABI.events.OwnershipTransferred.decode(log);
    result = {
      nftEventData: {
        eventType: EventType.OwnershipTransferred,
        from: ownershipTransfer.previousOwner.toLowerCase(),
        to: ownershipTransfer.newOwner.toLowerCase(),
        id: eventId,
        contractAddress,
        blockNumber,
        timestamp,
        txHash,
      },
      transferEvent: null,
    };

    return result;
  }

  if (topic === certABI.events.PermitForAllUsed.topic) {
    const permtForAll: certABI.PermitForAllUsedEventArgs =
      certABI.events.PermitForAllUsed.decode(log);
    result = {
      nftEventData: {
        eventType: EventType.PermitForAllUsed,
        from: permtForAll.owner.toLowerCase(),
        to: permtForAll.operator.toLowerCase(),
        operator: permtForAll.approved,
        id: eventId,
        contractAddress,
        blockNumber,
        timestamp,
        txHash,
      },
      transferEvent: null,
    };

    return result;
  }

  if (topic === certABI.events.PermitUsed.topic) {
    const permit: certABI.PermitUsedEventArgs =
      certABI.events.PermitUsed.decode(log);
    result = {
      nftEventData: {
        eventType: EventType.PermitUsed,
        from: permit.owner.toLowerCase(),
        to: permit.spender.toLowerCase(),
        tokenId: permit.tokenId,
        id: eventId,
        contractAddress,
        blockNumber,
        timestamp,
        txHash,
      },
      transferEvent: null,
    };

    return result;
  }

  if (topic === certABI.events.Transfer.topic) {
    const transfer: certABI.TransferEventArgs =
      certABI.events.Transfer.decode(log);
    result = {
      transferEvent: {
        from: transfer.from.toLowerCase(),
        to: transfer.to.toLowerCase(),
        tokenId: transfer.tokenId,
        id: eventId,
        contractAddress,
        blockNumber,
        timestamp,
        txHash,
      },
      nftEventData: null,
    };

    return result;
  }

  if (topic === certABI.events.safeMintEvent.topic) {
    const mint: certABI.SafeMintEventEventArgs =
      certABI.events.safeMintEvent.decode(log);
    result = {
      nftEventData: {
        eventType: EventType.safeMintEvent,
        from: signer,
        to: mint.to.toLowerCase(),
        tokenId: mint.tokenId,
        id: eventId,
        contractAddress,
        blockNumber,
        timestamp,
        txHash,
      },
      transferEvent: null,
    };
    return result;
  }

  return null;
}
