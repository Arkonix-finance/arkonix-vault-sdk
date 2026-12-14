import type { Address } from "viem";
import type { VaultType } from "./transaction";

export interface VaultMetadata {
  asset: Address;
  share: Address;
  assetDecimals: number;
  shareDecimals: number;
  assetSymbol: string;
  shareSymbol: string;
  poolId: bigint;
  /**
   * Centrifuge v3.2 VaultKind value: 0 for ASYNC, 2 for SYNC_DEPOSIT_ASYNC_REDEEM. Derived from
   * vaultType, because v3.3 vaults have no vaultKind(). Prefer vaultType.
   */
  vaultKind: number;
  vaultType: VaultType;
  totalAssets: bigint;
}
