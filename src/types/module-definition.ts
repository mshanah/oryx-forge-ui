// ============================================================
// Oryx Module Forge — Complete Type Definitions
// Matches oryx-forge-module-schema.md
// ============================================================

export interface ModuleDefinition {
  module: ModuleMetadata;
  entities: Entity[];
  enums: EnumType[];
  valueObjects: ValueObject[];
  repositories: Repository[];
  useCases: UseCase[];
  restResources: RestResource[];
  responseDtos: ResponseDto[];
  eventHandlers: EventHandler[];
  scheduledJobs: ScheduledJob[];
  exceptions: ExceptionDef[];
  seedData: SeedData[];
  healthChecks: HealthCheck[];
  configuration: ModuleConfiguration;
}

// ---- Module Metadata ----
export interface ModuleMetadata {
  name: string;
  version: string;
  description: string;
  basePackage: string;
  httpPort: number;
  dependencies: string[];
  featureFlags: FeatureFlag[];
  configProperties: ConfigProperty[];
}

export interface FeatureFlag {
  name: string;
  description: string;
  defaultValue: boolean;
}

export interface ConfigProperty {
  key: string;
  type: 'string' | 'int' | 'boolean' | 'double';
  defaultValue: string;
  description: string;
  profile?: string;
}

// ---- Entities ----
export interface Entity {
  id: string;
  name: string;
  tableName: string;
  description: string;
  auditable: boolean;
  softDelete: boolean;
  versioned: boolean;
  fields: Field[];
  relationships: Relationship[];
  methods: DomainMethod[];
  indexes: Index[];
}

export type FieldType =
  | 'String' | 'Long' | 'Integer' | 'Double' | 'BigDecimal'
  | 'Boolean' | 'LocalDate' | 'LocalDateTime' | 'Instant'
  | 'UUID' | 'byte[]' | 'enum' | 'valueObject';

export interface Field {
  id: string;
  name: string;
  type: FieldType;
  enumType?: string;
  valueObjectType?: string;
  primaryKey: boolean;
  generated: boolean;
  nullable: boolean;
  unique: boolean;
  columnName?: string;
  length?: number;
  precision?: number;
  scale?: number;
  defaultValue?: string;
  description: string;
  validations: Validation[];
}

export interface Validation {
  type: 'notNull' | 'notBlank' | 'notEmpty' | 'size' | 'min' | 'max'
    | 'email' | 'pattern' | 'past' | 'future' | 'positive' | 'positiveOrZero'
    | 'negative' | 'negativeOrZero' | 'digits' | 'custom';
  message?: string;
  min?: number;
  max?: number;
  integer?: number;
  fraction?: number;
  pattern?: string;
  validatorClass?: string;
}

export type RelationshipType = 'ONE_TO_ONE' | 'ONE_TO_MANY' | 'MANY_TO_ONE' | 'MANY_TO_MANY';

export interface Relationship {
  id: string;
  name: string;
  type: RelationshipType;
  targetEntity: string;
  mappedBy?: string;
  joinColumn?: string;
  cascade: string[];
  fetchType: 'LAZY' | 'EAGER';
  orphanRemoval: boolean;
}

export interface DomainMethod {
  id: string;
  name: string;
  description: string;
  returnType: string;
  parameters: MethodParam[];
  body: string;
}

export interface MethodParam {
  name: string;
  type: string;
}

export interface Index {
  name: string;
  columns: string[];
  unique: boolean;
}

// ---- Enums ----
export interface EnumType {
  id: string;
  name: string;
  description: string;
  values: EnumValue[];
  extraFields: EnumExtraField[];
}

export interface EnumValue {
  name: string;
  label: string;
  extraValues: Record<string, string>;
}

export interface EnumExtraField {
  name: string;
  type: string;
}

// ---- Value Objects ----
export interface ValueObject {
  id: string;
  name: string;
  description: string;
  fields: Field[];
}

// ---- Repositories ----
export interface Repository {
  id: string;
  entityName: string;
  methods: RepoMethod[];
}

export interface RepoMethod {
  id: string;
  name: string;
  returnType: string;
  parameters: MethodParam[];
  queryType: 'derived' | 'jpql' | 'native';
  query?: string;
  description: string;
}

// ---- Use Cases ----
export interface UseCase {
  id: string;
  name: string;
  type: 'command' | 'query';
  description: string;
  input: UseCaseInput;
  output: UseCaseOutput;
  flow: Flow;

  // Cross-cutting concerns
  security: SecurityConfig;
  transaction: TransactionConfig;
  caching: CachingConfig;
  logging: LoggingConfig;
  tracing: TracingConfig;
  metrics: MetricsConfig;
  auditing: AuditingConfig;
  rateLimit: RateLimitConfig;
  events: EventsConfig;
  notifications: NotificationConfig;
  retry: RetryConfig;
  timeout: TimeoutConfig;
  idempotency: IdempotencyConfig;
  tests: TestScenario[];
}

export interface UseCaseInput {
  commandName: string;
  fields: CommandField[];
}

