/**
 *  AUTO-Generated Class: 2026-12-26 12:46
 *  Implementation: https://etherscan.io/address/0xdB3852b8F07CE4B647f3c58f27E6a4756893270b#code
 */
import di from 'a-di';
import { TAddress } from 'dequanto/models/TAddress';
import { TAccount } from 'dequanto/models/TAccount';
import { TBufferLike } from 'dequanto/models/TBufferLike';
import { ClientEventsStream, TClientEventsStreamData } from 'dequanto/clients/ClientEventsStream';
import { ContractBase } from 'dequanto/contracts/ContractBase';
import { ContractBaseUtils } from 'dequanto/contracts/utils/ContractBaseUtils';
import { ContractStorageReaderBase } from 'dequanto/contracts/ContractStorageReaderBase';
import { TxWriter } from 'dequanto/txs/TxWriter';
import { ITxLogItem } from 'dequanto/txs/receipt/ITxLogItem';
import { Web3Client } from 'dequanto/clients/Web3Client';
import { IBlockchainExplorer } from 'dequanto/explorer/IBlockchainExplorer';
import { SubjectStream } from 'dequanto/class/SubjectStream';


import type { ContractWriter } from 'dequanto/contracts/ContractWriter';
import type { TAbiItem } from 'dequanto/types/TAbi';
import type { TEth } from 'dequanto/models/TEth';
import type { TOverrideReturns } from 'dequanto/utils/types';


import { Evmscan } from 'dequanto/explorer/Evmscan';
import { EvmWeb3Client } from 'dequanto/clients/EvmWeb3Client';

export namespace K3StrategyV2Errors {
    export interface AccessControlUnauthorizedAccount {
        type: 'AccessControlUnauthorizedAccount'
        params: {
            account: TAddress
            neededRole: TEth.Hex
        }
    }
    export interface AlreadyConfigured {
        type: 'AlreadyConfigured'
        params: {
        }
    }
    export interface DepositCapReached {
        type: 'DepositCapReached'
        params: {
            tranche: TAddress
        }
    }
    export interface DepositRejectedByStrategy {
        type: 'DepositRejectedByStrategy'
        params: {
            tranche: TAddress
            token: TAddress
        }
    }
    export interface DepositsDisabled {
        type: 'DepositsDisabled'
        params: {
            tranche: TAddress
        }
    }
    export interface InvalidCaller {
        type: 'InvalidCaller'
        params: {
            caller: TAddress
        }
    }
    export interface InvalidConfigCooldown {
        type: 'InvalidConfigCooldown'
        params: {
        }
    }
    export interface InvalidInitialization {
        type: 'InvalidInitialization'
        params: {
        }
    }
    export interface InvalidTranche {
        type: 'InvalidTranche'
        params: {
            tranche: TAddress
        }
    }
    export interface MinSharesViolation {
        type: 'MinSharesViolation'
        params: {
        }
    }
    export interface NotInitializing {
        type: 'NotInitializing'
        params: {
        }
    }
    export interface OwnableInvalidOwner {
        type: 'OwnableInvalidOwner'
        params: {
            owner: TAddress
        }
    }
    export interface OwnableUnauthorizedAccount {
        type: 'OwnableUnauthorizedAccount'
        params: {
            account: TAddress
        }
    }
    export interface ReentrancyGuardReentrantCall {
        type: 'ReentrancyGuardReentrantCall'
        params: {
        }
    }
    export interface SafeERC20FailedOperation {
        type: 'SafeERC20FailedOperation'
        params: {
            token: TAddress
        }
    }
    export interface TokenDepositPaused {
        type: 'TokenDepositPaused'
        params: {
            tranche: TAddress
            token: TAddress
        }
    }
    export interface TokenWithdrawalPaused {
        type: 'TokenWithdrawalPaused'
        params: {
            tranche: TAddress
            token: TAddress
        }
    }
    export interface Unauthorized {
        type: 'Unauthorized'
        params: {
            sender: TAddress
            calledContract: TAddress
            sel: TEth.Hex
        }
    }
    export interface UnsupportedToken {
        type: 'UnsupportedToken'
        params: {
            token: TAddress
        }
    }
    export interface WithdrawalCapReached {
        type: 'WithdrawalCapReached'
        params: {
            tranche: TAddress
        }
    }
    export interface WithdrawalRejectedByStrategy {
        type: 'WithdrawalRejectedByStrategy'
        params: {
            tranche: TAddress
            token: TAddress
        }
    }
    export interface WithdrawalsDisabled {
        type: 'WithdrawalsDisabled'
        params: {
            tranche: TAddress
        }
    }
    export interface ZeroAddress {
        type: 'ZeroAddress'
        params: {
        }
    }
    export interface ZeroAmount {
        type: 'ZeroAmount'
        params: {
        }
    }
    export type Error = AccessControlUnauthorizedAccount | AlreadyConfigured | DepositCapReached | DepositRejectedByStrategy | DepositsDisabled | InvalidCaller | InvalidConfigCooldown | InvalidInitialization | InvalidTranche | MinSharesViolation | NotInitializing | OwnableInvalidOwner | OwnableUnauthorizedAccount | ReentrancyGuardReentrantCall | SafeERC20FailedOperation | TokenDepositPaused | TokenWithdrawalPaused | Unauthorized | UnsupportedToken | WithdrawalCapReached | WithdrawalRejectedByStrategy | WithdrawalsDisabled | ZeroAddress | ZeroAmount
}

export class K3StrategyV2 extends ContractBase {
    constructor(
        public address: TEth.Address = '0xdB3852b8F07CE4B647f3c58f27E6a4756893270b',
        public client: Web3Client = di.resolve(EvmWeb3Client, { platform: 'eth' }),
        public explorer: IBlockchainExplorer = di.resolve(Evmscan, { platform: 'eth' }),
    ) {
        super(address, client, explorer)

        this.storage = new K3StrategyV2StorageReader(this.address, this.client, this.explorer);
    }

    Types: TK3StrategyV2Types;

    $meta = {
        "class": "./0xc/eth/K3StrategyV2/K3StrategyV2.ts"
    }

    async $constructor (deployer: TSender, vault: TAddress): Promise<TxWriter> {
        throw new Error('Not implemented. Typing purpose. Use the ContractDeployer class to deploy the contract');
    }

    // 0x737b332d
    async COOLDOWN_WORKER_ROLE (): Promise<TEth.Hex> {
        return this.$read(this.$getAbiItem('function', 'COOLDOWN_WORKER_ROLE'));
    }

    // 0xe63ab1e9
    async PAUSER_ROLE (): Promise<TEth.Hex> {
        return this.$read(this.$getAbiItem('function', 'PAUSER_ROLE'));
    }

    // 0xbe290e19
    async PROPOSER_CONFIG_ROLE (): Promise<TEth.Hex> {
        return this.$read(this.$getAbiItem('function', 'PROPOSER_CONFIG_ROLE'));
    }

    // 0xc5f87257
    async RESERVE_MANAGER_ROLE (): Promise<TEth.Hex> {
        return this.$read(this.$getAbiItem('function', 'RESERVE_MANAGER_ROLE'));
    }

    // 0xfb2fa628
    async UPDATER_CDO_APR_ROLE (): Promise<TEth.Hex> {
        return this.$read(this.$getAbiItem('function', 'UPDATER_CDO_APR_ROLE'));
    }

    // 0x8f3cc657
    async UPDATER_FEED_ROLE (): Promise<TEth.Hex> {
        return this.$read(this.$getAbiItem('function', 'UPDATER_FEED_ROLE'));
    }

    // 0x668983ee
    async UPDATER_STRAT_CONFIG_ROLE (): Promise<TEth.Hex> {
        return this.$read(this.$getAbiItem('function', 'UPDATER_STRAT_CONFIG_ROLE'));
    }

    // 0x79ba5097
    async acceptOwnership (sender: TSender, ): Promise<TxWriter> {
        return this.$write(this.$getAbiItem('function', 'acceptOwnership'), sender);
    }

    // 0x7338ddcc
    async acm (): Promise<TAddress> {
        return this.$read(this.$getAbiItem('function', 'acm'));
    }

    // 0xcdf456e1
    async baseAsset (): Promise<TAddress> {
        return this.$read(this.$getAbiItem('function', 'baseAsset'));
    }

    // 0x68a3acfa
    async baseAssetDecimals (): Promise<number> {
        return this.$read(this.$getAbiItem('function', 'baseAssetDecimals'));
    }

