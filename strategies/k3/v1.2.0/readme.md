# K3 Strategy Update - v1.2.0

This release improves the K3 strategy's accounting and withdrawal mechanics, aligning asset valuation and yield recognition with K3's epoch settlement cycle.

- **Withdrawal pricing:** Withdrawal payouts are capped at the requested amount and may be lower depending on settlement performance. Any surplus generated during the redemption period is returned to the strategy, benefiting remaining participants. Legacy requests are handled as described below.
- **Settlement-aligned accounting:** Gains are recognized strictly upon epoch settlement, while decreases in asset valuation continue to be reflected in accounting, subject to the rounding tolerance.
- **Deposit valuation:** The oldest settled but unclaimed deposit is valued at the current underlying share price, reflecting price changes across two epochs without protocol activity. Other pending deposits remain at face value until they become the oldest claimable epoch.

Deployment commit: [`d615f61e01a616b0604b991a6ff4ee6512898a47`](https://github.com/Strata-Markets/contracts/commit/d615f61e01a616b0604b991a6ff4ee6512898a47), pinned in [contracts-tranches](./contracts-tranches) from the public [`strat/k3` branch](https://github.com/Strata-Markets/contracts/tree/strat/k3).

Previous report: [v1.1.0](../v1.1.0/readme.md).

## Upgrade via Timelock Transactions

1. Safe proposal: supplied transaction JSON with **nonce 40**, preserved in [safe-transaction.json](./safe-transaction.json). No proposal URL or Safe transaction hash was supplied.
2. Timelock schedule: the supplied transaction calls `scheduleBatch` with a **172,800-second (48-hour)** delay. No mined scheduling transaction hash was supplied.
3. Timelock execution: no execution transaction hash was supplied. Scheduling does not execute the upgrades.

## Contract Updates

| Contract | Proxy / beacon | Old implementation | New implementation |
| --- | --- | --- | --- |
| K3USDeCDO | [0x970D86870ef43f9EEBc9d84579E398b7673015E9](https://etherscan.io/address/0x970D86870ef43f9EEBc9d84579E398b7673015E9) | [0x605eb7D1FfC8D912f303576721602670c2E75b81](https://etherscan.io/address/0x605eb7D1FfC8D912f303576721602670c2E75b81#code) | [0xc55B5dcfe69C3AC8f3c73Fd9Af19032364Fd63d9](https://etherscan.io/address/0xc55B5dcfe69C3AC8f3c73Fd9Af19032364Fd63d9#code) |
| K3CooldownRequestImpl | [0x47e0Cb49f2f80cc47be0dD2938C160A81F2BC5e6](https://etherscan.io/address/0x47e0Cb49f2f80cc47be0dD2938C160A81F2BC5e6) (beacon) | [0xD8267D9cf9E3E860977a1A2C3A3C0832bAe32c98](https://etherscan.io/address/0xD8267D9cf9E3E860977a1A2C3A3C0832bAe32c98#code) | [0xC25d0898d55E1A05Be3f105387F21939Cbe358BD](https://etherscan.io/address/0xC25d0898d55E1A05Be3f105387F21939Cbe358BD#code) |
| K3Strategy | [0x4Cf383a883A20786C4cBc4AaE36a8DA1ab1372a9](https://etherscan.io/address/0x4Cf383a883A20786C4cBc4AaE36a8DA1ab1372a9) | [0x2b6147431C343f5cdF7EBF54eCC6E4F44D80B18b](https://etherscan.io/address/0x2b6147431C343f5cdF7EBF54eCC6E4F44D80B18b#code) | [0xdB3852b8F07CE4B647f3c58f27E6a4756893270b](https://etherscan.io/address/0xdB3852b8F07CE4B647f3c58f27E6a4756893270b#code) |

### K3USDeCDO

Source: [StrataCDO.sol](./contracts-tranches/contracts/tranches/StrataCDO.sol). Implementation comparison: [K3USDeCDO.patch](./diffs/K3USDeCDO.patch).

The CDO now calls `strategy.onAccountingUpdated()` after `updateAccounting()` and after reserve distribution books the strategy NAV. K3 uses this callback to claim settled deposits and mark the latest settled epoch as booked. The fetched CDO ABI is unchanged. Of 27 fetched source files, only `StrataCDO.sol` and `IStrategy.sol` change.

### K3CooldownRequestImpl

Source: [K3CooldownRequestImpl.sol](./contracts-tranches/contracts/tranches/strategies/k3/K3CooldownRequestImpl.sol). Implementation comparison: [K3CooldownRequestImpl.patch](./diffs/K3CooldownRequestImpl.patch).

The implementation adds an immutable strategy reference and appends `payoutLimit` after the existing storage declarations. Each request adds the request-time asset value of its shares to the limit. Finalization pays the lower of the received redemption assets and the limit, transfers any surplus to the strategy, and calls `returnSurplus()`. Pending payout estimates use the same cap and may decrease after losses.

An existing request opened before this upgrade has a zero limit and remains uncapped if finalized without a new request. If merged with a new request, the old pending shares and newly added shares are valued at the merge-time price to establish the limit. This exception is relevant to requests already pending when the beacon is upgraded.

The source bundle grows from 7 to 16 files: `K3CooldownRequestImpl.sol` changes, `IK3Strategy.sol` is added, and eight OpenZeppelin dependency files are added. All shared OpenZeppelin files are unchanged. The ABI changes, including the constructor's strategy argument and new public getters.

### K3Strategy

Source: [K3Strategy.sol](./contracts-tranches/contracts/tranches/strategies/k3/K3Strategy.sol). Implementation comparison: [K3Strategy.patch](./diffs/K3Strategy.patch).

- **NAV recognition:** A newly settled epoch or a zero tracked NAV returns live NAV. Otherwise, same-epoch gains remain unrecognized, and losses are recognized when they exceed the rounding tolerance. The previous annualized-gain threshold and timestamp condition are removed. The `type(uint256).max` composite-strategy sentinel is preserved when there is no new settlement.
- **Rounding tolerance:** The tolerance is derived from base-asset decimals: `10 ** (decimals - 9)` for more than nine decimals, otherwise one raw unit. For 18-decimal USDe this remains `1 gwei` in raw asset units, or `0.000000001 USDe`.
- **Deposit valuation:** Held shares and shares claimable from the oldest settled deposit epoch are converted at the current price. The corresponding nominal claimable assets are removed from `pendingAssets` to avoid double counting. Later pending deposits remain at face value.
- **Deposit claims:** `finalizeDeposits()` becomes permissionless and does not acknowledge the epoch. Claims are bounded to 32 iterations per call, stop on a failed deposit claim, and clamp the pending-asset deduction. The CDO callback and strategy deposit, withdrawal, and reserve-withdrawal flows update the observed epoch after their accounting-related work.
- **Returned surplus:** `returnSurplus()` stages returned USDe as a vault deposit. If the vault rejects the deposit request, the USDe remains in the strategy outside NAV for a later retry; the function is permissionless. Successful staging does not itself acknowledge an epoch.
- **Reentrancy guards:** The updated deposit, withdrawal, reserve, claim, accounting callback, and surplus paths use `nonReentrant`.

Both Strategy source bundles contain 38 files. Four project files change (`Strategy.sol`, `IStrategy.sol`, `ERC4626Strategy.sol`, and `K3Strategy.sol`); `IK3Strategy.sol` is added and `MathLib.sol` is removed from the fetched dependency tree. All 20 OpenZeppelin files are unchanged. The Strategy ABI changes.

## Source Verification

All six implementation source bundles were fetched from Etherscan. The complete old/new patches include dependencies. Each fetched project source in the new implementations was also compared byte-for-byte against its Git object at the pinned commit.

| Implementation | New project files matched | Old/new source diff | New source vs. pinned Git commit |
| --- | ---: | --- | --- |
| K3USDeCDO | 15 / 15 | [K3USDeCDO.patch](./diffs/K3USDeCDO.patch) | [K3USDeCDOV2-git.patch](./diffs/K3USDeCDOV2-git.patch) — empty |
| K3CooldownRequestImpl | 4 / 4 | [K3CooldownRequestImpl.patch](./diffs/K3CooldownRequestImpl.patch) | [K3CooldownRequestImplV2-git.patch](./diffs/K3CooldownRequestImplV2-git.patch) — empty |
| K3Strategy | 18 / 18 | [K3Strategy.patch](./diffs/K3Strategy.patch) | [K3StrategyV2-git.patch](./diffs/K3StrategyV2-git.patch) — empty |


The Git comparison covers fetched files under `contracts/`; extra repository files are intentionally excluded. OpenZeppelin dependencies are compared between old and new fetched bundles, not against the project's dependency installation. These checks do not establish compiled bytecode equivalence, constructor/immutable values, storage-layout compatibility, live proxy/admin configuration, or successful execution. Solidity tests, a storage-layout build, and a fork simulation were not run for this report. Old implementation addresses are the supplied deployment baseline, not a live implementation-slot check.

### Comparisons

Initialize the pinned submodule from the report repository root:

```bash
git submodule update --init strategies/k3/v1.2.0/contracts-tranches
cd strategies/k3/v1.2.0
git -C contracts-tranches rev-parse HEAD
```

The commit is `d615f61e01a616b0604b991a6ff4ee6512898a47`. Fetch the sources from the release directory:

```bash
0xweb i 0x605eb7D1FfC8D912f303576721602670c2E75b81 --chain eth --name K3USDeCDOV1
0xweb i 0xc55B5dcfe69C3AC8f3c73Fd9Af19032364Fd63d9 --chain eth --name K3USDeCDOV2
0xweb i 0xD8267D9cf9E3E860977a1A2C3A3C0832bAe32c98 --chain eth --name K3CooldownRequestImplV1
0xweb i 0xC25d0898d55E1A05Be3f105387F21939Cbe358BD --chain eth --name K3CooldownRequestImplV2
0xweb i 0x2b6147431C343f5cdF7EBF54eCC6E4F44D80B18b --chain eth --name K3StrategyV1
0xweb i 0xdB3852b8F07CE4B647f3c58f27E6a4756893270b --chain eth --name K3StrategyV2
```


```bash
git diff --no-index --output=diffs/K3Strategy.patch ./0xc/eth/K3StrategyV1/K3StrategyV1/ ./0xc/eth/K3StrategyV2/K3StrategyV2/
git diff --no-index --no-renames --diff-filter=DM --output=diffs/K3StrategyV2-git.patch ./0xc/eth/K3StrategyV2/K3StrategyV2/contracts/ ./contracts-tranches/contracts/
```


## Timelock Transaction Data

The supplied Safe transaction calls [`0xB2A3CF69C97AFD4dE7882E5fEE120e4efC77B706`](https://etherscan.io/address/0xB2A3CF69C97AFD4dE7882E5fEE120e4efC77B706).

```yaml
Function: scheduleBatch(address[],uint256[],bytes[],bytes32,bytes32,uint256)
Selector: "0x8f2a0bb0"
Predecessor: "0x0000000000000000000000000000000000000000000000000000000000000000"
Salt: "0xd369a12d1a19bc443a684b97c33c767feabd75ab4c25dd320d50325432673ebb"
Delay: 172800 # 48 hours
Values: [0, 0, 0]
```

The batch contains the following calls in execution order. Both proxy upgrades supply empty initialization calldata.

### Transaction #1 — K3USDeCDO ProxyAdmin

To: [`0xd47D62B33c44ea08ae08F3f28e1CaFa9dc42c06A`](https://etherscan.io/address/0xd47D62B33c44ea08ae08F3f28e1CaFa9dc42c06A)

```yaml
Function: upgradeAndCall
Parameters:
  proxy: "0x970D86870ef43f9EEBc9d84579E398b7673015E9"
  implementation: "0xc55B5dcfe69C3AC8f3c73Fd9Af19032364Fd63d9"
  data: "0x"
```

- Old implementation: `0x605eb7D1FfC8D912f303576721602670c2E75b81`
- New implementation: `0xc55B5dcfe69C3AC8f3c73Fd9Af19032364Fd63d9`
- Etherscan source diff, old vs new: [./diffs/K3USDeCDO.patch](./diffs/K3USDeCDO.patch)

### Transaction #2 — K3Strategy ProxyAdmin

To: [`0x49df558d3b9241d1e4CeFD8602A7225c9096AF7D`](https://etherscan.io/address/0x49df558d3b9241d1e4CeFD8602A7225c9096AF7D)

```yaml
Function: upgradeAndCall
Parameters:
  proxy: "0x4Cf383a883A20786C4cBc4AaE36a8DA1ab1372a9"
  implementation: "0xdB3852b8F07CE4B647f3c58f27E6a4756893270b"
  data: "0x"
```

- Old implementation: `0x2b6147431C343f5cdF7EBF54eCC6E4F44D80B18b`
- New implementation: `0xdB3852b8F07CE4B647f3c58f27E6a4756893270b`
- Etherscan source diff, old vs new: [./diffs/K3Strategy.patch](./diffs/K3Strategy.patch)

### Transaction #3 — K3CooldownRequestImpl Beacon

To: [`0x47e0Cb49f2f80cc47be0dD2938C160A81F2BC5e6`](https://etherscan.io/address/0x47e0Cb49f2f80cc47be0dD2938C160A81F2BC5e6)

```yaml
Function: upgradeTo
Parameters:
  newImplementation: "0xC25d0898d55E1A05Be3f105387F21939Cbe358BD"
```

- Old implementation: `0xD8267D9cf9E3E860977a1A2C3A3C0832bAe32c98`
- New implementation: `0xC25d0898d55E1A05Be3f105387F21939Cbe358BD`
- Etherscan source diff, old vs new: [./diffs/K3CooldownRequestImpl.patch](./diffs/K3CooldownRequestImpl.patch)


