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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-lva under ADR-2608130100 and ADR-0093.",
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

export const objOperatorEntity = defineObject({
  apiName: "OperatorEntity",
  displayName: "Operator Entity",
  pluralDisplayName: "Operator Entitys",
  description: "An already-incorporated business entity (e.g. cloud-itonami-cofog, isco, unspsc, or ISIC blueprint fork) seeking market-entry into Latvia's public sector.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalFormCode: str(),
    registrationDate: ts(),
    isCrossBorder: bool(),
    euSingleMarketEligible: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementRegistration = defineObject({
  apiName: "ProcurementRegistration",
  displayName: "Procurement Registration",
  pluralDisplayName: "Procurement Registrations",
  description: "A registration record for an operator to participate in Latvian public procurement (IUB/EIS platform).",
  primaryKeyPropertyApiName: "registrationId",
  titlePropertyApiName: "registrationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    registrationId: str(),
    eisPlatformStatus: str(),
    iubComplianceLevel: str(),
    submissionDate: ts(),
    isActive: bool(),
    entityId: str(),
    directiveId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTaxRegistration = defineObject({
  apiName: "TaxRegistration",
  displayName: "Tax Registration",
  pluralDisplayName: "Tax Registrations",
  description: "A VID (State Revenue Service) tax registration record including VAT and corporate tax obligations.",
  primaryKeyPropertyApiName: "taxRegId",
  titlePropertyApiName: "taxRegId",
  implementsInterfaces: interfaceMapping,
  properties: {
    taxRegId: str(),
    vatNumber: str(),
    vidOfficeCode: str(),
    registrationDate: ts(),
    isVatActive: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCompliancePhase = defineObject({
  apiName: "CompliancePhase",
  displayName: "Compliance Phase",
  pluralDisplayName: "Compliance Phases",
  description: "A discrete phase in the market-entry compliance workflow (e.g. document checklist, portal registration, regulatory-change monitoring).",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    sequenceOrder: int(),
    isCompleted: bool(),
    estimatedDurationDays: int(),
    registrationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatorySpecBasis = defineObject({
  apiName: "RegulatorySpecBasis",
  displayName: "Regulatory Spec Basis",
  pluralDisplayName: "Regulatory Spec Basises",
  description: "An official regulatory specification or legal basis entry from the catalog (Uzņēmumu reģistrs, PIL, IUB, EIS, VID).",
  primaryKeyPropertyApiName: "specBasisId",
  titlePropertyApiName: "specBasisId",
  implementsInterfaces: interfaceMapping,
  properties: {
    specBasisId: str(),
    issuingAuthority: str(),
    regulationCode: str(),
    effectiveDate: ts(),
    isRelevantToForeignEntity: bool(),
    phaseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDirective = defineObject({
  apiName: "GovernorDirective",
  displayName: "Governor Directive",
  pluralDisplayName: "Governor Directives",
  description: "A directive issued by the Market-Entry Compliance Governor to guide or constrain an operator's compliance workflow.",
  primaryKeyPropertyApiName: "directiveId",
  titlePropertyApiName: "directiveId",
  implementsInterfaces: interfaceMapping,
  properties: {
    directiveId: str(),
    directiveType: str(),
    issuedTimestamp: ts(),
    requiresApproval: bool(),
    auditLedgerRef: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOperatorHasProcurementRegistration = defineLink({
  apiName: "operatorHasProcurementRegistration",
  one: {
    object: objOperatorEntity,
    metadata: {
      apiName: "procurementRegistrations",
      displayName: "procurementRegistrations",
      pluralDisplayName: "procurementRegistrations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementRegistration,
    metadata: {
      apiName: "operatorEntity",
      displayName: "operatorEntity",
      pluralDisplayName: "operatorEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorHasTaxRegistration = defineLink({
  apiName: "operatorHasTaxRegistration",
  one: {
    object: objOperatorEntity,
    metadata: {
      apiName: "taxRegistrations",
      displayName: "taxRegistrations",
      pluralDisplayName: "taxRegistrations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTaxRegistration,
    metadata: {
      apiName: "operatorEntity",
      displayName: "operatorEntity",
      pluralDisplayName: "operatorEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProcurementRegistrationInvolvesPhase = defineLink({
  apiName: "procurementRegistrationInvolvesPhase",
  one: {
    object: objProcurementRegistration,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCompliancePhase,
    metadata: {
      apiName: "procurementRegistrations",
      displayName: "procurementRegistrations",
      pluralDisplayName: "procurementRegistrations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "registrationId",
});

export const linkCompliancePhaseReferencesSpecBasis = defineLink({
  apiName: "compliancePhaseReferencesSpecBasis",
  one: {
    object: objCompliancePhase,
    metadata: {
      apiName: "specBases",
      displayName: "specBases",
      pluralDisplayName: "specBases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatorySpecBasis,
    metadata: {
      apiName: "compliancePhases",
      displayName: "compliancePhases",
      pluralDisplayName: "compliancePhases",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const linkGovernorDirectiveGovernsRegistration = defineLink({
  apiName: "governorDirectiveGovernsRegistration",
  one: {
    object: objGovernorDirective,
    metadata: {
      apiName: "governedRegistrations",
      displayName: "governedRegistrations",
      pluralDisplayName: "governedRegistrations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementRegistration,
    metadata: {
      apiName: "governingDirective",
      displayName: "governingDirective",
      pluralDisplayName: "governingDirective",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "directiveId",
});

export const actionRegisterOperatorForProcurement = defineCreateObjectAction({
  objectType: objProcurementRegistration,
  apiName: "register-operator-for-procurement",
  displayName: "Register Operator for Procurement",
  description: "Initiate a new procurement registration for an operator entity on the EIS platform.",
  status: "active",
  parameterConfiguration: {
    registrationId: reqStr(),
    eisPlatformStatus: reqStr(),
    iubComplianceLevel: reqStr(),
    submissionDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitTaxRegistration = defineCreateObjectAction({
  objectType: objTaxRegistration,
  apiName: "submit-tax-registration",
  displayName: "Submit Tax Registration",
  description: "Submit a new VID tax registration including VAT obligations for the operator.",
  status: "active",
  parameterConfiguration: {
    taxRegId: reqStr(),
    vatNumber: reqStr(),
    vidOfficeCode: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceCompliancePhase = defineCreateObjectAction({
  objectType: objCompliancePhase,
  apiName: "advance-compliance-phase",
  displayName: "Advance Compliance Phase",
  description: "Mark a compliance phase as completed and advance to the next phase in the workflow.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    sequenceOrder: reqInt(),
    isCompleted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueGovernorDirective = defineCreateObjectAction({
  objectType: objGovernorDirective,
  apiName: "issue-governor-directive",
  displayName: "Issue Governor Directive",
  description: "Issue a new directive from the Market-Entry Compliance Governor to guide or constrain a registration workflow.",
  status: "active",
  parameterConfiguration: {
    directiveId: reqStr(),
    directiveType: reqStr(),
    issuedTimestamp: reqTs(),
    requiresApproval: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagRegulatoryChange = defineCreateObjectAction({
  objectType: objRegulatorySpecBasis,
  apiName: "flag-regulatory-change",
  displayName: "Flag Regulatory Change",
  description: "Record a detected regulatory change affecting a spec basis entry and trigger re-evaluation.",
  status: "active",
  parameterConfiguration: {
    specBasisId: reqStr(),
    issuingAuthority: reqStr(),
    regulationCode: reqStr(),
    effectiveDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
