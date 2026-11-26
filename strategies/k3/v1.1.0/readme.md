# K3 Strategy Update

This release redeploys `K3CooldownRequestImpl` with the `latestRequestId` tracking introduced in commit [2fddcc6232223cd511c439b1a62cf03a3360416a](https://github.com/Strata-Markets/contracts/commit/2fddcc6232223cd511c439b1a62cf03a3360416a) and upgrades `K3Strategy` to ignore negligible NAV rounding differences that could otherwise trigger unintended reconciliation.

Deployment commit: [`fcb393d62b97b7f9fced87ef97d9baf74ab05f56`](https://github.com/Strata-Markets/contracts/commit/fcb393d62b97b7f9fced87ef97d9baf74ab05f56), pinned in [./contracts-tranches](./contracts-tranches).

# Upgrade via Timelock Transactions

1. Safe Proposal: [#38](https://app.safe.global/transactions/tx?safe=eth:0xA27cA9292268ee0f0258B749f1D5740c9Bb68B50&id=multisig_0xA27cA9292268ee0f0258B749f1D5740c9Bb68B50_0xa8a1a05f9268f1a98aee48e91ca1da7fdf31e2acedaff48e3a90fc7e422aed55)
2. Timelock Schedule: Not provided. The two supplied upgrade calls are documented [below](#timelock-transaction-data).
3. Timelock Execution: Not provided.

----

## Cooldown Request Implementation Redeployment

- Beacon: [`0x47e0Cb49f2f80cc47be0dD2938C160A81F2BC5e6`](https://etherscan.io/address/0x47e0Cb49f2f80cc47be0dD2938C160A81F2BC5e6)
- New implementation: [`0xD8267D9cf9E3E860977a1A2C3A3C0832bAe32c98`](https://etherscan.io/address/0xD8267D9cf9E3E860977a1A2C3A3C0832bAe32c98#code)
- Deployment source: [K3CooldownRequestImpl.sol](https://github.com/Strata-Markets/contracts/blob/fcb393d62b97b7f9fced87ef97d9baf74ab05f56/contracts/tranches/strategies/k3/K3CooldownRequestImpl.sol)


The new implementation's verified source was installed using 0xweb. All **3 project Solidity sources** in the installation match the deployment commit byte-for-byte: `K3CooldownRequestImpl.sol`, `IK3Vault.sol`, and `IUnstakeHandler.sol`.

The verified implementation tracks pending redemption shares and the latest request ID. `isClaimable()` checks whether the latest request has claimable assets; `finalize()` redeems available shares and reverts unless all pending shares have been claimed. The timestamp returned by `request()` is a retry time, not a settlement guarantee.

## Strategy Upgrade

### Implementation Diff

> Compare the **old** Strategy implementation contract source code with the **new** Strategy implementation contract source code on **Etherscan**.

- Proxy: [`0x4Cf383a883A20786C4cBc4AaE36a8DA1ab1372a9`](https://etherscan.io/address/0x4Cf383a883A20786C4cBc4AaE36a8DA1ab1372a9)
- Old implementation: [`0x5033576481D90ABaA9DfE88D57cD52ff3e1925FB`](https://etherscan.io/address/0x5033576481D90ABaA9DfE88D57cD52ff3e1925FB#code)
- New implementation: [`0x2b6147431C343f5cdF7EBF54eCC6E4F44D80B18b`](https://etherscan.io/address/0x2b6147431C343f5cdF7EBF54eCC6E4F44D80B18b#code)

> [./diffs/K3Strategy.patch](./diffs/K3Strategy.patch)

Of the **38 fetched Solidity sources**, only `K3Strategy.sol` changes. The remaining **37 sources**, including all **20 OpenZeppelin sources**, are byte-for-byte identical. The generated Strategy ABIs are identical. No storage declarations or external function signatures change; the new internal constant does not occupy a storage slot.

Previously, `totalAssets(nav, timestamp)` returned live NAV for any decrease, including rounding dust from deposits and withdrawals. The new implementation adds:

```solidity
uint256 internal constant NAV_ROUNDING_TOLERANCE = 1 gwei;
```

This is `0.000000001 USDe` at 18 decimals. The conversion formulas themselves are unchanged. The updated decision order is:

1. Return live NAV when a newly settled epoch is available or tracked NAV is zero.
2. Otherwise, return tracked NAV when the absolute difference from live NAV is at most the tolerance, for either a gain or a loss. This check also precedes the timestamp check.
3. For differences above the tolerance, return live NAV if `timestamp >= block.timestamp` or live NAV has decreased.
4. For remaining same-epoch gains, retain the existing requirement that annualized gain exceed 50 basis points (0.5%); otherwise return tracked NAV.

This prevents rounding dust within the tolerance from surfacing as a NAV change while preserving live NAV after a new settlement and losses above the tolerance.


### Reproduce the Source Comparisons

Run from `strategies/k3/v1.1.0`:

```bash
# Fetch the verified sources from Etherscan.
0xweb i 0xD8267D9cf9E3E860977a1A2C3A3C0832bAe32c98 --chain eth --name K3CooldownRequestImpl
0xweb i 0x5033576481D90ABaA9DfE88D57cD52ff3e1925FB --chain eth --name K3StrategyV1
0xweb i 0x2b6147431C343f5cdF7EBF54eCC6E4F44D80B18b --chain eth --name K3StrategyV2

# Compare the complete fetched Strategy source trees, including dependencies.
git diff --no-index --output=diffs/K3Strategy.patch ./0xc/eth/K3StrategyV1/K3StrategyV1/ ./0xc/eth/K3StrategyV2/K3StrategyV2/
```


## Timelock Transaction Data

Both calls are supplied as originating from the Strata Ethereum Timelock:
[`0xB2A3CF69C97AFD4dE7882E5fEE120e4efC77B706`](https://etherscan.io/address/0xB2A3CF69C97AFD4dE7882E5fEE120e4efC77B706).

### Transaction: #1

To: [`0x47e0Cb49f2f80cc47be0dD2938C160A81F2BC5e6`](https://etherscan.io/address/0x47e0Cb49f2f80cc47be0dD2938C160A81F2BC5e6)

ID: **K3CooldownRequestImpl/beacon**

Data:

```h
0x3659cfe6000000000000000000000000d8267d9cf9e3e860977a1a2c3a3c0832bae32c98
```

Function:

```yaml
Function: upgradeTo
Parameters:
  newImplementation: "0xD8267D9cf9E3E860977a1A2C3A3C0832bAe32c98"
```

This call updates the beacon implementation used by its request proxies. No old implementation source comparison is included because the previous deployment is unverified.

### Transaction: #2

To: [`0x49df558d3b9241d1e4CeFD8602A7225c9096AF7D`](https://etherscan.io/address/0x49df558d3b9241d1e4CeFD8602A7225c9096AF7D)

ID: **K3StrategyProxyAdmin**

Data:

```h
0x9623609d0000000000000000000000004cf383a883a20786c4cbc4aae36a8da1ab1372a90000000000000000000000002b6147431c343f5cdf7ebf54ecc6e4f44d80b18b00000000000000000000000000000000000000000000000000000000000000600000000000000000000000000000000000000000000000000000000000000000
```

Function:

```yaml
Function: upgradeAndCall
Parameters:
  proxy: "0x4Cf383a883A20786C4cBc4AaE36a8DA1ab1372a9"
  implementation: "0x2b6147431C343f5cdF7EBF54eCC6E4F44D80B18b"
  data: "0x"
```

- Old implementation: `0x5033576481D90ABaA9DfE88D57cD52ff3e1925FB`
- New implementation: `0x2b6147431C343f5cdF7EBF54eCC6E4F44D80B18b`
- No initialization calldata is supplied.
- Etherscan source diff, old vs new: [./diffs/K3Strategy.patch](./diffs/K3Strategy.patch)
