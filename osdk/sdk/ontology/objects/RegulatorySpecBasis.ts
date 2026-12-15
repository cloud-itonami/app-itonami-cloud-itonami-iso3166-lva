import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CompliancePhase } from './CompliancePhase.js';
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

export namespace RegulatorySpecBasis {
  export type PropertyKeys =
    | 'createdAt'
    | 'effectiveDate'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isRelevantToForeignEntity'
    | 'issuingAuthority'
    | 'phaseId'
    | 'regulationCode'
    | 'specBasisId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly compliancePhases: $SingleLinkAccessor<CompliancePhase>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EffectiveDate'
     */
    readonly effectiveDate: $PropType['timestamp'] | undefined;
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
     *   display name: 'IsRelevantToForeignEntity'
     */
    readonly isRelevantToForeignEntity: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IssuingAuthority'
     */
    readonly issuingAuthority: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PhaseId'
     */
    readonly phaseId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegulationCode'
     */
    readonly regulationCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SpecBasisId'
     */
    readonly specBasisId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<RegulatorySpecBasis, RegulatorySpecBasis.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RegulatorySpecBasis.Props = keyof RegulatorySpecBasis.Props,
  > = $Osdk.Instance<RegulatorySpecBasis, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RegulatorySpecBasis.Props = keyof RegulatorySpecBasis.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RegulatorySpecBasis extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RegulatorySpecBasis';
  primaryKeyApiName: 'specBasisId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RegulatorySpecBasis.ObjectSet;
    props: RegulatorySpecBasis.Props;
    linksType: RegulatorySpecBasis.Links;
    strictProps: RegulatorySpecBasis.StrictProps;
    requiredProps: 'specBasisId';
    apiName: 'RegulatorySpecBasis';
    description: 'An official regulatory specification or legal basis entry from the catalog (Uzņēmumu reģistrs, PIL, IUB, EIS, VID).';
    displayName: 'Regulatory Spec Basis';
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
      compliancePhases: $ObjectMetadata.Link<CompliancePhase, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'specBasisId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EffectiveDate'
       */
      effectiveDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'IsRelevantToForeignEntity'
       */
      isRelevantToForeignEntity: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IssuingAuthority'
       */
      issuingAuthority: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PhaseId'
       */
      phaseId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegulationCode'
       */
      regulationCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SpecBasisId'
       */
      specBasisId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.RegulatorySpecBasis';
    status: 'ACTIVE';
    titleProperty: 'specBasisId';
    type: 'object';
    visibility: undefined;
  };
}

export const RegulatorySpecBasis = {
  type: 'object',
  apiName: 'RegulatorySpecBasis',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'specBasisId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RegulatorySpecBasis',
  },
} satisfies RegulatorySpecBasis & { internalDoNotUseMetadata: { rid: string } } as RegulatorySpecBasis;
