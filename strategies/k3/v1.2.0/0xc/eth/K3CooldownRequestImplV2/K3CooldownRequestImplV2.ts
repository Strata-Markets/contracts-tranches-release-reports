/**
 *  AUTO-Generated Class: 2026-12-26 12:46
 *  Implementation: https://etherscan.io/address/0xC25d0898d55E1A05Be3f105387F21939Cbe358BD#code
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

export namespace K3CooldownRequestImplV2Errors {
    export interface InvalidInitialization {
        type: 'InvalidInitialization'
        params: {
        }
    }
    export interface NotInitializing {
        type: 'NotInitializing'
        params: {
        }
    }
    export interface SafeERC20FailedOperation {
        type: 'SafeERC20FailedOperation'
        params: {
            token: TAddress
        }
    }
    export type Error = InvalidInitialization | NotInitializing | SafeERC20FailedOperation
}

export class K3CooldownRequestImplV2 extends ContractBase {
    constructor(
        public address: TEth.Address = '0xC25d0898d55E1A05Be3f105387F21939Cbe358BD',
        public client: Web3Client = di.resolve(EvmWeb3Client, { platform: 'eth' }),
        public explorer: IBlockchainExplorer = di.resolve(Evmscan, { platform: 'eth' }),
    ) {
        super(address, client, explorer)

        this.storage = new K3CooldownRequestImplV2StorageReader(this.address, this.client, this.explorer);
    }

    Types: TK3CooldownRequestImplV2Types;

    $meta = {
        "class": "./0xc/eth/K3CooldownRequestImplV2/K3CooldownRequestImplV2.ts"
    }

    async $constructor (deployer: TSender, vault_: TAddress, strategy_: TAddress): Promise<TxWriter> {
        throw new Error('Not implemented. Typing purpose. Use the ContractDeployer class to deploy the contract');
    }

    // 0x4bb278f3
    async finalize (sender: TSender, ): Promise<TxWriter> {
        return this.$write(this.$getAbiItem('function', 'finalize'), sender);
    }

    // 0xe81ab3ff
    async getPendingAmount (): Promise<bigint> {
        return this.$read(this.$getAbiItem('function', 'getPendingAmount'));
    }

    // 0xc80916d4
    async handler (): Promise<TAddress> {
        return this.$read(this.$getAbiItem('function', 'handler'));
    }

    // 0x485cc955
    async initialize (sender: TSender, handler_: TAddress, user_: TAddress): Promise<TxWriter> {
        return this.$write(this.$getAbiItem('function', 'initialize'), sender, handler_, user_);
    }

    // 0x74478bb3
    async isClaimable (): Promise<boolean> {
        return this.$read(this.$getAbiItem('function', 'isClaimable'));
    }

    // 0x1c4c7843
    async isCooldownActive (): Promise<boolean> {
        return this.$read(this.$getAbiItem('function', 'isCooldownActive'));
    }

    // 0x1aa46f59
    async latestRequestId (): Promise<bigint> {
        return this.$read(this.$getAbiItem('function', 'latestRequestId'));
    }

    // 0x25e7789c
    async payoutLimit (): Promise<bigint> {
        return this.$read(this.$getAbiItem('function', 'payoutLimit'));
    }

    // 0xe20ccec3
    async pending (): Promise<boolean> {
        return this.$read(this.$getAbiItem('function', 'pending'));
    }

    // 0x10ecd1ac
    async pendingShares (): Promise<bigint> {
        return this.$read(this.$getAbiItem('function', 'pendingShares'));
    }

    // 0xf7260d3e
    async receiver (): Promise<TAddress> {
        return this.$read(this.$getAbiItem('function', 'receiver'));
    }

        
    // 0x27c78c42
    async request (sender: TSender, receiver_: TAddress): Promise<TxWriter>
    // 0x338cdca1
    async request (sender: TSender, ): Promise<TxWriter>
        async request (sender: TSender, ...args): Promise<TxWriter> {
            let abi = this.$getAbiItemOverload('request', args);
            return this.$write(abi, sender, ...args);
        }

    // 0x7b53d17b
    async requestedAt (): Promise<bigint> {
        return this.$read(this.$getAbiItem('function', 'requestedAt'));
    }

    // 0xa8c62e76
    async strategy (): Promise<TAddress> {
        return this.$read(this.$getAbiItem('function', 'strategy'));
    }

    // 0x4f8632ba
    async user (): Promise<TAddress> {
        return this.$read(this.$getAbiItem('function', 'user'));
    }

    // 0xfbfa77cf
    async vault (): Promise<TAddress> {
        return this.$read(this.$getAbiItem('function', 'vault'));
    }

    $call () {
        return super.$call() as IK3CooldownRequestImplV2TxCaller;
    }
    $signed (): TOverrideReturns<IK3CooldownRequestImplV2TxCaller, Promise<{ signed: TEth.Hex, error?: Error & { data?: { type: string, params } } }>> {
        return super.$signed() as any;
    }
    $data (): IK3CooldownRequestImplV2TxData {
        return super.$data() as IK3CooldownRequestImplV2TxData;
    }
    $gas (): TOverrideReturns<IK3CooldownRequestImplV2TxCaller, Promise<{ gas?: bigint, price?: bigint, error?: Error & { data?: { type: string, params } } }>> {
        return super.$gas() as any;
    }

    onTransaction <TMethod extends keyof TK3CooldownRequestImplV2Types['Methods']> (method: TMethod, options: Parameters<ContractBase['$onTransaction']>[0]): SubjectStream<{
        tx: TEth.Tx
        block: TEth.Block<TEth.Hex>
        calldata: {
            method: TMethod
            arguments: TK3CooldownRequestImplV2Types['Methods'][TMethod]['arguments']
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

    onInitialized (fn?: (event: TClientEventsStreamData<TEventArguments<'Initialized'>>) => void): ClientEventsStream<TClientEventsStreamData<TEventArguments<'Initialized'>>> {
        return this.$onLog('Initialized', fn);
    }

    extractLogsInitialized (tx: TEth.TxReceipt): ITxLogItem<TEventParams<'Initialized'>>[] {
        let abi = this.$getAbiItem('event', 'Initialized');
        return this.$extractLogs(tx, abi) as any as ITxLogItem<TEventParams<'Initialized'>>[];
    }

    async getPastLogsInitialized (options?: {
        fromBlock?: number | Date
        toBlock?: number | Date
        params?: {  }
    }): Promise<ITxLogItem<TEventParams<'Initialized'>>[]> {
        return await this.$getPastLogsParsed('Initialized', options) as any;
    }

    abi: TAbiItem[] = [{"inputs":[{"internalType":"contract IK3Vault","name":"vault_","type":"address"},{"internalType":"contract IK3Strategy","name":"strategy_","type":"address"}],"stateMutability":"nonpayable","type":"constructor"},{"inputs":[],"name":"InvalidInitialization","type":"error"},{"inputs":[],"name":"NotInitializing","type":"error"},{"inputs":[{"internalType":"address","name":"token","type":"address"}],"name":"SafeERC20FailedOperation","type":"error"},{"anonymous":false,"inputs":[{"indexed":false,"internalType":"uint64","name":"version","type":"uint64"}],"name":"Initialized","type":"event"},{"inputs":[],"name":"finalize","outputs":[{"internalType":"uint256","name":"amount","type":"uint256"}],"stateMutability":"nonpayable","type":"function"},{"inputs":[],"name":"getPendingAmount","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"handler","outputs":[{"internalType":"address","name":"","type":"address"}],"stateMutability":"view","type":"function"},{"inputs":[{"internalType":"address","name":"handler_","type":"address"},{"internalType":"address","name":"user_","type":"address"}],"name":"initialize","outputs":[],"stateMutability":"nonpayable","type":"function"},{"inputs":[],"name":"isClaimable","outputs":[{"internalType":"bool","name":"","type":"bool"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"isCooldownActive","outputs":[{"internalType":"bool","name":"","type":"bool"}],"stateMutability":"pure","type":"function"},{"inputs":[],"name":"latestRequestId","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"payoutLimit","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"pending","outputs":[{"internalType":"bool","name":"","type":"bool"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"pendingShares","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"receiver","outputs":[{"internalType":"address","name":"","type":"address"}],"stateMutability":"view","type":"function"},{"inputs":[{"internalType":"address","name":"receiver_","type":"address"}],"name":"request","outputs":[{"internalType":"uint256","name":"unlockAt","type":"uint256"}],"stateMutability":"nonpayable","type":"function"},{"inputs":[],"name":"request","outputs":[{"internalType":"uint256","name":"unlockAt","type":"uint256"}],"stateMutability":"nonpayable","type":"function"},{"inputs":[],"name":"requestedAt","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"strategy","outputs":[{"internalType":"contract IK3Strategy","name":"","type":"address"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"user","outputs":[{"internalType":"address","name":"","type":"address"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"vault","outputs":[{"internalType":"contract IK3Vault","name":"","type":"address"}],"stateMutability":"view","type":"function"}]

    declare storage: K3CooldownRequestImplV2StorageReader
}

type TSender = TAccount & {
    value?: string | number | bigint
}

type TEventLogOptions<TParams> = {
    fromBlock?: number | Date
    toBlock?: number | Date
    params?: TParams
}

export type TK3CooldownRequestImplV2Types = {
    Events: {
        Initialized: {
            outputParams: { version: number },
            outputArgs:   [ version: number ],
        }
    },
    Methods: {
        finalize: {
          method: "finalize"
          arguments: [  ]
        }
        getPendingAmount: {
          method: "getPendingAmount"
          arguments: [  ]
        }
        handler: {
          method: "handler"
          arguments: [  ]
        }
        initialize: {
          method: "initialize"
          arguments: [ handler_: TAddress, user_: TAddress ]
        }
        isClaimable: {
          method: "isClaimable"
          arguments: [  ]
        }
        isCooldownActive: {
          method: "isCooldownActive"
          arguments: [  ]
        }
        latestRequestId: {
          method: "latestRequestId"
          arguments: [  ]
        }
        payoutLimit: {
          method: "payoutLimit"
          arguments: [  ]
        }
        pending: {
          method: "pending"
          arguments: [  ]
        }
        pendingShares: {
          method: "pendingShares"
          arguments: [  ]
        }
        receiver: {
          method: "receiver"
          arguments: [  ]
        }
        request: {
          method: "request"
          arguments: [ receiver_: TAddress ] | [  ]
        }
        requestedAt: {
          method: "requestedAt"
          arguments: [  ]
        }
        strategy: {
          method: "strategy"
          arguments: [  ]
        }
        user: {
          method: "user"
          arguments: [  ]
        }
        vault: {
          method: "vault"
          arguments: [  ]
        }
    }
}



class K3CooldownRequestImplV2StorageReader extends ContractStorageReaderBase {
    constructor(
        public address: TAddress,
        public client: Web3Client,
        public explorer: IBlockchainExplorer,
    ) {
        super(address, client, explorer);

        this.$createHandler(this.$slots);
    }

    async handler(): Promise<TAddress> {
        return this.$storage.get(['handler', ]);
    }

    async user(): Promise<TAddress> {
        return this.$storage.get(['user', ]);
    }

    async receiver(): Promise<TAddress> {
        return this.$storage.get(['receiver', ]);
    }

    async requestedAt(): Promise<bigint> {
        return this.$storage.get(['requestedAt', ]);
    }

    async pendingShares(): Promise<bigint> {
        return this.$storage.get(['pendingShares', ]);
    }

    async pending(): Promise<boolean> {
        return this.$storage.get(['pending', ]);
    }

    async latestRequestId(): Promise<bigint> {
        return this.$storage.get(['latestRequestId', ]);
    }

    async payoutLimit(): Promise<bigint> {
        return this.$storage.get(['payoutLimit', ]);
    }

    $slots = [
    {
        "slot": "0",
        "position": 0,
        "name": "handler",
        "size": 160,
        "type": "address"
    },
    {
        "slot": "1",
        "position": 0,
        "name": "user",
        "size": 160,
        "type": "address"
    },
    {
        "slot": "2",
        "position": 0,
        "name": "receiver",
        "size": 160,
        "type": "address"
    },
    {
        "slot": "3",
        "position": 0,
        "name": "requestedAt",
        "size": 256,
        "type": "uint256"
    },
    {
        "slot": "4",
        "position": 0,
        "name": "pendingShares",
        "size": 256,
        "type": "uint256"
    },
    {
        "slot": "5",
        "position": 0,
        "name": "pending",
        "size": 8,
        "type": "bool"
    },
    {
        "slot": "6",
        "position": 0,
        "name": "latestRequestId",
        "size": 256,
        "type": "uint256"
    },
    {
        "slot": "7",
        "position": 0,
        "name": "payoutLimit",
        "size": 256,
        "type": "uint256"
    }
]

}


interface IK3CooldownRequestImplV2TxCaller {
    finalize (sender: TSender, ): Promise<{ error?: Error & { data?: { type: string, params } }, result? }>
    initialize (sender: TSender, handler_: TAddress, user_: TAddress): Promise<{ error?: Error & { data?: { type: string, params } }, result? }>
    request (sender: TSender, receiver_: TAddress): Promise<{ error?: Error & { data?: { type: string, params } }, result? }>
    request (sender: TSender, ): Promise<{ error?: Error & { data?: { type: string, params } }, result? }>
}


interface IK3CooldownRequestImplV2TxData {
    finalize (sender: TSender, ): Promise<TEth.TxLike>
    initialize (sender: TSender, handler_: TAddress, user_: TAddress): Promise<TEth.TxLike>
    request (sender: TSender, receiver_: TAddress): Promise<TEth.TxLike>
    request (sender: TSender, ): Promise<TEth.TxLike>
}


type TEvents = TK3CooldownRequestImplV2Types['Events'];
type TEventParams<TEventName extends keyof TEvents> = Partial<TEvents[TEventName]['outputParams']>;
type TEventArguments<TEventName extends keyof TEvents> = Partial<TEvents[TEventName]['outputArgs']>;
