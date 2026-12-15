import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerIndustryRule {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    effectiveDate: {
      displayName: 'EffectiveDate';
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
    isEnforceable: {
      displayName: 'IsEnforceable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    memberId: {
      displayName: 'MemberId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    revisionCount: {
      displayName: 'RevisionCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    ruleBody: {
      displayName: 'RuleBody';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ruleId: {
      displayName: 'RuleId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ruleTitle: {
      displayName: 'RuleTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceId: {
      displayName: 'SourceId';
      multiplicity: false;
      nullable: true;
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
    waiverId: {
      displayName: 'WaiverId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Registers a new industry rule into the AHLA catalog, validating ISIC 5510 alignment and assigning a unique ruleId.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectiveDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEnforceable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly memberId?: ActionParam.PrimitiveType<'string'> | null;

    readonly revisionCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly ruleBody: ActionParam.PrimitiveType<'string'>;

    readonly ruleId: ActionParam.PrimitiveType<'string'>;

    readonly ruleTitle: ActionParam.PrimitiveType<'string'>;

    readonly sourceId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly waiverId?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new industry rule into the AHLA catalog, validating ISIC 5510 alignment and assigning a unique ruleId.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerIndustryRule.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerIndustryRule.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new industry rule into the AHLA catalog, validating ISIC 5510 alignment and assigning a unique ruleId.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} effectiveDate
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isEnforceable]
 * @param {ActionParam.PrimitiveType<"string">} [memberId]
 * @param {ActionParam.PrimitiveType<"integer">} [revisionCount]
 * @param {ActionParam.PrimitiveType<"string">} ruleBody
 * @param {ActionParam.PrimitiveType<"string">} ruleId
 * @param {ActionParam.PrimitiveType<"string">} ruleTitle
 * @param {ActionParam.PrimitiveType<"string">} [sourceId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [waiverId]
 */
export interface registerIndustryRule extends ActionDefinition<registerIndustryRule.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerIndustryRule';
    description: 'Registers a new industry rule into the AHLA catalog, validating ISIC 5510 alignment and assigning a unique ruleId.';
    displayName: 'Register Industry Rule';
    modifiedEntities: {
      IndustryRule: {
        created: true;
        modified: false;
      };
    };
    parameters: registerIndustryRule.ParamsDefinition;
    rid: 'ri.action.register-industry-rule';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-industry-rule';

    signatures: registerIndustryRule.Signatures;
  };
  apiName: 'registerIndustryRule';
  type: 'action';
  unsanitizedApiName: 'register-industry-rule';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerIndustryRule: registerIndustryRule = {
  apiName: 'registerIndustryRule',
  type: 'action',
  unsanitizedApiName: 'register-industry-rule',
  osdkMetadata: $osdkMetadata,
};