export interface CommandField {
  id: string;
  name: string;
  type: string;
  required: boolean;
  validations: Validation[];
}

export interface UseCaseOutput {
  type: 'void' | 'entity' | 'dto' | 'list' | 'page' | 'optional' | 'primitiveType';
  entityName?: string;
  dtoName?: string;
  primitiveType?: string;
}

// ---- Flow (visual logic) ----
export interface Flow {
  nodes: FlowNode[];
  edges: FlowEdge[];
}

export type FlowNodeType =
  | 'start' | 'validation' | 'condition' | 'assignment'
  | 'repositoryCall' | 'portCall' | 'return' | 'throwException'
  | 'loop' | 'tryCatch';

export interface FlowNode {
  id: string;
  type: FlowNodeType;
  label: string;
  position: { x: number; y: number };
  data: Record<string, any>;
}

export interface FlowEdge {
  id: string;
  source: string;
  target: string;
  label?: string;
  condition?: string;
}

// ---- Cross-Cutting Concern Configs ----
export interface SecurityConfig {
  enabled: boolean;
  roles: string[];
  permissions: string[];
  fieldLevel: FieldSecurity[];
  ownerOnly: boolean;
  ownerField?: string;
}

export interface FieldSecurity {
  field: string;
  readRoles: string[];
  writeRoles: string[];
}

export interface TransactionConfig {
  enabled: boolean;
  isolation: 'DEFAULT' | 'READ_UNCOMMITTED' | 'READ_COMMITTED' | 'REPEATABLE_READ' | 'SERIALIZABLE';
  propagation: 'REQUIRED' | 'REQUIRES_NEW' | 'NESTED' | 'SUPPORTS' | 'MANDATORY';
  readOnly: boolean;
  timeout: number;
  rollbackFor: string[];
}

export interface CachingConfig {
  enabled: boolean;
  actions: CacheAction[];
}

export interface CacheAction {
  type: 'get' | 'put' | 'evict' | 'evictAll';
  cacheName: string;
  keyExpression: string;
  ttlSeconds?: number;
  condition?: string;
}

export interface LoggingConfig {
  enabled: boolean;
  entryMessage: string;
  exitMessage: string;
  level: 'TRACE' | 'DEBUG' | 'INFO' | 'WARN' | 'ERROR';
  includeArgs: boolean;
  includeResult: boolean;
  contextMap: Record<string, string>;
}

export interface TracingConfig {
  enabled: boolean;
  spanName: string;
  attributes: Record<string, string>;
  recordExceptions: boolean;
}

export interface MetricsConfig {
  enabled: boolean;
  counters: MetricCounter[];
  timers: MetricTimer[];
  gauges: MetricGauge[];
}

export interface MetricCounter {
  name: string;
  description: string;
  tags: Record<string, string>;
  incrementOn: 'entry' | 'success' | 'failure';
}

export interface MetricTimer {
  name: string;
  description: string;
  tags: Record<string, string>;
}

export interface MetricGauge {
  name: string;
  description: string;
  expression: string;
}

export interface AuditingConfig {
  enabled: boolean;
  action: string;
  entityType: string;
  detailExpression: string;
  captureOldValue: boolean;
  captureNewValue: boolean;
}

export interface RateLimitConfig {
  enabled: boolean;
  limit: number;
  windowSeconds: number;
  keyExpression: string;
  exceededMessage: string;
}

export interface EventsConfig {
  publish: EventPublish[];
  subscribe: EventSubscription[];
}

export interface EventPublish {
  eventType: string;
  topic: string;
  payloadExpression: string;
  condition: 'onSuccess' | 'onFailure' | 'always';
}

export interface EventSubscription {
  eventType: string;
  topic: string;
  method: string;
}

export interface NotificationConfig {
  enabled: boolean;
  notifications: NotificationEntry[];
}

export interface NotificationEntry {
  channel: 'email' | 'sms' | 'push' | 'inApp';
  templateId: string;
  recipientExpression: string;
  condition: string;
}

export interface RetryConfig {
  enabled: boolean;
  maxAttempts: number;
  delayMs: number;
  multiplier: number;
  retryOn: string[];
  noRetryOn: string[];
}

export interface TimeoutConfig {
  enabled: boolean;
  durationMs: number;
}

export interface IdempotencyConfig {
  enabled: boolean;
  keyExpression: string;
  ttlSeconds: number;
}

// ---- Tests ----
export interface TestScenario {
  id: string;
  name: string;
  description: string;
  type: 'happyPath' | 'validation' | 'notFound' | 'unauthorized' | 'conflict' | 'error' | 'edgeCase';
  mocks: TestMock[];
  input: Record<string, any>;
  assertions: TestAssertion[];
  verifications: TestVerification[];
  expectedException?: string;
}

export interface TestMock {
  port: string;
  method: string;
  args: string;
  returns: string;
}

export interface TestAssertion {
  type: 'equals' | 'notNull' | 'isNull' | 'isTrue' | 'isFalse' | 'hasSize' | 'contains' | 'instanceOf';
  field?: string;
  expected?: any;
}