    // 0x387a7237
    async cdo (): Promise<TAddress> {
        return this.$read(this.$getAbiItem('function', 'cdo'));
    }

    // 0x3e0b1a23
    async configure (sender: TSender, ): Promise<TxWriter> {
        return this.$write(this.$getAbiItem('function', 'configure'), sender);
    }

    // 0x9447d016
    async convertToAssets (token: TAddress, tokenAmount: bigint, rounding: number): Promise<bigint> {
        return this.$read(this.$getAbiItem('function', 'convertToAssets'), token, tokenAmount, rounding);
    }

    // 0x3fe26fee
    async convertToTokens (token: TAddress, baseAssets: bigint, rounding: number): Promise<bigint> {
        return this.$read(this.$getAbiItem('function', 'convertToTokens'), token, baseAssets, rounding);
    }

        
    // 0x04bbe25e
    async deposit (sender: TSender, tranche: TAddress, token: TAddress, tokenAmount: bigint, baseAssets: bigint, owner: TAddress, input5: TEth.Hex): Promise<TxWriter>
    // 0xa3ed9cd0
    async deposit (sender: TSender, tranche: TAddress, token: TAddress, tokenAmount: bigint, baseAssets: bigint, owner: TAddress): Promise<TxWriter>
        async deposit (sender: TSender, ...args): Promise<TxWriter> {
            let abi = this.$getAbiItemOverload('deposit', args);
            return this.$write(abi, sender, ...args);
        }

    // 0x830a04ff
    async depositFeeBps (input0: TAddress, input1: TAddress, input2: bigint): Promise<bigint> {
        return this.$read(this.$getAbiItem('function', 'depositFeeBps'), input0, input1, input2);
    }

    // 0xca4c111f
    async ensureRedeemable (caller: TAddress, input1: TAddress, baseAssets: bigint): Promise<bigint> {
        return this.$read(this.$getAbiItem('function', 'ensureRedeemable'), caller, input1, baseAssets);
    }

    // 0x3922b602
    async erc20Cooldown (): Promise<TAddress> {
        return this.$read(this.$getAbiItem('function', 'erc20Cooldown'));
    }

    // 0xffc85dc5
    async finalizeDeposits (sender: TSender, ): Promise<TxWriter> {
        return this.$write(this.$getAbiItem('function', 'finalizeDeposits'), sender);
    }

    // 0x6b1c5dba
    async getCDOAddress (): Promise<TAddress> {
        return this.$read(this.$getAbiItem('function', 'getCDOAddress'));
    }

    // 0x679aefce
    async getRate (): Promise<bigint> {
        return this.$read(this.$getAbiItem('function', 'getRate'));
    }

    // 0xd3c7c2c7
    async getSupportedTokens (): Promise<TAddress[]> {
        return this.$read(this.$getAbiItem('function', 'getSupportedTokens'));
    }

    // 0x1459457a
    async initialize (sender: TSender, owner_: TAddress, acm_: TAddress, cdo_: TAddress, erc20Cooldown_: TAddress, unstakeCooldown_: TAddress): Promise<TxWriter> {
        return this.$write(this.$getAbiItem('function', 'initialize'), sender, owner_, acm_, cdo_, erc20Cooldown_, unstakeCooldown_);
    }

    // 0x671d80fd
    async isTokenEnabledForDeposit (tranche: TAddress, token: TAddress): Promise<boolean> {
        return this.$read(this.$getAbiItem('function', 'isTokenEnabledForDeposit'), tranche, token);
    }

    // 0x8b0ae112
    async isTokenEnabledForWithdrawal (tranche: TAddress, token: TAddress): Promise<boolean> {
        return this.$read(this.$getAbiItem('function', 'isTokenEnabledForWithdrawal'), tranche, token);
    }

    // 0xb63a8ca0
    async lastObservedEpochId (): Promise<bigint> {
        return this.$read(this.$getAbiItem('function', 'lastObservedEpochId'));
    }

    // 0x2d76e6ed
    async latestSettledEpochId (): Promise<bigint> {
        return this.$read(this.$getAbiItem('function', 'latestSettledEpochId'));
    }

    // 0x102c86e4
    async maxDeposit (tranche: TAddress, tokenIn: TAddress, input2: bigint): Promise<bigint> {
        return this.$read(this.$getAbiItem('function', 'maxDeposit'), tranche, tokenIn, input2);
    }

    // 0x56433724
    async maxWithdraw (tranche: TAddress, tokenOut: TAddress, input2: bigint): Promise<bigint> {
        return this.$read(this.$getAbiItem('function', 'maxWithdraw'), tranche, tokenOut, input2);
    }

    // 0xa43b7567
    async onAccountingUpdated (sender: TSender, ): Promise<TxWriter> {
        return this.$write(this.$getAbiItem('function', 'onAccountingUpdated'), sender);
    }

    // 0x8da5cb5b
    async owner (): Promise<TAddress> {
        return this.$read(this.$getAbiItem('function', 'owner'));
    }

    // 0x9de4dfca
    async pendingAssets (): Promise<bigint> {
        return this.$read(this.$getAbiItem('function', 'pendingAssets'));
    }

    // 0xe30c3978
    async pendingOwner (): Promise<TAddress> {
        return this.$read(this.$getAbiItem('function', 'pendingOwner'));
    }

    // 0x6fb93754
    async reduceReserve (sender: TSender, token: TAddress, tokenAmount: bigint, receiver: TAddress): Promise<TxWriter> {
        return this.$write(this.$getAbiItem('function', 'reduceReserve'), sender, token, tokenAmount, receiver);
    }

    // 0x715018a6
    async renounceOwnership (sender: TSender, ): Promise<TxWriter> {
        return this.$write(this.$getAbiItem('function', 'renounceOwnership'), sender);
    }

    // 0xe9852e37
    async returnSurplus (sender: TSender, ): Promise<TxWriter> {
        return this.$write(this.$getAbiItem('function', 'returnSurplus'), sender);
    }

    // 0x0e32cb86
    async setAccessControlManager (sender: TSender, accessControlManager_: TAddress): Promise<TxWriter> {
        return this.$write(this.$getAbiItem('function', 'setAccessControlManager'), sender, accessControlManager_);
    }

    // 0xcd123d41
    async setCooldowns (sender: TSender, sharesCooldownJrt_: bigint, sharesCooldownSrt_: bigint): Promise<TxWriter> {
        return this.$write(this.$getAbiItem('function', 'setCooldowns'), sender, sharesCooldownJrt_, sharesCooldownSrt_);
    }

    // 0x8d68cfa6
    async setTokenConfig (sender: TSender, token: TAddress, config: { jrtDepositsPaused: boolean, jrtWithdrawalsPaused: boolean, srtDepositsPaused: boolean, srtWithdrawalsPaused: boolean }): Promise<TxWriter> {
        return this.$write(this.$getAbiItem('function', 'setTokenConfig'), sender, token, config);
    }

    // 0x593ec077
    async setTwoStepConfigManager (sender: TSender, twoStepConfigManager_: TAddress): Promise<TxWriter> {
        return this.$write(this.$getAbiItem('function', 'setTwoStepConfigManager'), sender, twoStepConfigManager_);
    }

    // 0x34a4338a
    async setValuationKeeper (sender: TSender, valuationKeeper_: TAddress): Promise<TxWriter> {
        return this.$write(this.$getAbiItem('function', 'setValuationKeeper'), sender, valuationKeeper_);
    }

    // 0x6c9fa59e
    async shareToken (): Promise<TAddress> {
        return this.$read(this.$getAbiItem('function', 'shareToken'));
    }

    // 0xa23645b2
    async shareTokenDecimals (): Promise<number> {
        return this.$read(this.$getAbiItem('function', 'shareTokenDecimals'));
    }

    // 0x45ec1f06
    async sharesCooldownJrt (): Promise<bigint> {
        return this.$read(this.$getAbiItem('function', 'sharesCooldownJrt'));
    }

    // 0x59bafe1f
    async sharesCooldownSrt (): Promise<bigint> {
        return this.$read(this.$getAbiItem('function', 'sharesCooldownSrt'));
    }

    // 0x061f7650
    async supportsToken (token: TAddress): Promise<boolean> {
        return this.$read(this.$getAbiItem('function', 'supportsToken'), token);
    }

