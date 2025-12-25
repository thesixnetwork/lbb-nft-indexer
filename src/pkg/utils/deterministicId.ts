/**
 * Generate deterministic transfer ID based on transaction data
 * Format: {block_number}-{tx_hash_short}-{log_index}
 *
 * @param blockNumber - Block number where the transfer occurred
 * @param txHash - Transaction hash (with or without 0x prefix)
 * @param logIndex - Index of the log within the transaction
 * @returns Deterministic transfer ID that will be identical across different indexers
 */
export function generateDeterministicTransferId(blockNumber: number, txHash: string, logIndex: number): string {
  // Pad block number to 10 digits with leading zeros
  const blockStr = blockNumber.toString().padStart(10, "0");

  // Clean transaction hash (remove 0x prefix if present, case insensitive)
  const cleanHash = txHash.toLowerCase().startsWith("0x") ? txHash.slice(2).toLowerCase() : txHash.toLowerCase();

  // Take first 5 characters of transaction hash for consistent short identifier
  const txHashShort = cleanHash.slice(0, 5);

  // Convert log index to hex and pad to 6 digits
  const logIndexHex = logIndex.toString(16).padStart(6, "0");

  // Create deterministic ID: block-txhash-logindex
  const id = `${blockStr}-${txHashShort}-${logIndexHex}`;

  return id;
}

/**
 * Parse a deterministic transfer ID back into its components
 * @param transferId - The deterministic transfer ID
 * @returns Object with blockNumber, txHashShort, and logIndex
 */
export function parseDeterministicTransferId(transferId: string): {
  blockNumber: number;
  txHashShort: string;
  logIndex: number;
} | null {
  const parts = transferId.split("-");
  if (parts.length !== 3) {
    return null;
  }

  const [blockStr, txHashShort, logIndexHex] = parts;

  try {
    const blockNumber = parseInt(blockStr, 10);
    const logIndex = parseInt(logIndexHex, 16);

    return {
      blockNumber,
      txHashShort,
      logIndex,
    };
  } catch (error) {
    return null;
  }
}
