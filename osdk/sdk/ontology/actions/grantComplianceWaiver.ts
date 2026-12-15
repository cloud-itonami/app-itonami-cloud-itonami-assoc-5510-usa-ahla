import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace grantComplianceWaiver {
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
    expiresAt: {
      displayName: 'ExpiresAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    grantedAt: {
      displayName: 'GrantedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isRevocable: {
      displayName: 'IsRevocable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    waiverId: {
      displayName: 'WaiverId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    waiverReason: {
      displayName: 'WaiverReason';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    waiverScope: {
      displayName: 'WaiverScope';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Issues a formal waiver exempting a member from a specific industry rule, with defined expiry and revocability.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expiresAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly grantedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly isRevocable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly waiverId: ActionParam.PrimitiveType<'string'>;

    readonly waiverReason: ActionParam.PrimitiveType<'string'>;

    readonly waiverScope?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Issues a formal waiver exempting a member from a specific industry rule, with defined expiry and revocability.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: grantComplianceWaiver.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<grantComplianceWaiver.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Issues a formal waiver exempting a member from a specific industry rule, with defined expiry and revocability.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} expiresAt
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} grantedAt
 * @param {ActionParam.PrimitiveType<"boolean">} [isRevocable]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} waiverId
 * @param {ActionParam.PrimitiveType<"string">} waiverReason
 * @param {ActionParam.PrimitiveType<"string">} [waiverScope]
 */
export interface grantComplianceWaiver extends ActionDefinition<grantComplianceWaiver.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'grantComplianceWaiver';
    description: 'Issues a formal waiver exempting a member from a specific industry rule, with defined expiry and revocability.';
    displayName: 'Grant Compliance Waiver';
    modifiedEntities: {
      ComplianceWaiver: {
        created: true;
        modified: false;
      };
    };
    parameters: grantComplianceWaiver.ParamsDefinition;
    rid: 'ri.action.grant-compliance-waiver';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'grant-compliance-waiver';

    signatures: grantComplianceWaiver.Signatures;
  };
  apiName: 'grantComplianceWaiver';
  type: 'action';
  unsanitizedApiName: 'grant-compliance-waiver';
  osdkMetadata: typeof $osdkMetadata;
}

export const grantComplianceWaiver: grantComplianceWaiver = {
  apiName: 'grantComplianceWaiver',
  type: 'action',
  unsanitizedApiName: 'grant-compliance-waiver',
  osdkMetadata: $osdkMetadata,
};
