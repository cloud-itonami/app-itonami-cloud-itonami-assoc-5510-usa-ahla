export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-5510-usa-ahla" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-55-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.ahlahotellodgingrulecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc5510UsaAh" as const;
export const ONTOLOGY_DISPLAY_NAME = "AHLA Hotel & Lodging Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the American Hotel & Lodging Association industry rule catalog aligned to ISIC 5510 (short-term accommodation activities), governing compliance rules, association membership, and regulato" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/ahla-hotel-lodging-rule-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "IndustryRule": "ruleId",
  "AssociationMember": "memberId",
  "ComplianceFact": "factId",
  "AuditLedgerEntry": "ledgerEntryId",
  "RegulatorySource": "sourceId",
  "ComplianceWaiver": "waiverId"
} as const;
export const ACTION_BINDINGS = {
  "register-industry-rule": {
    "objectType": "IndustryRule",
    "primaryKey": "ruleId"
  },
  "enroll-association-member": {
    "objectType": "AssociationMember",
    "primaryKey": "memberId"
  },
  "record-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  },
  "grant-compliance-waiver": {
    "objectType": "ComplianceWaiver",
    "primaryKey": "waiverId"
  },
  "sync-regulatory-source": {
    "objectType": "RegulatorySource",
    "primaryKey": "sourceId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