    // 0x1b69dc5f
    async tokenConfigs (token: TAddress): Promise<{ jrtDepositsPaused: boolean, jrtWithdrawalsPaused: boolean, srtDepositsPaused: boolean, srtWithdrawalsPaused: boolean }> {
        return this.$read(this.$getAbiItem('function', 'tokenConfigs'), token);
    }

        
    // 0x01e1d114
    async totalAssets (): Promise<bigint>
    // 0x923f82f3
    async totalAssets (nav: bigint, input1: bigint): Promise<bigint>
        async totalAssets (...args): Promise<bigint> {
            let abi = this.$getAbiItemOverload('totalAssets', args);
            return this.$read(abi, ...args);
        }

    // 0xf2fde38b
    async transferOwnership (sender: TSender, newOwner: TAddress): Promise<TxWriter> {
        return this.$write(this.$getAbiItem('function', 'transferOwnership'), sender, newOwner);
    }

    // 0x2a1590a4
    async twoStepConfigManager (): Promise<TAddress> {
        return this.$read(this.$getAbiItem('function', 'twoStepConfigManager'));
    }

    // 0x7eefd5ae
    async unstakeCooldown (): Promise<TAddress> {
        return this.$read(this.$getAbiItem('function', 'unstakeCooldown'));
    }

    // 0x27549e30
    async valuationKeeper (): Promise<TAddress> {
        return this.$read(this.$getAbiItem('function', 'valuationKeeper'));
    }

        
    // 0x1e9d4f8f
    async withdraw (sender: TSender, tranche: TAddress, token: TAddress, tokenAmount: bigint, baseAssets: bigint, _sender: TAddress, receiver: TAddress, shouldSkipCooldown: boolean): Promise<TxWriter>
    // 0x390425b0
    async withdraw (sender: TSender, tranche: TAddress, token: TAddress, tokenAmount: bigint, baseAssets: bigint, _sender: TAddress, receiver: TAddress): Promise<TxWriter>
    // 0x44ed3f49
    async withdraw (sender: TSender, tranche: TAddress, token: TAddress, tokenAmount: bigint, baseAssets: bigint, _sender: TAddress, receiver: TAddress, shouldSkipCooldown: boolean, input7: TEth.Hex): Promise<TxWriter>
        async withdraw (sender: TSender, ...args): Promise<TxWriter> {
            let abi = this.$getAbiItemOverload('withdraw', args);
            return this.$write(abi, sender, ...args);
        }

    $call () {
        return super.$call() as IK3StrategyV2TxCaller;
    }
    $signed (): TOverrideReturns<IK3StrategyV2TxCaller, Promise<{ signed: TEth.Hex, error?: Error & { data?: { type: string, params } } }>> {
        return super.$signed() as any;
    }
    $data (): IK3StrategyV2TxData {
        return super.$data() as IK3StrategyV2TxData;
    }
    $gas (): TOverrideReturns<IK3StrategyV2TxCaller, Promise<{ gas?: bigint, price?: bigint, error?: Error & { data?: { type: string, params } } }>> {
        return super.$gas() as any;
    }

    onTransaction <TMethod extends keyof TK3StrategyV2Types['Methods']> (method: TMethod, options: Parameters<ContractBase['$onTransaction']>[0]): SubjectStream<{
        tx: TEth.Tx
        block: TEth.Block<TEth.Hex>
        calldata: {
            method: TMethod
            arguments: TK3StrategyV2Types['Methods'][TMethod]['arguments']
        }
    }> {
        options ??= {};
        options.filter ??= {};
        options.filter.method = method;
        return <any> this.$onTransaction(options);
    }

    onLog (event: keyof TEvents, cb?: (event: TClientEventsStreamData) => void): ClientEventsStream<TClientEventsStreamData> {
        return this.$onLog(event, cb);
    }

    async getPastLogs <TEventName extends keyof TEvents> (
        events: TEventName[]
        , options?: TEventLogOptions<TEventParams<TEventName>>
    ): Promise<ITxLogItem<TEventParams<TEventName>, TEventName>[]>
    async getPastLogs <TEventName extends keyof TEvents> (
        event: TEventName
        , options?: TEventLogOptions<TEventParams<TEventName>>
    ): Promise<ITxLogItem<TEventParams<TEventName>, TEventName>[]>
    async getPastLogs (mix: any, options?): Promise<any> {
        return await super.getPastLogs(mix, options) as any;
    }

    onCooldownsChanged (fn?: (event: TClientEventsStreamData<TEventArguments<'CooldownsChanged'>>) => void): ClientEventsStream<TClientEventsStreamData<TEventArguments<'CooldownsChanged'>>> {
        return this.$onLog('CooldownsChanged', fn);
    }

    onDepositRequested (fn?: (event: TClientEventsStreamData<TEventArguments<'DepositRequested'>>) => void): ClientEventsStream<TClientEventsStreamData<TEventArguments<'DepositRequested'>>> {
        return this.$onLog('DepositRequested', fn);
    }

    onDepositsFinalized (fn?: (event: TClientEventsStreamData<TEventArguments<'DepositsFinalized'>>) => void): ClientEventsStream<TClientEventsStreamData<TEventArguments<'DepositsFinalized'>>> {
        return this.$onLog('DepositsFinalized', fn);
    }

    onInitialized (fn?: (event: TClientEventsStreamData<TEventArguments<'Initialized'>>) => void): ClientEventsStream<TClientEventsStreamData<TEventArguments<'Initialized'>>> {
        return this.$onLog('Initialized', fn);
    }

    onNewAccessControlManager (fn?: (event: TClientEventsStreamData<TEventArguments<'NewAccessControlManager'>>) => void): ClientEventsStream<TClientEventsStreamData<TEventArguments<'NewAccessControlManager'>>> {
        return this.$onLog('NewAccessControlManager', fn);
    }

    onNewTwoStepConfigManager (fn?: (event: TClientEventsStreamData<TEventArguments<'NewTwoStepConfigManager'>>) => void): ClientEventsStream<TClientEventsStreamData<TEventArguments<'NewTwoStepConfigManager'>>> {
        return this.$onLog('NewTwoStepConfigManager', fn);
    }

    onNewValuationKeeper (fn?: (event: TClientEventsStreamData<TEventArguments<'NewValuationKeeper'>>) => void): ClientEventsStream<TClientEventsStreamData<TEventArguments<'NewValuationKeeper'>>> {
        return this.$onLog('NewValuationKeeper', fn);
    }

    onOwnershipTransferStarted (fn?: (event: TClientEventsStreamData<TEventArguments<'OwnershipTransferStarted'>>) => void): ClientEventsStream<TClientEventsStreamData<TEventArguments<'OwnershipTransferStarted'>>> {
        return this.$onLog('OwnershipTransferStarted', fn);
    }

    onOwnershipTransferred (fn?: (event: TClientEventsStreamData<TEventArguments<'OwnershipTransferred'>>) => void): ClientEventsStream<TClientEventsStreamData<TEventArguments<'OwnershipTransferred'>>> {
        return this.$onLog('OwnershipTransferred', fn);
    }

    onTokenConfigChanged (fn?: (event: TClientEventsStreamData<TEventArguments<'TokenConfigChanged'>>) => void): ClientEventsStream<TClientEventsStreamData<TEventArguments<'TokenConfigChanged'>>> {
        return this.$onLog('TokenConfigChanged', fn);
    }

    extractLogsCooldownsChanged (tx: TEth.TxReceipt): ITxLogItem<TEventParams<'CooldownsChanged'>>[] {
        let abi = this.$getAbiItem('event', 'CooldownsChanged');
        return this.$extractLogs(tx, abi) as any as ITxLogItem<TEventParams<'CooldownsChanged'>>[];
    }

    extractLogsDepositRequested (tx: TEth.TxReceipt): ITxLogItem<TEventParams<'DepositRequested'>>[] {
        let abi = this.$getAbiItem('event', 'DepositRequested');
        return this.$extractLogs(tx, abi) as any as ITxLogItem<TEventParams<'DepositRequested'>>[];
    }

    extractLogsDepositsFinalized (tx: TEth.TxReceipt): ITxLogItem<TEventParams<'DepositsFinalized'>>[] {
        let abi = this.$getAbiItem('event', 'DepositsFinalized');
        return this.$extractLogs(tx, abi) as any as ITxLogItem<TEventParams<'DepositsFinalized'>>[];
    }

    extractLogsInitialized (tx: TEth.TxReceipt): ITxLogItem<TEventParams<'Initialized'>>[] {
        let abi = this.$getAbiItem('event', 'Initialized');
        return this.$extractLogs(tx, abi) as any as ITxLogItem<TEventParams<'Initialized'>>[];
    }

