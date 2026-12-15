import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace syncRegulatorySource {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    isicAlignment: {
      displayName: 'IsicAlignment';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    jurisdictionCode: {
      displayName: 'JurisdictionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastSyncedAt: {
      displayName: 'LastSyncedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sourceId: {
      displayName: 'SourceId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceName: {
      displayName: 'SourceName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Triggers a synchronization of an external regulatory source into the AHLA compliance fact federation, updating lastSyncedAt.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly isicAlignment: ActionParam.PrimitiveType<'string'>;

    readonly jurisdictionCode: ActionParam.PrimitiveType<'string'>;

    readonly lastSyncedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sourceId: ActionParam.PrimitiveType<'string'>;

    readonly sourceName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers a synchronization of an external regulatory source into the AHLA compliance fact federation, updating lastSyncedAt.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: syncRegulatorySource.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<syncRegulatorySource.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers a synchronization of an external regulatory source into the AHLA compliance fact federation, updating lastSyncedAt.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} isicAlignment
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastSyncedAt]
 * @param {ActionParam.PrimitiveType<"string">} sourceId
 * @param {ActionParam.PrimitiveType<"string">} sourceName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface syncRegulatorySource extends ActionDefinition<syncRegulatorySource.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'syncRegulatorySource';
    description: 'Triggers a synchronization of an external regulatory source into the AHLA compliance fact federation, updating lastSyncedAt.';
    displayName: 'Sync Regulatory Source';
    modifiedEntities: {
      RegulatorySource: {
        created: true;
        modified: false;
      };
    };
    parameters: syncRegulatorySource.ParamsDefinition;
    rid: 'ri.action.sync-regulatory-source';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'sync-regulatory-source';

    signatures: syncRegulatorySource.Signatures;
  };
  apiName: 'syncRegulatorySource';
  type: 'action';
  unsanitizedApiName: 'sync-regulatory-source';
  osdkMetadata: typeof $osdkMetadata;
}

export const syncRegulatorySource: syncRegulatorySource = {
  apiName: 'syncRegulatorySource',
  type: 'action',
  unsanitizedApiName: 'sync-regulatory-source',
  osdkMetadata: $osdkMetadata,
};
