import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace adoptDirective {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    adoptedAt: {
      displayName: 'AdoptedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    conflictCount: {
      displayName: 'ConflictCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    controlPointId: {
      displayName: 'ControlPointId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    directiveId: {
      displayName: 'DirectiveId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    directiveText: {
      displayName: 'DirectiveText';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    proposalId: {
      displayName: 'ProposalId';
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
  };

  /**
   * Formally adopt a directive after it passes all control-point checks and governor approval.
   */
  export interface Params {
    readonly adoptedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly conflictCount: ActionParam.PrimitiveType<'integer'>;

    readonly controlPointId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly directiveId: ActionParam.PrimitiveType<'string'>;

    readonly directiveText: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly proposalId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Formally adopt a directive after it passes all control-point checks and governor approval.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: adoptDirective.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<adoptDirective.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Formally adopt a directive after it passes all control-point checks and governor approval.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} adoptedAt
 * @param {ActionParam.PrimitiveType<"integer">} conflictCount
 * @param {ActionParam.PrimitiveType<"string">} [controlPointId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} directiveId
 * @param {ActionParam.PrimitiveType<"string">} directiveText
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} [proposalId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface adoptDirective extends ActionDefinition<adoptDirective.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'adoptDirective';
    description: 'Formally adopt a directive after it passes all control-point checks and governor approval.';
    displayName: 'Adopt Directive';
    modifiedEntities: {
      Directive: {
        created: true;
        modified: false;
      };
    };
    parameters: adoptDirective.ParamsDefinition;
    rid: 'ri.action.adopt-directive';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'adopt-directive';

    signatures: adoptDirective.Signatures;
  };
  apiName: 'adoptDirective';
  type: 'action';
  unsanitizedApiName: 'adopt-directive';
  osdkMetadata: typeof $osdkMetadata;
}

export const adoptDirective: adoptDirective = {
  apiName: 'adoptDirective',
  type: 'action',
  unsanitizedApiName: 'adopt-directive',
  osdkMetadata: $osdkMetadata,
};