    extractLogsNewAccessControlManager (tx: TEth.TxReceipt): ITxLogItem<TEventParams<'NewAccessControlManager'>>[] {
        let abi = this.$getAbiItem('event', 'NewAccessControlManager');
        return this.$extractLogs(tx, abi) as any as ITxLogItem<TEventParams<'NewAccessControlManager'>>[];
    }

    extractLogsNewTwoStepConfigManager (tx: TEth.TxReceipt): ITxLogItem<TEventParams<'NewTwoStepConfigManager'>>[] {
        let abi = this.$getAbiItem('event', 'NewTwoStepConfigManager');
        return this.$extractLogs(tx, abi) as any as ITxLogItem<TEventParams<'NewTwoStepConfigManager'>>[];
    }

    extractLogsNewValuationKeeper (tx: TEth.TxReceipt): ITxLogItem<TEventParams<'NewValuationKeeper'>>[] {
        let abi = this.$getAbiItem('event', 'NewValuationKeeper');
        return this.$extractLogs(tx, abi) as any as ITxLogItem<TEventParams<'NewValuationKeeper'>>[];
    }

    extractLogsOwnershipTransferStarted (tx: TEth.TxReceipt): ITxLogItem<TEventParams<'OwnershipTransferStarted'>>[] {
        let abi = this.$getAbiItem('event', 'OwnershipTransferStarted');
        return this.$extractLogs(tx, abi) as any as ITxLogItem<TEventParams<'OwnershipTransferStarted'>>[];
    }

    extractLogsOwnershipTransferred (tx: TEth.TxReceipt): ITxLogItem<TEventParams<'OwnershipTransferred'>>[] {
        let abi = this.$getAbiItem('event', 'OwnershipTransferred');
        return this.$extractLogs(tx, abi) as any as ITxLogItem<TEventParams<'OwnershipTransferred'>>[];
    }

    extractLogsTokenConfigChanged (tx: TEth.TxReceipt): ITxLogItem<TEventParams<'TokenConfigChanged'>>[] {
        let abi = this.$getAbiItem('event', 'TokenConfigChanged');
        return this.$extractLogs(tx, abi) as any as ITxLogItem<TEventParams<'TokenConfigChanged'>>[];
    }

    async getPastLogsCooldownsChanged (options?: {
        fromBlock?: number | Date
        toBlock?: number | Date
        params?: {  }
    }): Promise<ITxLogItem<TEventParams<'CooldownsChanged'>>[]> {
        return await this.$getPastLogsParsed('CooldownsChanged', options) as any;
    }

    async getPastLogsDepositRequested (options?: {
        fromBlock?: number | Date
        toBlock?: number | Date
        params?: { requestId?: bigint }
    }): Promise<ITxLogItem<TEventParams<'DepositRequested'>>[]> {
        return await this.$getPastLogsParsed('DepositRequested', options) as any;
    }

    async getPastLogsDepositsFinalized (options?: {
        fromBlock?: number | Date
        toBlock?: number | Date
        params?: {  }
    }): Promise<ITxLogItem<TEventParams<'DepositsFinalized'>>[]> {
        return await this.$getPastLogsParsed('DepositsFinalized', options) as any;
    }

    async getPastLogsInitialized (options?: {
        fromBlock?: number | Date
        toBlock?: number | Date
        params?: {  }
    }): Promise<ITxLogItem<TEventParams<'Initialized'>>[]> {
        return await this.$getPastLogsParsed('Initialized', options) as any;
    }

    async getPastLogsNewAccessControlManager (options?: {
        fromBlock?: number | Date
        toBlock?: number | Date
        params?: {  }
    }): Promise<ITxLogItem<TEventParams<'NewAccessControlManager'>>[]> {
        return await this.$getPastLogsParsed('NewAccessControlManager', options) as any;
    }

    async getPastLogsNewTwoStepConfigManager (options?: {
        fromBlock?: number | Date
        toBlock?: number | Date
        params?: {  }
    }): Promise<ITxLogItem<TEventParams<'NewTwoStepConfigManager'>>[]> {
        return await this.$getPastLogsParsed('NewTwoStepConfigManager', options) as any;
    }

    async getPastLogsNewValuationKeeper (options?: {
        fromBlock?: number | Date
        toBlock?: number | Date
        params?: {  }
    }): Promise<ITxLogItem<TEventParams<'NewValuationKeeper'>>[]> {
        return await this.$getPastLogsParsed('NewValuationKeeper', options) as any;
    }

    async getPastLogsOwnershipTransferStarted (options?: {
        fromBlock?: number | Date
        toBlock?: number | Date
        params?: { previousOwner?: TAddress,newOwner?: TAddress }
    }): Promise<ITxLogItem<TEventParams<'OwnershipTransferStarted'>>[]> {
        return await this.$getPastLogsParsed('OwnershipTransferStarted', options) as any;
    }

    async getPastLogsOwnershipTransferred (options?: {
        fromBlock?: number | Date
        toBlock?: number | Date
        params?: { previousOwner?: TAddress,newOwner?: TAddress }
    }): Promise<ITxLogItem<TEventParams<'OwnershipTransferred'>>[]> {
        return await this.$getPastLogsParsed('OwnershipTransferred', options) as any;
    }

    async getPastLogsTokenConfigChanged (options?: {
        fromBlock?: number | Date
        toBlock?: number | Date
        params?: {  }
    }): Promise<ITxLogItem<TEventParams<'TokenConfigChanged'>>[]> {
        return await this.$getPastLogsParsed('TokenConfigChanged', options) as any;
    }

