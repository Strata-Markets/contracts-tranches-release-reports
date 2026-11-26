/**
 *  AUTO-Generated Class: 2026-11-27 00:03
 *  Implementation: https://etherscan.io/address/0xD8267D9cf9E3E860977a1A2C3A3C0832bAe32c98#code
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

export namespace K3CooldownRequestImplErrors {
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
    export type Error = InvalidInitialization | NotInitializing
}

export class K3CooldownRequestImpl extends ContractBase {
    constructor(
        public address: TEth.Address = '0xD8267D9cf9E3E860977a1A2C3A3C0832bAe32c98',
        public client: Web3Client = di.resolve(EvmWeb3Client, { platform: 'eth' }),
        public explorer: IBlockchainExplorer = di.resolve(Evmscan, { platform: 'eth' }),
    ) {
        super(address, client, explorer)

        this.storage = new K3CooldownRequestImplStorageReader(this.address, this.client, this.explorer);
    }

    Types: TK3CooldownRequestImplTypes;

    $meta = {
        "class": "./0xc/eth/K3CooldownRequestImpl/K3CooldownRequestImpl.ts"
    }

    async $constructor (deployer: TSender, vault_: TAddress): Promise<TxWriter> {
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
            let abi = this.$getAbiItemOverload([ 'function request(address) returns uint256', 'function request() returns uint256' ], args);
            return this.$write(abi, sender, ...args);
        }

    // 0x7b53d17b
    async requestedAt (): Promise<bigint> {
        return this.$read(this.$getAbiItem('function', 'requestedAt'));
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
        return super.$call() as IK3CooldownRequestImplTxCaller;
    }
    $signed (): TOverrideReturns<IK3CooldownRequestImplTxCaller, Promise<{ signed: TEth.Hex, error?: Error & { data?: { type: string, params } } }>> {
        return super.$signed() as any;
    }
    $data (): IK3CooldownRequestImplTxData {
        return super.$data() as IK3CooldownRequestImplTxData;
    }
    $gas (): TOverrideReturns<IK3CooldownRequestImplTxCaller, Promise<{ gas?: bigint, price?: bigint, error?: Error & { data?: { type: string, params } } }>> {
        return super.$gas() as any;
    }

    onTransaction <TMethod extends keyof TK3CooldownRequestImplTypes['Methods']> (method: TMethod, options: Parameters<ContractBase['$onTransaction']>[0]): SubjectStream<{
        tx: TEth.Tx
        block: TEth.Block<TEth.Hex>
        calldata: {
            method: TMethod
            arguments: TK3CooldownRequestImplTypes['Methods'][TMethod]['arguments']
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

    abi: TAbiItem[] = [{"inputs":[{"internalType":"contract IK3Vault","name":"vault_","type":"address"}],"stateMutability":"nonpayable","type":"constructor"},{"inputs":[],"name":"InvalidInitialization","type":"error"},{"inputs":[],"name":"NotInitializing","type":"error"},{"anonymous":false,"inputs":[{"indexed":false,"internalType":"uint64","name":"version","type":"uint64"}],"name":"Initialized","type":"event"},{"inputs":[],"name":"finalize","outputs":[{"internalType":"uint256","name":"amount","type":"uint256"}],"stateMutability":"nonpayable","type":"function"},{"inputs":[],"name":"getPendingAmount","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"handler","outputs":[{"internalType":"address","name":"","type":"address"}],"stateMutability":"view","type":"function"},{"inputs":[{"internalType":"address","name":"handler_","type":"address"},{"internalType":"address","name":"user_","type":"address"}],"name":"initialize","outputs":[],"stateMutability":"nonpayable","type":"function"},{"inputs":[],"name":"isClaimable","outputs":[{"internalType":"bool","name":"","type":"bool"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"isCooldownActive","outputs":[{"internalType":"bool","name":"","type":"bool"}],"stateMutability":"pure","type":"function"},{"inputs":[],"name":"latestRequestId","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"pending","outputs":[{"internalType":"bool","name":"","type":"bool"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"pendingShares","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"receiver","outputs":[{"internalType":"address","name":"","type":"address"}],"stateMutability":"view","type":"function"},{"inputs":[{"internalType":"address","name":"receiver_","type":"address"}],"name":"request","outputs":[{"internalType":"uint256","name":"unlockAt","type":"uint256"}],"stateMutability":"nonpayable","type":"function"},{"inputs":[],"name":"request","outputs":[{"internalType":"uint256","name":"unlockAt","type":"uint256"}],"stateMutability":"nonpayable","type":"function"},{"inputs":[],"name":"requestedAt","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"user","outputs":[{"internalType":"address","name":"","type":"address"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"vault","outputs":[{"internalType":"contract IK3Vault","name":"","type":"address"}],"stateMutability":"view","type":"function"}]

    declare storage: K3CooldownRequestImplStorageReader
}

type TSender = TAccount & {
    value?: string | number | bigint
}

type TEventLogOptions<TParams> = {
    fromBlock?: number | Date
    toBlock?: number | Date
    params?: TParams
}

export type TK3CooldownRequestImplTypes = {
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



class K3CooldownRequestImplStorageReader extends ContractStorageReaderBase {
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

    $slots = [
    {
        "slot": 0,
        "position": 0,
        "name": "handler",
        "size": 160,
        "type": "address"
    },
    {
        "slot": 1,
        "position": 0,
        "name": "user",
        "size": 160,
        "type": "address"
    },
    {
        "slot": 2,
        "position": 0,
        "name": "receiver",
        "size": 160,
        "type": "address"
    },
    {
        "slot": 3,
        "position": 0,
        "name": "requestedAt",
        "size": 256,
        "type": "uint256"
    },
    {
        "slot": 4,
        "position": 0,
        "name": "pendingShares",
        "size": 256,
        "type": "uint256"
    },
    {
        "slot": 5,
        "position": 0,
        "name": "pending",
        "size": 8,
        "type": "bool"
    },
    {
        "slot": 6,
        "position": 0,
        "name": "latestRequestId",
        "size": 256,
        "type": "uint256"
    }
]

}


interface IK3CooldownRequestImplTxCaller {
    finalize (sender: TSender, ): Promise<{ error?: Error & { data?: { type: string, params } }, result? }>
    initialize (sender: TSender, handler_: TAddress, user_: TAddress): Promise<{ error?: Error & { data?: { type: string, params } }, result? }>
    request (sender: TSender, receiver_: TAddress): Promise<{ error?: Error & { data?: { type: string, params } }, result? }>
    request (sender: TSender, ): Promise<{ error?: Error & { data?: { type: string, params } }, result? }>
}


interface IK3CooldownRequestImplTxData {
    finalize (sender: TSender, ): Promise<TEth.TxLike>
    initialize (sender: TSender, handler_: TAddress, user_: TAddress): Promise<TEth.TxLike>
    request (sender: TSender, receiver_: TAddress): Promise<TEth.TxLike>
    request (sender: TSender, ): Promise<TEth.TxLike>
}


type TEvents = TK3CooldownRequestImplTypes['Events'];
type TEventParams<TEventName extends keyof TEvents> = Partial<TEvents[TEventName]['outputParams']>;
type TEventArguments<TEventName extends keyof TEvents> = Partial<TEvents[TEventName]['outputArgs']>;
