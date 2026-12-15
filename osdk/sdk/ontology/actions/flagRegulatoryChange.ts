import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagRegulatoryChange {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    effectiveDate: {
      displayName: 'EffectiveDate';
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
    isRelevantToForeignEntity: {
      displayName: 'IsRelevantToForeignEntity';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    issuingAuthority: {
      displayName: 'IssuingAuthority';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    phaseId: {
      displayName: 'PhaseId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    regulationCode: {
      displayName: 'RegulationCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    specBasisId: {
      displayName: 'SpecBasisId';
      multiplicity: false;
      nullable: false;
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
   * Record a detected regulatory change affecting a spec basis entry and trigger re-evaluation.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectiveDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRelevantToForeignEntity?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly issuingAuthority: ActionParam.PrimitiveType<'string'>;

    readonly phaseId?: ActionParam.PrimitiveType<'string'> | null;

    readonly regulationCode: ActionParam.PrimitiveType<'string'>;

    readonly specBasisId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a detected regulatory change affecting a spec basis entry and trigger re-evaluation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagRegulatoryChange.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagRegulatoryChange.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a detected regulatory change affecting a spec basis entry and trigger re-evaluation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} effectiveDate
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRelevantToForeignEntity]
 * @param {ActionParam.PrimitiveType<"string">} issuingAuthority
 * @param {ActionParam.PrimitiveType<"string">} [phaseId]
 * @param {ActionParam.PrimitiveType<"string">} regulationCode
 * @param {ActionParam.PrimitiveType<"string">} specBasisId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagRegulatoryChange extends ActionDefinition<flagRegulatoryChange.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagRegulatoryChange';
    description: 'Record a detected regulatory change affecting a spec basis entry and trigger re-evaluation.';
    displayName: 'Flag Regulatory Change';
    modifiedEntities: {
      RegulatorySpecBasis: {
        created: true;
        modified: false;
      };
    };
    parameters: flagRegulatoryChange.ParamsDefinition;
    rid: 'ri.action.flag-regulatory-change';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-regulatory-change';

    signatures: flagRegulatoryChange.Signatures;
  };
  apiName: 'flagRegulatoryChange';
  type: 'action';
  unsanitizedApiName: 'flag-regulatory-change';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagRegulatoryChange: flagRegulatoryChange = {
  apiName: 'flagRegulatoryChange',
  type: 'action',
  unsanitizedApiName: 'flag-regulatory-change',
  osdkMetadata: $osdkMetadata,
};
