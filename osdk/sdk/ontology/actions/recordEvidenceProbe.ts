import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordEvidenceProbe {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    confidenceScore: {
      displayName: 'ConfidenceScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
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
    evidenceId: {
      displayName: 'EvidenceId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    measuredAt: {
      displayName: 'MeasuredAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    sourceProbe: {
      displayName: 'SourceProbe';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    supportsProposal: {
      displayName: 'SupportsProposal';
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
  };

  /**
   * Log a physical-AI measurement probe result as evidence supporting or challenging a proposal.
   */
  export interface Params {
    readonly confidenceScore: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly evidenceId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly measuredAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly sourceProbe: ActionParam.PrimitiveType<'string'>;

    readonly supportsProposal?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log a physical-AI measurement probe result as evidence supporting or challenging a proposal.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordEvidenceProbe.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordEvidenceProbe.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log a physical-AI measurement probe result as evidence supporting or challenging a proposal.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} confidenceScore
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} evidenceId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} measuredAt
 * @param {ActionParam.PrimitiveType<"string">} sourceProbe
 * @param {ActionParam.PrimitiveType<"boolean">} [supportsProposal]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordEvidenceProbe extends ActionDefinition<recordEvidenceProbe.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordEvidenceProbe';
    description: 'Log a physical-AI measurement probe result as evidence supporting or challenging a proposal.';
    displayName: 'Record Evidence Probe';
    modifiedEntities: {
      EvidenceRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordEvidenceProbe.ParamsDefinition;
    rid: 'ri.action.record-evidence-probe';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-evidence-probe';

    signatures: recordEvidenceProbe.Signatures;
  };
  apiName: 'recordEvidenceProbe';
  type: 'action';
  unsanitizedApiName: 'record-evidence-probe';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordEvidenceProbe: recordEvidenceProbe = {
  apiName: 'recordEvidenceProbe',
  type: 'action',
  unsanitizedApiName: 'record-evidence-probe',
  osdkMetadata: $osdkMetadata,
};
