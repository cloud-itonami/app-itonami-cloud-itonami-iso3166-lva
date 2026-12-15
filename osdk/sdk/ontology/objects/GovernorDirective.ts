import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProcurementRegistration } from './ProcurementRegistration.js';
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

export namespace GovernorDirective {
  export type PropertyKeys =
    | 'auditLedgerRef'
    | 'createdAt'
    | 'directiveId'
    | 'directiveType'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'issuedTimestamp'
    | 'requiresApproval'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly governedRegistrations: ProcurementRegistration.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AuditLedgerRef'
     */
    readonly auditLedgerRef: $PropType['string'] | undefined;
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
     *   display name: 'DirectiveType'
     */
    readonly directiveType: $PropType['string'] | undefined;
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
     *   display name: 'IssuedTimestamp'
     */
    readonly issuedTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequiresApproval'
     */
    readonly requiresApproval: $PropType['boolean'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<GovernorDirective, GovernorDirective.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GovernorDirective.Props = keyof GovernorDirective.Props,
  > = $Osdk.Instance<GovernorDirective, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GovernorDirective.Props = keyof GovernorDirective.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface GovernorDirective extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'GovernorDirective';
  primaryKeyApiName: 'directiveId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: GovernorDirective.ObjectSet;
    props: GovernorDirective.Props;
    linksType: GovernorDirective.Links;
    strictProps: GovernorDirective.StrictProps;
    requiredProps: 'directiveId';
    apiName: 'GovernorDirective';
    description: "A directive issued by the Market-Entry Compliance Governor to guide or constrain an operator's compliance workflow.";
    displayName: 'Governor Directive';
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
      governedRegistrations: $ObjectMetadata.Link<ProcurementRegistration, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'directiveId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AuditLedgerRef'
       */
      auditLedgerRef: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'DirectiveType'
       */
      directiveType: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IssuedTimestamp'
       */
      issuedTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequiresApproval'
       */
      requiresApproval: $PropertyDef<'boolean', 'nullable', 'single'>;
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
    rid: 'ri.GovernorDirective';
    status: 'ACTIVE';
    titleProperty: 'directiveId';
    type: 'object';
    visibility: undefined;
  };
}

export const GovernorDirective = {
  type: 'object',
  apiName: 'GovernorDirective',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'directiveId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.GovernorDirective',
  },
} satisfies GovernorDirective & { internalDoNotUseMetadata: { rid: string } } as GovernorDirective;
