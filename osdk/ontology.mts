import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objIndustryRule = defineObject({
  apiName: "IndustryRule",
  displayName: "Industry Rule",
  pluralDisplayName: "Industry Rules",
  description: "A single compliance or regulatory rule published by the AHLA for the short-term accommodation sector under ISIC 5510.",
  primaryKeyPropertyApiName: "ruleId",
  titlePropertyApiName: "ruleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ruleId: str(),
    ruleTitle: str(),
    ruleBody: str(),
    effectiveDate: ts(),
    revisionCount: int(),
    isEnforceable: bool(),
    memberId: str(),
    sourceId: str(),
    waiverId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAssociationMember = defineObject({
  apiName: "AssociationMember",
  displayName: "Association Member",
  pluralDisplayName: "Association Members",
  description: "An entity (hotel, lodging operator, or trade partner) that holds membership in the AHLA.",
  primaryKeyPropertyApiName: "memberId",
  titlePropertyApiName: "memberId",
  implementsInterfaces: interfaceMapping,
  properties: {
    memberId: str(),
    memberName: str(),
    membershipTier: str(),
    joinedDate: ts(),
    annualDuesUsd: dbl(),
    isActive: bool(),
    factId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceFact = defineObject({
  apiName: "ComplianceFact",
  displayName: "Compliance Fact",
  pluralDisplayName: "Compliance Facts",
  description: "A federated compliance fact derived from association rules, audit ledgers, or external regulatory sources, used to assess member adherence.",
  primaryKeyPropertyApiName: "factId",
  titlePropertyApiName: "factId",
  implementsInterfaces: interfaceMapping,
  properties: {
    factId: str(),
    factSource: str(),
    factContent: str(),
    observedAt: ts(),
    confidenceScore: dbl(),
    isVerified: bool(),
    ledgerEntryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable entry in the association compliance audit ledger, recording rule application or compliance assessment events.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    eventTimestamp: ts(),
    eventDescription: str(),
    actorId: str(),
    outcomeStatus: str(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatorySource = defineObject({
  apiName: "RegulatorySource",
  displayName: "Regulatory Source",
  pluralDisplayName: "Regulatory Sources",
  description: "An external regulatory or standards body whose rules feed into the AHLA compliance fact federation.",
  primaryKeyPropertyApiName: "sourceId",
  titlePropertyApiName: "sourceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sourceId: str(),
    sourceName: str(),
    jurisdictionCode: str(),
    isicAlignment: str(),
    lastSyncedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceWaiver = defineObject({
  apiName: "ComplianceWaiver",
  displayName: "Compliance Waiver",
  pluralDisplayName: "Compliance Waivers",
  description: "A formal waiver granted by the association governor, exempting a member from a specific industry rule for a defined period.",
  primaryKeyPropertyApiName: "waiverId",
  titlePropertyApiName: "waiverId",
  implementsInterfaces: interfaceMapping,
  properties: {
    waiverId: str(),
    waiverReason: str(),
    grantedAt: ts(),
    expiresAt: ts(),
    isRevocable: bool(),
    waiverScope: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMemberSubjectToRule = defineLink({
  apiName: "memberSubjectToRule",
  one: {
    object: objAssociationMember,
    metadata: {
      apiName: "applicableRules",
      displayName: "applicableRules",
      pluralDisplayName: "applicableRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIndustryRule,
    metadata: {
      apiName: "subjectMembers",
      displayName: "subjectMembers",
      pluralDisplayName: "subjectMembers",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "memberId",
});

export const linkRuleFedBySource = defineLink({
  apiName: "ruleFedBySource",
  one: {
    object: objRegulatorySource,
    metadata: {
      apiName: "contributedRules",
      displayName: "contributedRules",
      pluralDisplayName: "contributedRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIndustryRule,
    metadata: {
      apiName: "sourceOfRule",
      displayName: "sourceOfRule",
      pluralDisplayName: "sourceOfRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sourceId",
});

export const linkFactAssessesMember = defineLink({
  apiName: "factAssessesMember",
  one: {
    object: objComplianceFact,
    metadata: {
      apiName: "assessedMembers",
      displayName: "assessedMembers",
      pluralDisplayName: "assessedMembers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAssociationMember,
    metadata: {
      apiName: "assessmentFacts",
      displayName: "assessmentFacts",
      pluralDisplayName: "assessmentFacts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "factId",
});

export const linkLedgerRecordsFact = defineLink({
  apiName: "ledgerRecordsFact",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "recordedFacts",
      displayName: "recordedFacts",
      pluralDisplayName: "recordedFacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceFact,
    metadata: {
      apiName: "ledgerEntry",
      displayName: "ledgerEntry",
      pluralDisplayName: "ledgerEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ledgerEntryId",
});

export const linkWaiverExemptsRule = defineLink({
  apiName: "waiverExemptsRule",
  one: {
    object: objComplianceWaiver,
    metadata: {
      apiName: "exemptedRules",
      displayName: "exemptedRules",
      pluralDisplayName: "exemptedRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIndustryRule,
    metadata: {
      apiName: "waivingWaiver",
      displayName: "waivingWaiver",
      pluralDisplayName: "waivingWaiver",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "waiverId",
});

export const actionRegisterIndustryRule = defineCreateObjectAction({
  objectType: objIndustryRule,
  apiName: "register-industry-rule",
  displayName: "Register Industry Rule",
  description: "Registers a new industry rule into the AHLA catalog, validating ISIC 5510 alignment and assigning a unique ruleId.",
  status: "active",
  parameterConfiguration: {
    ruleId: reqStr(),
    ruleTitle: reqStr(),
    ruleBody: reqStr(),
    effectiveDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnrollAssociationMember = defineCreateObjectAction({
  objectType: objAssociationMember,
  apiName: "enroll-association-member",
  displayName: "Enroll Association Member",
  description: "Enrolls a new lodging entity as an AHLA member, assigning membership tier and recording the joinedDate.",
  status: "active",
  parameterConfiguration: {
    memberId: reqStr(),
    memberName: reqStr(),
    membershipTier: reqStr(),
    joinedDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "record-audit-entry",
  displayName: "Record Audit Ledger Entry",
  description: "Appends an immutable entry to the compliance audit ledger, linking the event to a compliance fact and actor.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    eventTimestamp: reqTs(),
    eventDescription: reqStr(),
    actorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGrantComplianceWaiver = defineCreateObjectAction({
  objectType: objComplianceWaiver,
  apiName: "grant-compliance-waiver",
  displayName: "Grant Compliance Waiver",
  description: "Issues a formal waiver exempting a member from a specific industry rule, with defined expiry and revocability.",
  status: "active",
  parameterConfiguration: {
    waiverId: reqStr(),
    waiverReason: reqStr(),
    grantedAt: reqTs(),
    expiresAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSyncRegulatorySource = defineCreateObjectAction({
  objectType: objRegulatorySource,
  apiName: "sync-regulatory-source",
  displayName: "Sync Regulatory Source",
  description: "Triggers a synchronization of an external regulatory source into the AHLA compliance fact federation, updating lastSyncedAt.",
  status: "active",
  parameterConfiguration: {
    sourceId: reqStr(),
    sourceName: reqStr(),
    jurisdictionCode: reqStr(),
    isicAlignment: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