export interface TestVerification {
  port: string;
  method: string;
  times: number;
  args?: string;
}

// ---- REST Resources ----
export interface RestResource {
  id: string;
  path: string;
  entityName: string;
  description: string;
  tags: string[];
  endpoints: RestEndpoint[];
}

export interface RestEndpoint {
  id: string;
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  path: string;
  operationId: string;
  summary: string;
  useCaseRef: string;
  requestBody?: string;
  responseType: string;
  responseStatus: number;
  pathParams: RestParam[];
  queryParams: RestParam[];
  paginated: boolean;
  sorted: boolean;
  filtered: boolean;
  fileUpload: boolean;
  security: EndpointSecurity;
  rateLimit?: EndpointRateLimit;
}

export interface RestParam {
  name: string;
  type: string;
  required: boolean;
  description: string;
}

export interface EndpointSecurity {
  authenticated: boolean;
  roles: string[];
}

export interface EndpointRateLimit {
  limit: number;
  windowSeconds: number;
}

// ---- Response DTOs ----
export interface ResponseDto {
  id: string;
  name: string;
  sourceEntity: string;
  fields: DtoField[];
}

export interface DtoField {
  name: string;
  type: string;
  sourceField: string;
  customMapping?: string;
}

// ---- Event Handlers ----
export interface EventHandler {
  id: string;
  name: string;
  eventType: string;
  sourceModule: string;
  topic: string;
  description: string;
  action: string;
  retryPolicy: RetryConfig;
  deadLetterTopic?: string;
}

// ---- Scheduled Jobs ----
export interface ScheduledJob {
  id: string;
  name: string;
  description: string;
  schedule: string;
  method: string;
  clusterWide: boolean;
  lockTimeout: number;
}

// ---- Exceptions ----
export interface ExceptionDef {
  id: string;
  name: string;
  httpStatus: number;
  messageTemplate: string;
  fields: string[];
}

// ---- Seed Data ----
export interface SeedData {
  entityName: string;
  rows: Record<string, any>[];
}

// ---- Health Checks ----
export interface HealthCheck {
  id: string;
  name: string;
  type: 'liveness' | 'readiness';
  description: string;
  implementation: string;
}

// ---- Module Configuration ----
export interface ModuleConfiguration {
  customProperties: ConfigProperty[];
  profileOverrides: Record<string, ConfigProperty[]>;
}

// ---- Helper: Default factory functions ----
export function createDefaultModule(): ModuleDefinition {
  return {
    module: {
      name: '',
      version: '1.0.0',
      description: '',
      basePackage: 'com.oryx.',
      httpPort: 8082,
      dependencies: [],
      featureFlags: [],
      configProperties: [],
    },
    entities: [],
    enums: [],
    valueObjects: [],
    repositories: [],
    useCases: [],
    restResources: [],
    responseDtos: [],
    eventHandlers: [],
    scheduledJobs: [],
    exceptions: [],
    seedData: [],
    healthChecks: [],
    configuration: {
      customProperties: [],
      profileOverrides: {},
    },
  };
}

export function createDefaultEntity(): Entity {
  return {
    id: '',
    name: '',
    tableName: '',
    description: '',
    auditable: true,
    softDelete: false,
    versioned: true,
    fields: [],
    relationships: [],
    methods: [],
    indexes: [],
  };
}

export function createDefaultField(): Field {
  return {
    id: '',
    name: '',
    type: 'String',
    primaryKey: false,
    generated: false,
    nullable: false,
    unique: false,
    description: '',
    validations: [],
  };
}

export function createDefaultUseCase(): UseCase {
  return {
    id: '',
    name: '',
    type: 'command',
    description: '',
    input: { commandName: '', fields: [] },
    output: { type: 'void' },
    flow: { nodes: [], edges: [] },
    security: { enabled: false, roles: [], permissions: [], fieldLevel: [], ownerOnly: false },
    transaction: { enabled: true, isolation: 'DEFAULT', propagation: 'REQUIRED', readOnly: false, timeout: 30, rollbackFor: [] },
    caching: { enabled: false, actions: [] },
    logging: { enabled: true, entryMessage: '', exitMessage: '', level: 'INFO', includeArgs: true, includeResult: false, contextMap: {} },
    tracing: { enabled: true, spanName: '', attributes: {}, recordExceptions: true },
    metrics: { enabled: false, counters: [], timers: [], gauges: [] },
    auditing: { enabled: false, action: '', entityType: '', detailExpression: '', captureOldValue: false, captureNewValue: false },
    rateLimit: { enabled: false, limit: 100, windowSeconds: 60, keyExpression: '', exceededMessage: '' },
    events: { publish: [], subscribe: [] },
    notifications: { enabled: false, notifications: [] },
    retry: { enabled: false, maxAttempts: 3, delayMs: 1000, multiplier: 2, retryOn: [], noRetryOn: [] },
    timeout: { enabled: false, durationMs: 30000 },
    idempotency: { enabled: false, keyExpression: '', ttlSeconds: 3600 },
    tests: [],
  };
}