    abi: TAbiItem[] = [{"inputs":[{"internalType":"contract IK3Vault","name":"vault","type":"address"}],"stateMutability":"nonpayable","type":"constructor"},{"inputs":[{"internalType":"address","name":"account","type":"address"},{"internalType":"bytes32","name":"neededRole","type":"bytes32"}],"name":"AccessControlUnauthorizedAccount","type":"error"},{"inputs":[],"name":"AlreadyConfigured","type":"error"},{"inputs":[{"internalType":"address","name":"tranche","type":"address"}],"name":"DepositCapReached","type":"error"},{"inputs":[{"internalType":"address","name":"tranche","type":"address"},{"internalType":"address","name":"token","type":"address"}],"name":"DepositRejectedByStrategy","type":"error"},{"inputs":[{"internalType":"address","name":"tranche","type":"address"}],"name":"DepositsDisabled","type":"error"},{"inputs":[{"internalType":"address","name":"caller","type":"address"}],"name":"InvalidCaller","type":"error"},{"inputs":[],"name":"InvalidConfigCooldown","type":"error"},{"inputs":[],"name":"InvalidInitialization","type":"error"},{"inputs":[{"internalType":"address","name":"tranche","type":"address"}],"name":"InvalidTranche","type":"error"},{"inputs":[],"name":"MinSharesViolation","type":"error"},{"inputs":[],"name":"NotInitializing","type":"error"},{"inputs":[{"internalType":"address","name":"owner","type":"address"}],"name":"OwnableInvalidOwner","type":"error"},{"inputs":[{"internalType":"address","name":"account","type":"address"}],"name":"OwnableUnauthorizedAccount","type":"error"},{"inputs":[],"name":"ReentrancyGuardReentrantCall","type":"error"},{"inputs":[{"internalType":"address","name":"token","type":"address"}],"name":"SafeERC20FailedOperation","type":"error"},{"inputs":[{"internalType":"address","name":"tranche","type":"address"},{"internalType":"address","name":"token","type":"address"}],"name":"TokenDepositPaused","type":"error"},{"inputs":[{"internalType":"address","name":"tranche","type":"address"},{"internalType":"address","name":"token","type":"address"}],"name":"TokenWithdrawalPaused","type":"error"},{"inputs":[{"internalType":"address","name":"sender","type":"address"},{"internalType":"address","name":"calledContract","type":"address"},{"internalType":"bytes4","name":"sel","type":"bytes4"}],"name":"Unauthorized","type":"error"},{"inputs":[{"internalType":"address","name":"token","type":"address"}],"name":"UnsupportedToken","type":"error"},{"inputs":[{"internalType":"address","name":"tranche","type":"address"}],"name":"WithdrawalCapReached","type":"error"},{"inputs":[{"internalType":"address","name":"tranche","type":"address"},{"internalType":"address","name":"token","type":"address"}],"name":"WithdrawalRejectedByStrategy","type":"error"},{"inputs":[{"internalType":"address","name":"tranche","type":"address"}],"name":"WithdrawalsDisabled","type":"error"},{"inputs":[],"name":"ZeroAddress","type":"error"},{"inputs":[],"name":"ZeroAmount","type":"error"},{"anonymous":false,"inputs":[{"indexed":false,"internalType":"uint256","name":"jrt","type":"uint256"},{"indexed":false,"internalType":"uint256","name":"srt","type":"uint256"}],"name":"CooldownsChanged","type":"event"},{"anonymous":false,"inputs":[{"indexed":true,"internalType":"uint256","name":"requestId","type":"uint256"},{"indexed":false,"internalType":"uint256","name":"assets","type":"uint256"}],"name":"DepositRequested","type":"event"},{"anonymous":false,"inputs":[{"indexed":false,"internalType":"uint256","name":"assets","type":"uint256"},{"indexed":false,"internalType":"uint256","name":"shares","type":"uint256"}],"name":"DepositsFinalized","type":"event"},{"anonymous":false,"inputs":[{"indexed":false,"internalType":"uint64","name":"version","type":"uint64"}],"name":"Initialized","type":"event"},{"anonymous":false,"inputs":[{"indexed":false,"internalType":"address","name":"accessControlManager","type":"address"}],"name":"NewAccessControlManager","type":"event"},{"anonymous":false,"inputs":[{"indexed":false,"internalType":"address","name":"twoStepConfigManager","type":"address"}],"name":"NewTwoStepConfigManager","type":"event"},{"anonymous":false,"inputs":[{"indexed":false,"internalType":"address","name":"valuationKeeper","type":"address"}],"name":"NewValuationKeeper","type":"event"},{"anonymous":false,"inputs":[{"indexed":true,"internalType":"address","name":"previousOwner","type":"address"},{"indexed":true,"internalType":"address","name":"newOwner","type":"address"}],"name":"OwnershipTransferStarted","type":"event"},{"anonymous":false,"inputs":[{"indexed":true,"internalType":"address","name":"previousOwner","type":"address"},{"indexed":true,"internalType":"address","name":"newOwner","type":"address"}],"name":"OwnershipTransferred","type":"event"},{"anonymous":false,"inputs":[{"indexed":false,"internalType":"address","name":"token","type":"address"},{"components":[{"internalType":"bool","name":"jrtDepositsPaused","type":"bool"},{"internalType":"bool","name":"jrtWithdrawalsPaused","type":"bool"},{"internalType":"bool","name":"srtDepositsPaused","type":"bool"},{"internalType":"bool","name":"srtWithdrawalsPaused","type":"bool"}],"indexed":false,"internalType":"struct ERC4626Strategy.TTokenConfig","name":"config","type":"tuple"}],"name":"TokenConfigChanged","type":"event"},{"inputs":[],"name":"COOLDOWN_WORKER_ROLE","outputs":[{"internalType":"bytes32","name":"","type":"bytes32"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"PAUSER_ROLE","outputs":[{"internalType":"bytes32","name":"","type":"bytes32"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"PROPOSER_CONFIG_ROLE","outputs":[{"internalType":"bytes32","name":"","type":"bytes32"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"RESERVE_MANAGER_ROLE","outputs":[{"internalType":"bytes32","name":"","type":"bytes32"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"UPDATER_CDO_APR_ROLE","outputs":[{"internalType":"bytes32","name":"","type":"bytes32"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"UPDATER_FEED_ROLE","outputs":[{"internalType":"bytes32","name":"","type":"bytes32"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"UPDATER_STRAT_CONFIG_ROLE","outputs":[{"internalType":"bytes32","name":"","type":"bytes32"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"acceptOwnership","outputs":[],"stateMutability":"nonpayable","type":"function"},{"inputs":[],"name":"acm","outputs":[{"internalType":"contract IAccessControlManager","name":"","type":"address"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"baseAsset","outputs":[{"internalType":"address","name":"","type":"address"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"baseAssetDecimals","outputs":[{"internalType":"uint8","name":"","type":"uint8"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"cdo","outputs":[{"internalType":"contract IStrataCDO","name":"","type":"address"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"configure","outputs":[],"stateMutability":"nonpayable","type":"function"},{"inputs":[{"internalType":"address","name":"token","type":"address"},{"internalType":"uint256","name":"tokenAmount","type":"uint256"},{"internalType":"enum Math.Rounding","name":"rounding","type":"uint8"}],"name":"convertToAssets","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"},{"inputs":[{"internalType":"address","name":"token","type":"address"},{"internalType":"uint256","name":"baseAssets","type":"uint256"},{"internalType":"enum Math.Rounding","name":"rounding","type":"uint8"}],"name":"convertToTokens","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"},{"inputs":[{"internalType":"address","name":"tranche","type":"address"},{"internalType":"address","name":"token","type":"address"},{"internalType":"uint256","name":"tokenAmount","type":"uint256"},{"internalType":"uint256","name":"baseAssets","type":"uint256"},{"internalType":"address","name":"owner","type":"address"},{"internalType":"bytes","name":"","type":"bytes"}],"name":"deposit","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"nonpayable","type":"function"},{"inputs":[{"internalType":"address","name":"tranche","type":"address"},{"internalType":"address","name":"token","type":"address"},{"internalType":"uint256","name":"tokenAmount","type":"uint256"},{"internalType":"uint256","name":"baseAssets","type":"uint256"},{"internalType":"address","name":"owner","type":"address"}],"name":"deposit","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"nonpayable","type":"function"},{"inputs":[{"internalType":"address","name":"","type":"address"},{"internalType":"address","name":"","type":"address"},{"internalType":"uint256","name":"","type":"uint256"}],"name":"depositFeeBps","outputs":[{"internalType":"uint256","name":"feeBps","type":"uint256"}],"stateMutability":"view","type":"function"},{"inputs":[{"internalType":"address","name":"caller","type":"address"},{"internalType":"address","name":"","type":"address"},{"internalType":"uint256","name":"baseAssets","type":"uint256"}],"name":"ensureRedeemable","outputs":[],"stateMutability":"view","type":"function"},{"inputs":[],"name":"erc20Cooldown","outputs":[{"internalType":"contract IERC20Cooldown","name":"","type":"address"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"finalizeDeposits","outputs":[{"internalType":"uint256","name":"assets","type":"uint256"},{"internalType":"uint256","name":"shares","type":"uint256"}],"stateMutability":"nonpayable","type":"function"},{"inputs":[],"name":"getCDOAddress","outputs":[{"internalType":"address","name":"","type":"address"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"getRate","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"getSupportedTokens","outputs":[{"internalType":"contract IERC20[]","name":"","type":"address[]"}],"stateMutability":"view","type":"function"},{"inputs":[{"internalType":"address","name":"owner_","type":"address"},{"internalType":"address","name":"acm_","type":"address"},{"internalType":"contract IStrataCDO","name":"cdo_","type":"address"},{"internalType":"contract IERC20Cooldown","name":"erc20Cooldown_","type":"address"},{"internalType":"contract IUnstakeCooldown","name":"unstakeCooldown_","type":"address"}],"name":"initialize","outputs":[],"stateMutability":"nonpayable","type":"function"},{"inputs":[{"internalType":"address","name":"tranche","type":"address"},{"internalType":"address","name":"token","type":"address"}],"name":"isTokenEnabledForDeposit","outputs":[{"internalType":"bool","name":"","type":"bool"}],"stateMutability":"view","type":"function"},{"inputs":[{"internalType":"address","name":"tranche","type":"address"},{"internalType":"address","name":"token","type":"address"}],"name":"isTokenEnabledForWithdrawal","outputs":[{"internalType":"bool","name":"","type":"bool"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"lastObservedEpochId","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"latestSettledEpochId","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"},{"inputs":[{"internalType":"address","name":"tranche","type":"address"},{"internalType":"address","name":"tokenIn","type":"address"},{"internalType":"uint256","name":"","type":"uint256"}],"name":"maxDeposit","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"},{"inputs":[{"internalType":"address","name":"tranche","type":"address"},{"internalType":"address","name":"tokenOut","type":"address"},{"internalType":"uint256","name":"","type":"uint256"}],"name":"maxWithdraw","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"onAccountingUpdated","outputs":[],"stateMutability":"nonpayable","type":"function"},{"inputs":[],"name":"owner","outputs":[{"internalType":"address","name":"","type":"address"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"pendingAssets","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"pendingOwner","outputs":[{"internalType":"address","name":"","type":"address"}],"stateMutability":"view","type":"function"},{"inputs":[{"internalType":"address","name":"token","type":"address"},{"internalType":"uint256","name":"tokenAmount","type":"uint256"},{"internalType":"address","name":"receiver","type":"address"}],"name":"reduceReserve","outputs":[],"stateMutability":"nonpayable","type":"function"},{"inputs":[],"name":"renounceOwnership","outputs":[],"stateMutability":"nonpayable","type":"function"},{"inputs":[],"name":"returnSurplus","outputs":[],"stateMutability":"nonpayable","type":"function"},{"inputs":[{"internalType":"address","name":"accessControlManager_","type":"address"}],"name":"setAccessControlManager","outputs":[],"stateMutability":"nonpayable","type":"function"},{"inputs":[{"internalType":"uint256","name":"sharesCooldownJrt_","type":"uint256"},{"internalType":"uint256","name":"sharesCooldownSrt_","type":"uint256"}],"name":"setCooldowns","outputs":[],"stateMutability":"nonpayable","type":"function"},{"inputs":[{"internalType":"address","name":"token","type":"address"},{"components":[{"internalType":"bool","name":"jrtDepositsPaused","type":"bool"},{"internalType":"bool","name":"jrtWithdrawalsPaused","type":"bool"},{"internalType":"bool","name":"srtDepositsPaused","type":"bool"},{"internalType":"bool","name":"srtWithdrawalsPaused","type":"bool"}],"internalType":"struct ERC4626Strategy.TTokenConfig","name":"config","type":"tuple"}],"name":"setTokenConfig","outputs":[],"stateMutability":"nonpayable","type":"function"},{"inputs":[{"internalType":"address","name":"twoStepConfigManager_","type":"address"}],"name":"setTwoStepConfigManager","outputs":[],"stateMutability":"nonpayable","type":"function"},{"inputs":[{"internalType":"address","name":"valuationKeeper_","type":"address"}],"name":"setValuationKeeper","outputs":[],"stateMutability":"nonpayable","type":"function"},{"inputs":[],"name":"shareToken","outputs":[{"internalType":"address","name":"","type":"address"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"shareTokenDecimals","outputs":[{"internalType":"uint8","name":"","type":"uint8"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"sharesCooldownJrt","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"sharesCooldownSrt","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"},{"inputs":[{"internalType":"address","name":"token","type":"address"}],"name":"supportsToken","outputs":[{"internalType":"bool","name":"","type":"bool"}],"stateMutability":"view","type":"function"},{"inputs":[{"internalType":"address","name":"token","type":"address"}],"name":"tokenConfigs","outputs":[{"internalType":"bool","name":"jrtDepositsPaused","type":"bool"},{"internalType":"bool","name":"jrtWithdrawalsPaused","type":"bool"},{"internalType":"bool","name":"srtDepositsPaused","type":"bool"},{"internalType":"bool","name":"srtWithdrawalsPaused","type":"bool"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"totalAssets","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"},{"inputs":[{"internalType":"uint256","name":"nav","type":"uint256"},{"internalType":"uint256","name":"","type":"uint256"}],"name":"totalAssets","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"},{"inputs":[{"internalType":"address","name":"newOwner","type":"address"}],"name":"transferOwnership","outputs":[],"stateMutability":"nonpayable","type":"function"},{"inputs":[],"name":"twoStepConfigManager","outputs":[{"internalType":"address","name":"","type":"address"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"unstakeCooldown","outputs":[{"internalType":"contract IUnstakeCooldown","name":"","type":"address"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"valuationKeeper","outputs":[{"internalType":"address","name":"","type":"address"}],"stateMutability":"view","type":"function"},{"inputs":[{"internalType":"address","name":"tranche","type":"address"},{"internalType":"address","name":"token","type":"address"},{"internalType":"uint256","name":"tokenAmount","type":"uint256"},{"internalType":"uint256","name":"baseAssets","type":"uint256"},{"internalType":"address","name":"sender","type":"address"},{"internalType":"address","name":"receiver","type":"address"},{"internalType":"bool","name":"shouldSkipCooldown","type":"bool"}],"name":"withdraw","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"nonpayable","type":"function"},{"inputs":[{"internalType":"address","name":"tranche","type":"address"},{"internalType":"address","name":"token","type":"address"},{"internalType":"uint256","name":"tokenAmount","type":"uint256"},{"internalType":"uint256","name":"baseAssets","type":"uint256"},{"internalType":"address","name":"sender","type":"address"},{"internalType":"address","name":"receiver","type":"address"}],"name":"withdraw","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"nonpayable","type":"function"},{"inputs":[{"internalType":"address","name":"tranche","type":"address"},{"internalType":"address","name":"token","type":"address"},{"internalType":"uint256","name":"tokenAmount","type":"uint256"},{"internalType":"uint256","name":"baseAssets","type":"uint256"},{"internalType":"address","name":"sender","type":"address"},{"internalType":"address","name":"receiver","type":"address"},{"internalType":"bool","name":"shouldSkipCooldown","type":"bool"},{"internalType":"bytes","name":"","type":"bytes"}],"name":"withdraw","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"nonpayable","type":"function"}]

    declare storage: K3StrategyV2StorageReader
}

type TSender = TAccount & {
    value?: string | number | bigint
}

type TEventLogOptions<TParams> = {
    fromBlock?: number | Date
    toBlock?: number | Date
    params?: TParams
}

export type TK3StrategyV2Types = {
    Events: {
        CooldownsChanged: {
            outputParams: { jrt: bigint, srt: bigint },
            outputArgs:   [ jrt: bigint, srt: bigint ],
        }
        DepositRequested: {
            outputParams: { requestId: bigint, assets: bigint },
            outputArgs:   [ requestId: bigint, assets: bigint ],
        }
        DepositsFinalized: {
            outputParams: { assets: bigint, shares: bigint },
            outputArgs:   [ assets: bigint, shares: bigint ],
        }
        Initialized: {
            outputParams: { version: number },
            outputArgs:   [ version: number ],
        }
        NewAccessControlManager: {
            outputParams: { accessControlManager: TAddress },
            outputArgs:   [ accessControlManager: TAddress ],
        }
        NewTwoStepConfigManager: {
            outputParams: { twoStepConfigManager: TAddress },
            outputArgs:   [ twoStepConfigManager: TAddress ],
        }
        NewValuationKeeper: {
            outputParams: { valuationKeeper: TAddress },
            outputArgs:   [ valuationKeeper: TAddress ],
        }
        OwnershipTransferStarted: {
            outputParams: { previousOwner: TAddress, newOwner: TAddress },
            outputArgs:   [ previousOwner: TAddress, newOwner: TAddress ],
        }
        OwnershipTransferred: {
            outputParams: { previousOwner: TAddress, newOwner: TAddress },
            outputArgs:   [ previousOwner: TAddress, newOwner: TAddress ],
        }
        TokenConfigChanged: {
            outputParams: { token: TAddress, config: { jrtDepositsPaused: boolean, jrtWithdrawalsPaused: boolean, srtDepositsPaused: boolean, srtWithdrawalsPaused: boolean } },
            outputArgs:   [ token: TAddress, config: { jrtDepositsPaused: boolean, jrtWithdrawalsPaused: boolean, srtDepositsPaused: boolean, srtWithdrawalsPaused: boolean } ],
        }
    },
    Methods: {
        COOLDOWN_WORKER_ROLE: {
          method: "COOLDOWN_WORKER_ROLE"
          arguments: [  ]
        }
        PAUSER_ROLE: {
          method: "PAUSER_ROLE"
          arguments: [  ]
        }
        PROPOSER_CONFIG_ROLE: {
          method: "PROPOSER_CONFIG_ROLE"
          arguments: [  ]
        }
        RESERVE_MANAGER_ROLE: {
          method: "RESERVE_MANAGER_ROLE"
          arguments: [  ]
        }
        UPDATER_CDO_APR_ROLE: {
          method: "UPDATER_CDO_APR_ROLE"
          arguments: [  ]
        }
        UPDATER_FEED_ROLE: {
          method: "UPDATER_FEED_ROLE"
          arguments: [  ]
        }
        UPDATER_STRAT_CONFIG_ROLE: {
          method: "UPDATER_STRAT_CONFIG_ROLE"
          arguments: [  ]
        }
        acceptOwnership: {
          method: "acceptOwnership"
          arguments: [  ]
        }
        acm: {
          method: "acm"
          arguments: [  ]
        }
        baseAsset: {
          method: "baseAsset"
          arguments: [  ]
        }
        baseAssetDecimals: {
          method: "baseAssetDecimals"
          arguments: [  ]
        }
        cdo: {
          method: "cdo"
          arguments: [  ]
        }
        configure: {
          method: "configure"
          arguments: [  ]
        }
        convertToAssets: {
          method: "convertToAssets"
          arguments: [ token: TAddress, tokenAmount: bigint, rounding: number ]
        }
        convertToTokens: {
          method: "convertToTokens"
          arguments: [ token: TAddress, baseAssets: bigint, rounding: number ]
        }
        deposit: {
          method: "deposit"
          arguments: [ tranche: TAddress, token: TAddress, tokenAmount: bigint, baseAssets: bigint, owner: TAddress, input5: TEth.Hex ] | [ tranche: TAddress, token: TAddress, tokenAmount: bigint, baseAssets: bigint, owner: TAddress ]
        }
        depositFeeBps: {
          method: "depositFeeBps"
          arguments: [ input0: TAddress, input1: TAddress, input2: bigint ]
        }
        ensureRedeemable: {
          method: "ensureRedeemable"
          arguments: [ caller: TAddress, input1: TAddress, baseAssets: bigint ]
        }
        erc20Cooldown: {
          method: "erc20Cooldown"
          arguments: [  ]
        }
        finalizeDeposits: {
          method: "finalizeDeposits"
          arguments: [  ]
        }
        getCDOAddress: {
          method: "getCDOAddress"
          arguments: [  ]
        }
        getRate: {
          method: "getRate"
          arguments: [  ]
        }
        getSupportedTokens: {
          method: "getSupportedTokens"
          arguments: [  ]
        }
        initialize: {
          method: "initialize"
          arguments: [ owner_: TAddress, acm_: TAddress, cdo_: TAddress, erc20Cooldown_: TAddress, unstakeCooldown_: TAddress ]
        }
        isTokenEnabledForDeposit: {
          method: "isTokenEnabledForDeposit"
          arguments: [ tranche: TAddress, token: TAddress ]
        }
        isTokenEnabledForWithdrawal: {
          method: "isTokenEnabledForWithdrawal"
          arguments: [ tranche: TAddress, token: TAddress ]
        }
        lastObservedEpochId: {
          method: "lastObservedEpochId"
          arguments: [  ]
        }
        latestSettledEpochId: {
          method: "latestSettledEpochId"
          arguments: [  ]
        }
        maxDeposit: {
          method: "maxDeposit"
          arguments: [ tranche: TAddress, tokenIn: TAddress, input2: bigint ]
        }
        maxWithdraw: {
          method: "maxWithdraw"
          arguments: [ tranche: TAddress, tokenOut: TAddress, input2: bigint ]
        }
        onAccountingUpdated: {
          method: "onAccountingUpdated"
          arguments: [  ]
        }
        owner: {
          method: "owner"
          arguments: [  ]
        }
        pendingAssets: {
          method: "pendingAssets"
          arguments: [  ]
        }
        pendingOwner: {
          method: "pendingOwner"
          arguments: [  ]
        }
        reduceReserve: {
          method: "reduceReserve"
          arguments: [ token: TAddress, tokenAmount: bigint, receiver: TAddress ]
        }
        renounceOwnership: {
          method: "renounceOwnership"
          arguments: [  ]
        }
        returnSurplus: {
          method: "returnSurplus"
          arguments: [  ]
        }
        setAccessControlManager: {
          method: "setAccessControlManager"
          arguments: [ accessControlManager_: TAddress ]
        }
        setCooldowns: {
          method: "setCooldowns"
          arguments: [ sharesCooldownJrt_: bigint, sharesCooldownSrt_: bigint ]
        }
        setTokenConfig: {
          method: "setTokenConfig"
          arguments: [ token: TAddress, config: { jrtDepositsPaused: boolean, jrtWithdrawalsPaused: boolean, srtDepositsPaused: boolean, srtWithdrawalsPaused: boolean } ]
        }
        setTwoStepConfigManager: {
          method: "setTwoStepConfigManager"
          arguments: [ twoStepConfigManager_: TAddress ]
        }
        setValuationKeeper: {
          method: "setValuationKeeper"
          arguments: [ valuationKeeper_: TAddress ]
        }
        shareToken: {
          method: "shareToken"
          arguments: [  ]
        }
        shareTokenDecimals: {
          method: "shareTokenDecimals"
          arguments: [  ]
        }
        sharesCooldownJrt: {
          method: "sharesCooldownJrt"
          arguments: [  ]
        }
        sharesCooldownSrt: {
          method: "sharesCooldownSrt"
          arguments: [  ]
        }
        supportsToken: {
          method: "supportsToken"
          arguments: [ token: TAddress ]
        }
        tokenConfigs: {
          method: "tokenConfigs"
          arguments: [ token: TAddress ]
        }
        totalAssets: {
          method: "totalAssets"
          arguments: [  ] | [ nav: bigint, input1: bigint ]
        }
        transferOwnership: {
          method: "transferOwnership"
          arguments: [ newOwner: TAddress ]
        }
        twoStepConfigManager: {
          method: "twoStepConfigManager"
          arguments: [  ]
        }
        unstakeCooldown: {
          method: "unstakeCooldown"
          arguments: [  ]
        }
        valuationKeeper: {
          method: "valuationKeeper"
          arguments: [  ]
        }
        withdraw: {
          method: "withdraw"
          arguments: [ tranche: TAddress, token: TAddress, tokenAmount: bigint, baseAssets: bigint, _sender: TAddress, receiver: TAddress, shouldSkipCooldown: boolean ] | [ tranche: TAddress, token: TAddress, tokenAmount: bigint, baseAssets: bigint, _sender: TAddress, receiver: TAddress ] | [ tranche: TAddress, token: TAddress, tokenAmount: bigint, baseAssets: bigint, _sender: TAddress, receiver: TAddress, shouldSkipCooldown: boolean, input7: TEth.Hex ]
        }
    }
}



class K3StrategyV2StorageReader extends ContractStorageReaderBase {
    constructor(
        public address: TAddress,
        public client: Web3Client,
        public explorer: IBlockchainExplorer,
    ) {
        super(address, client, explorer);

        this.$createHandler(this.$slots);
    }

    async acm(): Promise<TAddress> {
        return this.$storage.get(['acm', ]);
    }

    async twoStepConfigManager(): Promise<TAddress> {
        return this.$storage.get(['twoStepConfigManager', ]);
    }

    async valuationKeeper(): Promise<TAddress> {
        return this.$storage.get(['valuationKeeper', ]);
    }

    async __gap$$(): Promise<bigint[47]> {
        return this.$storage.get(['__gap$$', ]);
    }

    async cdo(): Promise<TAddress> {
        return this.$storage.get(['cdo', ]);
    }

    async migrationBitmap(): Promise<bigint> {
        return this.$storage.get(['migrationBitmap', ]);
    }

    async __gap$(): Promise<bigint[48]> {
        return this.$storage.get(['__gap$', ]);
    }

    async erc20Cooldown(): Promise<TAddress> {
        return this.$storage.get(['erc20Cooldown', ]);
    }

    async unstakeCooldown(): Promise<TAddress> {
        return this.$storage.get(['unstakeCooldown', ]);
    }

    async sharesCooldownJrt(): Promise<bigint> {
        return this.$storage.get(['sharesCooldownJrt', ]);
    }

    async sharesCooldownSrt(): Promise<bigint> {
        return this.$storage.get(['sharesCooldownSrt', ]);
    }

    async tokenConfigs(key: TAddress): Promise<{ jrtDepositsPaused: boolean, jrtWithdrawalsPaused: boolean, srtDepositsPaused: boolean, srtWithdrawalsPaused: boolean }> {
        return this.$storage.get(['tokenConfigs', key]);
    }

    async __gap(): Promise<bigint[45]> {
        return this.$storage.get(['__gap', ]);
    }

    async pendingAssets(): Promise<bigint> {
        return this.$storage.get(['pendingAssets', ]);
    }

    async lastObservedEpochId(): Promise<bigint> {
        return this.$storage.get(['lastObservedEpochId', ]);
    }

    $slots = [
    {
        "slot": "0",
        "position": 0,
        "name": "acm",
        "size": 160,
        "type": "address"
    },
    {
        "slot": "1",
        "position": 0,
        "name": "twoStepConfigManager",
        "size": 160,
        "type": "address"
    },
    {
        "slot": "2",
        "position": 0,
        "name": "valuationKeeper",
        "size": 160,
        "type": "address"
    },
    {
        "slot": "3",
        "position": 0,
        "name": "__gap$$",
        "size": 12032,
        "type": "uint256[47]"
    },
    {
        "slot": "50",
        "position": 0,
        "name": "cdo",
        "size": 160,
        "type": "address"
    },
    {
        "slot": "51",
        "position": 0,
        "name": "migrationBitmap",
        "size": 256,
        "type": "uint256"
    },
    {
        "slot": "52",
        "position": 0,
        "name": "__gap$",
        "size": 12288,
        "type": "uint256[48]"
    },
    {
        "slot": "100",
        "position": 0,
        "name": "erc20Cooldown",
        "size": 160,
        "type": "address"
    },
    {
        "slot": "101",
        "position": 0,
        "name": "unstakeCooldown",
        "size": 160,
        "type": "address"
    },
    {
        "slot": "102",
        "position": 0,
        "name": "sharesCooldownJrt",
        "size": 256,
        "type": "uint256"
    },
    {
        "slot": "103",
        "position": 0,
        "name": "sharesCooldownSrt",
        "size": 256,
        "type": "uint256"
    },
    {
        "slot": "104",
        "position": 0,
        "name": "tokenConfigs",
        "size": null,
        "type": "mapping(address => (bool jrtDepositsPaused, bool jrtWithdrawalsPaused, bool srtDepositsPaused, bool srtWithdrawalsPaused))"
    },
    {
        "slot": "105",
        "position": 0,
        "name": "__gap",
        "size": 11520,
        "type": "uint256[45]"
    },
    {
        "slot": "150",
        "position": 0,
        "name": "pendingAssets",
        "size": 256,
        "type": "uint256"
    },
    {
        "slot": "151",
        "position": 0,
        "name": "lastObservedEpochId",
        "size": 256,
        "type": "uint256"
    }
]

}


interface IK3StrategyV2TxCaller {
    acceptOwnership (sender: TSender, ): Promise<{ error?: Error & { data?: { type: string, params } }, result? }>
    configure (sender: TSender, ): Promise<{ error?: Error & { data?: { type: string, params } }, result? }>
    deposit (sender: TSender, tranche: TAddress, token: TAddress, tokenAmount: bigint, baseAssets: bigint, owner: TAddress, input5: TEth.Hex): Promise<{ error?: Error & { data?: { type: string, params } }, result? }>
    deposit (sender: TSender, tranche: TAddress, token: TAddress, tokenAmount: bigint, baseAssets: bigint, owner: TAddress): Promise<{ error?: Error & { data?: { type: string, params } }, result? }>
    finalizeDeposits (sender: TSender, ): Promise<{ error?: Error & { data?: { type: string, params } }, result? }>
    initialize (sender: TSender, owner_: TAddress, acm_: TAddress, cdo_: TAddress, erc20Cooldown_: TAddress, unstakeCooldown_: TAddress): Promise<{ error?: Error & { data?: { type: string, params } }, result? }>
    onAccountingUpdated (sender: TSender, ): Promise<{ error?: Error & { data?: { type: string, params } }, result? }>
    reduceReserve (sender: TSender, token: TAddress, tokenAmount: bigint, receiver: TAddress): Promise<{ error?: Error & { data?: { type: string, params } }, result? }>
    renounceOwnership (sender: TSender, ): Promise<{ error?: Error & { data?: { type: string, params } }, result? }>
    returnSurplus (sender: TSender, ): Promise<{ error?: Error & { data?: { type: string, params } }, result? }>
    setAccessControlManager (sender: TSender, accessControlManager_: TAddress): Promise<{ error?: Error & { data?: { type: string, params } }, result? }>
    setCooldowns (sender: TSender, sharesCooldownJrt_: bigint, sharesCooldownSrt_: bigint): Promise<{ error?: Error & { data?: { type: string, params } }, result? }>
    setTokenConfig (sender: TSender, token: TAddress, config: { jrtDepositsPaused: boolean, jrtWithdrawalsPaused: boolean, srtDepositsPaused: boolean, srtWithdrawalsPaused: boolean }): Promise<{ error?: Error & { data?: { type: string, params } }, result? }>
    setTwoStepConfigManager (sender: TSender, twoStepConfigManager_: TAddress): Promise<{ error?: Error & { data?: { type: string, params } }, result? }>
    setValuationKeeper (sender: TSender, valuationKeeper_: TAddress): Promise<{ error?: Error & { data?: { type: string, params } }, result? }>
    transferOwnership (sender: TSender, newOwner: TAddress): Promise<{ error?: Error & { data?: { type: string, params } }, result? }>
    withdraw (sender: TSender, tranche: TAddress, token: TAddress, tokenAmount: bigint, baseAssets: bigint, _sender: TAddress, receiver: TAddress, shouldSkipCooldown: boolean): Promise<{ error?: Error & { data?: { type: string, params } }, result? }>
    withdraw (sender: TSender, tranche: TAddress, token: TAddress, tokenAmount: bigint, baseAssets: bigint, _sender: TAddress, receiver: TAddress): Promise<{ error?: Error & { data?: { type: string, params } }, result? }>
    withdraw (sender: TSender, tranche: TAddress, token: TAddress, tokenAmount: bigint, baseAssets: bigint, _sender: TAddress, receiver: TAddress, shouldSkipCooldown: boolean, input7: TEth.Hex): Promise<{ error?: Error & { data?: { type: string, params } }, result? }>
}


interface IK3StrategyV2TxData {
    acceptOwnership (sender: TSender, ): Promise<TEth.TxLike>
    configure (sender: TSender, ): Promise<TEth.TxLike>
    deposit (sender: TSender, tranche: TAddress, token: TAddress, tokenAmount: bigint, baseAssets: bigint, owner: TAddress, input5: TEth.Hex): Promise<TEth.TxLike>
    deposit (sender: TSender, tranche: TAddress, token: TAddress, tokenAmount: bigint, baseAssets: bigint, owner: TAddress): Promise<TEth.TxLike>
    finalizeDeposits (sender: TSender, ): Promise<TEth.TxLike>
    initialize (sender: TSender, owner_: TAddress, acm_: TAddress, cdo_: TAddress, erc20Cooldown_: TAddress, unstakeCooldown_: TAddress): Promise<TEth.TxLike>
    onAccountingUpdated (sender: TSender, ): Promise<TEth.TxLike>
    reduceReserve (sender: TSender, token: TAddress, tokenAmount: bigint, receiver: TAddress): Promise<TEth.TxLike>
    renounceOwnership (sender: TSender, ): Promise<TEth.TxLike>
    returnSurplus (sender: TSender, ): Promise<TEth.TxLike>
    setAccessControlManager (sender: TSender, accessControlManager_: TAddress): Promise<TEth.TxLike>
    setCooldowns (sender: TSender, sharesCooldownJrt_: bigint, sharesCooldownSrt_: bigint): Promise<TEth.TxLike>
    setTokenConfig (sender: TSender, token: TAddress, config: { jrtDepositsPaused: boolean, jrtWithdrawalsPaused: boolean, srtDepositsPaused: boolean, srtWithdrawalsPaused: boolean }): Promise<TEth.TxLike>
    setTwoStepConfigManager (sender: TSender, twoStepConfigManager_: TAddress): Promise<TEth.TxLike>
    setValuationKeeper (sender: TSender, valuationKeeper_: TAddress): Promise<TEth.TxLike>
    transferOwnership (sender: TSender, newOwner: TAddress): Promise<TEth.TxLike>
    withdraw (sender: TSender, tranche: TAddress, token: TAddress, tokenAmount: bigint, baseAssets: bigint, _sender: TAddress, receiver: TAddress, shouldSkipCooldown: boolean): Promise<TEth.TxLike>
    withdraw (sender: TSender, tranche: TAddress, token: TAddress, tokenAmount: bigint, baseAssets: bigint, _sender: TAddress, receiver: TAddress): Promise<TEth.TxLike>
    withdraw (sender: TSender, tranche: TAddress, token: TAddress, tokenAmount: bigint, baseAssets: bigint, _sender: TAddress, receiver: TAddress, shouldSkipCooldown: boolean, input7: TEth.Hex): Promise<TEth.TxLike>
}


type TEvents = TK3StrategyV2Types['Events'];
type TEventParams<TEventName extends keyof TEvents> = Partial<TEvents[TEventName]['outputParams']>;
type TEventArguments<TEventName extends keyof TEvents> = Partial<TEvents[TEventName]['outputArgs']>;
