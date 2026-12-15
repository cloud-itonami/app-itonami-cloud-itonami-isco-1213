export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-1213" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-121-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.communitypolicyplanningisco1213" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco1213" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Policy & Planning Ontology" as const;
export const ONTOLOGY_SUMMARY = "ISCO-08 1213 (Policy and Planning Managers) ontology covering mandate governance, policy proposals, directives, and evidence-based decision workflows." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/community-policy-planning-isco-1213-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MandateSet": "mandateSetId",
  "PolicyProposal": "proposalId",
  "Directive": "directiveId",
  "EvidenceRecord": "evidenceId",
  "GovernanceDecision": "decisionId",
  "ControlPoint": "controlPointId"
} as const;
export const ACTION_BINDINGS = {
  "submit-policy-proposal": {
    "objectType": "PolicyProposal",
    "primaryKey": "proposalId"
  },
  "adopt-directive": {
    "objectType": "Directive",
    "primaryKey": "directiveId"
  },
  "record-evidence-probe": {
    "objectType": "EvidenceRecord",
    "primaryKey": "evidenceId"
  },
  "render-governance-decision": {
    "objectType": "GovernanceDecision",
    "primaryKey": "decisionId"
  },
  "evaluate-control-point": {
    "objectType": "ControlPoint",
    "primaryKey": "controlPointId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
