import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { IndustryRule } from './IndustryRule.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ComplianceWaiver {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'expiresAt'
    | 'governanceStatus'
    | 'grantedAt'
    | 'isRevocable'
    | 'updatedAt'
    | 'validationDigest'
    | 'waiverId'
    | 'waiverReason'
    | 'waiverScope';

  export interface Links {
    readonly exemptedRules: IndustryRule.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExpiresAt'
     */
    readonly expiresAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GrantedAt'
     */
    readonly grantedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsRevocable'
     */
    readonly isRevocable: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'WaiverId'
     */
    readonly waiverId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'WaiverReason'
     */
    readonly waiverReason: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'WaiverScope'
     */
    readonly waiverScope: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ComplianceWaiver, ComplianceWaiver.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ComplianceWaiver.Props = keyof ComplianceWaiver.Props,
  > = $Osdk.Instance<ComplianceWaiver, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ComplianceWaiver.Props = keyof ComplianceWaiver.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ComplianceWaiver extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ComplianceWaiver';
  primaryKeyApiName: 'waiverId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ComplianceWaiver.ObjectSet;
    props: ComplianceWaiver.Props;
    linksType: ComplianceWaiver.Links;
    strictProps: ComplianceWaiver.StrictProps;
    requiredProps: 'waiverId';
    apiName: 'ComplianceWaiver';
    description: 'A formal waiver granted by the association governor, exempting a member from a specific industry rule for a defined period.';
    displayName: 'Compliance Waiver';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      exemptedRules: $ObjectMetadata.Link<IndustryRule, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'waiverId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExpiresAt'
       */
      expiresAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GrantedAt'
       */
      grantedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsRevocable'
       */
      isRevocable: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WaiverId'
       */
      waiverId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WaiverReason'
       */
      waiverReason: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WaiverScope'
       */
      waiverScope: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ComplianceWaiver';
    status: 'ACTIVE';
    titleProperty: 'waiverId';
    type: 'object';
    visibility: undefined;
  };
}

export const ComplianceWaiver = {
  type: 'object',
  apiName: 'ComplianceWaiver',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'waiverId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ComplianceWaiver',
  },
} satisfies ComplianceWaiver & { internalDoNotUseMetadata: { rid: string } } as ComplianceWaiver;
