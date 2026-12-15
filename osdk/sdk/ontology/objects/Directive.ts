import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PolicyProposal } from './PolicyProposal.js';
import type { ControlPoint } from './ControlPoint.js';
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

export namespace Directive {
  export type PropertyKeys =
    | 'adoptedAt'
    | 'conflictCount'
    | 'controlPointId'
    | 'createdAt'
    | 'directiveId'
    | 'directiveText'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'proposalId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly controlPoint: $SingleLinkAccessor<ControlPoint>;
    readonly sourceProposal: $SingleLinkAccessor<PolicyProposal>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AdoptedAt'
     */
    readonly adoptedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConflictCount'
     */
    readonly conflictCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ControlPointId'
     */
    readonly controlPointId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DirectiveId'
     */
    readonly directiveId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'DirectiveText'
     */
    readonly directiveText: $PropType['string'] | undefined;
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
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProposalId'
     */
    readonly proposalId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<Directive, Directive.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Directive.Props = keyof Directive.Props,
  > = $Osdk.Instance<Directive, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Directive.Props = keyof Directive.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface Directive extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'Directive';
  primaryKeyApiName: 'directiveId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: Directive.ObjectSet;
    props: Directive.Props;
    linksType: Directive.Links;
    strictProps: Directive.StrictProps;
    requiredProps: 'directiveId';
    apiName: 'Directive';
    description: 'An adopted policy directive that has passed governance review and is now in force.';
    displayName: 'Adopted Directive';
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
      controlPoint: $ObjectMetadata.Link<ControlPoint, false>;
      sourceProposal: $ObjectMetadata.Link<PolicyProposal, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'directiveId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AdoptedAt'
       */
      adoptedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConflictCount'
       */
      conflictCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ControlPointId'
       */
      controlPointId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DirectiveId'
       */
      directiveId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DirectiveText'
       */
      directiveText: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProposalId'
       */
      proposalId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.Directive';
    status: 'ACTIVE';
    titleProperty: 'directiveId';
    type: 'object';
    visibility: undefined;
  };
}

export const Directive = {
  type: 'object',
  apiName: 'Directive',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'directiveId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.Directive',
  },
} satisfies Directive & { internalDoNotUseMetadata: { rid: string } } as Directive;
