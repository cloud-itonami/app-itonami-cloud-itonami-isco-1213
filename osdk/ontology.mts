import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-1213 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMandateSet = defineObject({
  apiName: "MandateSet",
  displayName: "Registered Mandate Set",
  pluralDisplayName: "Registered Mandate Sets",
  description: "The organization's registered mandate scope — a deterministic set of jurisdictional boundaries that constrain all policy proposals.",
  primaryKeyPropertyApiName: "mandateSetId",
  titlePropertyApiName: "mandateSetId",
  implementsInterfaces: interfaceMapping,
  properties: {
    mandateSetId: str(),
    organizationName: str(),
    jurisdictionCount: int(),
    registeredAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPolicyProposal = defineObject({
  apiName: "PolicyProposal",
  displayName: "Policy Proposal",
  pluralDisplayName: "Policy Proposals",
  description: "A proposal for a new or revised policy, subject to mandate scope containment and governor review.",
  primaryKeyPropertyApiName: "proposalId",
  titlePropertyApiName: "proposalId",
  implementsInterfaces: interfaceMapping,
  properties: {
    proposalId: str(),
    title: str(),
    scopeDescription: str(),
    submittedAt: ts(),
    urgencyScore: dbl(),
    isApproved: bool(),
    mandateSetId: str(),
    evidenceId: str(),
    decisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDirective = defineObject({
  apiName: "Directive",
  displayName: "Adopted Directive",
  pluralDisplayName: "Adopted Directives",
  description: "An adopted policy directive that has passed governance review and is now in force.",
  primaryKeyPropertyApiName: "directiveId",
  titlePropertyApiName: "directiveId",
  implementsInterfaces: interfaceMapping,
  properties: {
    directiveId: str(),
    directiveText: str(),
    adoptedAt: ts(),
    conflictCount: int(),
    isActive: bool(),
    proposalId: str(),
    controlPointId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEvidenceRecord = defineObject({
  apiName: "EvidenceRecord",
  displayName: "Evidence Record",
  pluralDisplayName: "Evidence Records",
  description: "An evidence artifact supporting or challenging a policy proposal, collected via physical-AI measurement probes.",
  primaryKeyPropertyApiName: "evidenceId",
  titlePropertyApiName: "evidenceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    evidenceId: str(),
    sourceProbe: str(),
    measuredAt: ts(),
    confidenceScore: dbl(),
    supportsProposal: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceDecision = defineObject({
  apiName: "GovernanceDecision",
  displayName: "Governance Decision",
  pluralDisplayName: "Governance Decisions",
  description: "The final decision record from the governor node in the langgraph StateGraph (approve, hold, or reject).",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    outcome: str(),
    rationale: str(),
    decidedAt: ts(),
    requiresHumanApproval: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objControlPoint = defineObject({
  apiName: "ControlPoint",
  displayName: "Control Point",
  pluralDisplayName: "Control Points",
  description: "A governance checkpoint in the policy pipeline where conflict detection and invariant checks are enforced.",
  primaryKeyPropertyApiName: "controlPointId",
  titlePropertyApiName: "controlPointId",
  implementsInterfaces: interfaceMapping,
  properties: {
    controlPointId: str(),
    checkpointName: str(),
    sequenceOrder: int(),
    isBlocking: bool(),
    lastEvaluatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMandateContainsProposal = defineLink({
  apiName: "mandateContainsProposal",
  one: {
    object: objMandateSet,
    metadata: {
      apiName: "proposals",
      displayName: "proposals",
      pluralDisplayName: "proposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPolicyProposal,
    metadata: {
      apiName: "mandateSet",
      displayName: "mandateSet",
      pluralDisplayName: "mandateSet",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "mandateSetId",
});

export const linkProposalYieldsDirective = defineLink({
  apiName: "proposalYieldsDirective",
  one: {
    object: objPolicyProposal,
    metadata: {
      apiName: "directives",
      displayName: "directives",
      pluralDisplayName: "directives",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDirective,
    metadata: {
      apiName: "sourceProposal",
      displayName: "sourceProposal",
      pluralDisplayName: "sourceProposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "proposalId",
});

export const linkEvidenceSupportsProposal = defineLink({
  apiName: "evidenceSupportsProposal",
  one: {
    object: objEvidenceRecord,
    metadata: {
      apiName: "supportedProposals",
      displayName: "supportedProposals",
      pluralDisplayName: "supportedProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPolicyProposal,
    metadata: {
      apiName: "evidenceRecord",
      displayName: "evidenceRecord",
      pluralDisplayName: "evidenceRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "evidenceId",
});

export const linkDecisionResolvesProposal = defineLink({
  apiName: "decisionResolvesProposal",
  one: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "resolvedProposals",
      displayName: "resolvedProposals",
      pluralDisplayName: "resolvedProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPolicyProposal,
    metadata: {
      apiName: "decisionRecord",
      displayName: "decisionRecord",
      pluralDisplayName: "decisionRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const linkControlPointGuardsDirective = defineLink({
  apiName: "controlPointGuardsDirective",
  one: {
    object: objControlPoint,
    metadata: {
      apiName: "guardedDirectives",
      displayName: "guardedDirectives",
      pluralDisplayName: "guardedDirectives",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDirective,
    metadata: {
      apiName: "controlPoint",
      displayName: "controlPoint",
      pluralDisplayName: "controlPoint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "controlPointId",
});

export const actionSubmitPolicyProposal = defineCreateObjectAction({
  objectType: objPolicyProposal,
  apiName: "submit-policy-proposal",
  displayName: "Submit Policy Proposal",
  description: "Submit a new policy proposal for governance review, validating scope against the registered mandate set.",
  status: "active",
  parameterConfiguration: {
    proposalId: reqStr(),
    title: reqStr(),
    scopeDescription: reqStr(),
    submittedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdoptDirective = defineCreateObjectAction({
  objectType: objDirective,
  apiName: "adopt-directive",
  displayName: "Adopt Directive",
  description: "Formally adopt a directive after it passes all control-point checks and governor approval.",
  status: "active",
  parameterConfiguration: {
    directiveId: reqStr(),
    directiveText: reqStr(),
    adoptedAt: reqTs(),
    conflictCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordEvidenceProbe = defineCreateObjectAction({
  objectType: objEvidenceRecord,
  apiName: "record-evidence-probe",
  displayName: "Record Evidence Probe",
  description: "Log a physical-AI measurement probe result as evidence supporting or challenging a proposal.",
  status: "active",
  parameterConfiguration: {
    evidenceId: reqStr(),
    sourceProbe: reqStr(),
    measuredAt: reqTs(),
    confidenceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenderGovernanceDecision = defineCreateObjectAction({
  objectType: objGovernanceDecision,
  apiName: "render-governance-decision",
  displayName: "Render Governance Decision",
  description: "Produce a final governance decision (approve/hold/reject) from the governor node with full rationale.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    outcome: reqStr(),
    rationale: reqStr(),
    decidedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateControlPoint = defineCreateObjectAction({
  objectType: objControlPoint,
  apiName: "evaluate-control-point",
  displayName: "Evaluate Control Point",
  description: "Run deterministic invariant checks at a governance checkpoint and record the evaluation result.",
  status: "active",
  parameterConfiguration: {
    controlPointId: reqStr(),
    checkpointName: reqStr(),
    sequenceOrder: reqInt(),
    isBlocking: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
