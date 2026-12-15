import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { Directive } from './Directive.js';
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

export namespace ControlPoint {
  export type PropertyKeys =
    | 'checkpointName'
    | 'controlPointId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isBlocking'
    | 'lastEvaluatedAt'
    | 'sequenceOrder'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly guardedDirectives: Directive.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CheckpointName'
     */
    readonly checkpointName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ControlPointId'
     */
    readonly controlPointId: $PropType['string'];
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsBlocking'
     */
    readonly isBlocking: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastEvaluatedAt'
     */
    readonly lastEvaluatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SequenceOrder'
     */
    readonly sequenceOrder: $PropType['integer'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ControlPoint, ControlPoint.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ControlPoint.Props = keyof ControlPoint.Props,
  > = $Osdk.Instance<ControlPoint, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ControlPoint.Props = keyof ControlPoint.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ControlPoint extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ControlPoint';
  primaryKeyApiName: 'controlPointId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ControlPoint.ObjectSet;
    props: ControlPoint.Props;
    linksType: ControlPoint.Links;
    strictProps: ControlPoint.StrictProps;
    requiredProps: 'controlPointId';
    apiName: 'ControlPoint';
    description: 'A governance checkpoint in the policy pipeline where conflict detection and invariant checks are enforced.';
    displayName: 'Control Point';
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
      guardedDirectives: $ObjectMetadata.Link<Directive, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'controlPointId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CheckpointName'
       */
      checkpointName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ControlPointId'
       */
      controlPointId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsBlocking'
       */
      isBlocking: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastEvaluatedAt'
       */
      lastEvaluatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SequenceOrder'
       */
      sequenceOrder: $PropertyDef<'integer', 'nullable', 'single'>;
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
    };
    rid: 'ri.ControlPoint';
    status: 'ACTIVE';
    titleProperty: 'controlPointId';
    type: 'object';
    visibility: undefined;
  };
}

export const ControlPoint = {
  type: 'object',
  apiName: 'ControlPoint',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'controlPointId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ControlPoint',
  },
} satisfies ControlPoint & { internalDoNotUseMetadata: { rid: string } } as ControlPoint;
