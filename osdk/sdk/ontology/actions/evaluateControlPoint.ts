import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateControlPoint {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    checkpointName: {
      displayName: 'CheckpointName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    controlPointId: {
      displayName: 'ControlPointId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isBlocking: {
      displayName: 'IsBlocking';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastEvaluatedAt: {
      displayName: 'LastEvaluatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sequenceOrder: {
      displayName: 'SequenceOrder';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Run deterministic invariant checks at a governance checkpoint and record the evaluation result.
   */
  export interface Params {
    readonly checkpointName: ActionParam.PrimitiveType<'string'>;

    readonly controlPointId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isBlocking: ActionParam.PrimitiveType<'boolean'>;

    readonly lastEvaluatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sequenceOrder: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run deterministic invariant checks at a governance checkpoint and record the evaluation result.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateControlPoint.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateControlPoint.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run deterministic invariant checks at a governance checkpoint and record the evaluation result.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} checkpointName
 * @param {ActionParam.PrimitiveType<"string">} controlPointId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isBlocking
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastEvaluatedAt]
 * @param {ActionParam.PrimitiveType<"integer">} sequenceOrder
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateControlPoint extends ActionDefinition<evaluateControlPoint.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateControlPoint';
    description: 'Run deterministic invariant checks at a governance checkpoint and record the evaluation result.';
    displayName: 'Evaluate Control Point';
    modifiedEntities: {
      ControlPoint: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateControlPoint.ParamsDefinition;
    rid: 'ri.action.evaluate-control-point';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-control-point';

    signatures: evaluateControlPoint.Signatures;
  };
  apiName: 'evaluateControlPoint';
  type: 'action';
  unsanitizedApiName: 'evaluate-control-point';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateControlPoint: evaluateControlPoint = {
  apiName: 'evaluateControlPoint',
  type: 'action',
  unsanitizedApiName: 'evaluate-control-point',
  osdkMetadata: $osdkMetadata,
};
