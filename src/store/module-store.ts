import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { nanoid } from 'nanoid';
import {
  ModuleDefinition, Entity, EnumType, UseCase, RestResource,
  ValueObject, Repository, ExceptionDef, EventHandler, ScheduledJob,
  ResponseDto, HealthCheck, SeedData,
  createDefaultModule, createDefaultEntity, createDefaultField, createDefaultUseCase,
  Field, Relationship, DomainMethod, FlowNode, FlowEdge, TestScenario,
  RepoMethod, RestEndpoint,
} from '@/types/module-definition';

interface ModuleState {
  definition: ModuleDefinition;
  selectedEntityId: string | null;
  selectedUseCaseId: string | null;
  selectedResourceId: string | null;
  dirty: boolean;
  lastSaved: Date | null;
  history: ModuleDefinition[];
  historyIndex: number;

  // Module
  updateModule: (partial: Partial<ModuleDefinition['module']>) => void;

  // Entities
  addEntity: () => string;
  updateEntity: (id: string, partial: Partial<Entity>) => void;
  deleteEntity: (id: string) => void;
  selectEntity: (id: string | null) => void;
  addField: (entityId: string) => void;
  updateField: (entityId: string, fieldId: string, partial: Partial<Field>) => void;
  deleteField: (entityId: string, fieldId: string) => void;
  addRelationship: (entityId: string) => void;
  deleteRelationship: (entityId: string, relId: string) => void;
  addDomainMethod: (entityId: string) => void;
  deleteDomainMethod: (entityId: string, methodId: string) => void;

  // Enums
  addEnum: () => string;
  updateEnum: (id: string, partial: Partial<EnumType>) => void;
  deleteEnum: (id: string) => void;

  // Value Objects
  addValueObject: () => string;
  updateValueObject: (id: string, partial: Partial<ValueObject>) => void;
  deleteValueObject: (id: string) => void;

  // Repositories
  addRepository: () => string;
  updateRepository: (id: string, partial: Partial<Repository>) => void;
  deleteRepository: (id: string) => void;
  addRepoMethod: (repoId: string) => void;
  deleteRepoMethod: (repoId: string, methodId: string) => void;

  // Use Cases
  addUseCase: () => string;
  updateUseCase: (id: string, partial: Partial<UseCase>) => void;
  deleteUseCase: (id: string) => void;
  selectUseCase: (id: string | null) => void;
  addFlowNode: (useCaseId: string, node: Partial<FlowNode>) => void;
  updateFlowNode: (useCaseId: string, nodeId: string, partial: Partial<FlowNode>) => void;
  deleteFlowNode: (useCaseId: string, nodeId: string) => void;
  addFlowEdge: (useCaseId: string, edge: Partial<FlowEdge>) => void;
  deleteFlowEdge: (useCaseId: string, edgeId: string) => void;
  addTestScenario: (useCaseId: string) => void;
  deleteTestScenario: (useCaseId: string, testId: string) => void;

  // REST Resources
  addRestResource: () => string;
  updateRestResource: (id: string, partial: Partial<RestResource>) => void;
  deleteRestResource: (id: string) => void;
  selectResource: (id: string | null) => void;
  addEndpoint: (resourceId: string) => void;
  deleteEndpoint: (resourceId: string, endpointId: string) => void;

  // Exceptions
  addException: () => string;
  updateException: (id: string, partial: Partial<ExceptionDef>) => void;
  deleteException: (id: string) => void;

  // Event Handlers
  addEventHandler: () => string;
  updateEventHandler: (id: string, partial: Partial<EventHandler>) => void;
  deleteEventHandler: (id: string) => void;

  // Scheduled Jobs
  addScheduledJob: () => string;
  deleteScheduledJob: (id: string) => void;

  // Response DTOs
  addResponseDto: () => string;
  deleteResponseDto: (id: string) => void;

  // Whole definition
  setDefinition: (def: ModuleDefinition) => void;
  markSaved: () => void;

  // Undo/Redo
  undo: () => void;
  redo: () => void;
  pushHistory: () => void;
}

export const useModuleStore = create<ModuleState>()(
  immer((set, get) => ({
    definition: createDefaultModule(),
    selectedEntityId: null,
    selectedUseCaseId: null,
    selectedResourceId: null,
    dirty: false,
    lastSaved: null,
    history: [],
    historyIndex: -1,

    updateModule: (partial) => set((s) => {
      Object.assign(s.definition.module, partial);
      s.dirty = true;
    }),

    // Entities
    addEntity: () => {
      const id = nanoid();
      set((s) => {
        const e = createDefaultEntity();
        e.id = id;
        e.name = 'NewEntity';
        // Add default ID field
        const fid = nanoid();
        e.fields.push({ ...createDefaultField(), id: fid, name: 'id', type: 'Long', primaryKey: true, generated: true, description: 'Primary key' });
        s.definition.entities.push(e);
        s.selectedEntityId = id;
        s.dirty = true;
      });
      return id;
    },
    updateEntity: (id, partial) => set((s) => {
      const e = s.definition.entities.find((x) => x.id === id);
      if (e) { Object.assign(e, partial); s.dirty = true; }
    }),
    deleteEntity: (id) => set((s) => {
      s.definition.entities = s.definition.entities.filter((x) => x.id !== id);
      if (s.selectedEntityId === id) s.selectedEntityId = null;
      s.dirty = true;
    }),
    selectEntity: (id) => set((s) => { s.selectedEntityId = id; }),

    addField: (entityId) => set((s) => {
      const e = s.definition.entities.find((x) => x.id === entityId);
      if (e) { e.fields.push({ ...createDefaultField(), id: nanoid() }); s.dirty = true; }
    }),
    updateField: (entityId, fieldId, partial) => set((s) => {
      const e = s.definition.entities.find((x) => x.id === entityId);
      if (e) { const f = e.fields.find((x) => x.id === fieldId); if (f) { Object.assign(f, partial); s.dirty = true; } }
    }),
    deleteField: (entityId, fieldId) => set((s) => {
      const e = s.definition.entities.find((x) => x.id === entityId);
      if (e) { e.fields = e.fields.filter((x) => x.id !== fieldId); s.dirty = true; }
    }),

    addRelationship: (entityId) => set((s) => {
      const e = s.definition.entities.find((x) => x.id === entityId);
      if (e) {
        e.relationships.push({ id: nanoid(), name: '', type: 'MANY_TO_ONE', targetEntity: '', cascade: [], fetchType: 'LAZY', orphanRemoval: false });
        s.dirty = true;
      }
    }),
    deleteRelationship: (entityId, relId) => set((s) => {
      const e = s.definition.entities.find((x) => x.id === entityId);
      if (e) { e.relationships = e.relationships.filter((x) => x.id !== relId); s.dirty = true; }
    }),

    addDomainMethod: (entityId) => set((s) => {
      const e = s.definition.entities.find((x) => x.id === entityId);
      if (e) {
        e.methods.push({ id: nanoid(), name: 'newMethod', description: '', returnType: 'void', parameters: [], body: '' });
        s.dirty = true;
      }
    }),
    deleteDomainMethod: (entityId, methodId) => set((s) => {
      const e = s.definition.entities.find((x) => x.id === entityId);
      if (e) { e.methods = e.methods.filter((x) => x.id !== methodId); s.dirty = true; }
    }),

    // Enums
    addEnum: () => {
      const id = nanoid();
      set((s) => {
        s.definition.enums.push({ id, name: 'NewEnum', description: '', values: [], extraFields: [] });
        s.dirty = true;
      });
      return id;
    },
    updateEnum: (id, partial) => set((s) => {
      const e = s.definition.enums.find((x) => x.id === id);
      if (e) { Object.assign(e, partial); s.dirty = true; }
    }),
    deleteEnum: (id) => set((s) => {
      s.definition.enums = s.definition.enums.filter((x) => x.id !== id);
      s.dirty = true;
    }),

    // Value Objects
    addValueObject: () => {
      const id = nanoid();
      set((s) => {
        s.definition.valueObjects.push({ id, name: 'NewValueObject', description: '', fields: [] });
        s.dirty = true;
      });
      return id;
    },
    updateValueObject: (id, partial) => set((s) => {
      const vo = s.definition.valueObjects.find((x) => x.id === id);
      if (vo) { Object.assign(vo, partial); s.dirty = true; }
    }),
    deleteValueObject: (id) => set((s) => {
      s.definition.valueObjects = s.definition.valueObjects.filter((x) => x.id !== id);
      s.dirty = true;
    }),

    // Repositories
    addRepository: () => {
      const id = nanoid();
      set((s) => {
        s.definition.repositories.push({ id, entityName: '', methods: [] });
        s.dirty = true;
      });
      return id;
    },
    updateRepository: (id, partial) => set((s) => {
      const r = s.definition.repositories.find((x) => x.id === id);
      if (r) { Object.assign(r, partial); s.dirty = true; }
    }),
    deleteRepository: (id) => set((s) => {
      s.definition.repositories = s.definition.repositories.filter((x) => x.id !== id);
      s.dirty = true;
    }),
    addRepoMethod: (repoId) => set((s) => {
      const r = s.definition.repositories.find((x) => x.id === repoId);
      if (r) {
        r.methods.push({ id: nanoid(), name: '', returnType: '', parameters: [], queryType: 'derived', description: '' });
        s.dirty = true;
      }
    }),
    deleteRepoMethod: (repoId, methodId) => set((s) => {
      const r = s.definition.repositories.find((x) => x.id === repoId);
      if (r) { r.methods = r.methods.filter((x) => x.id !== methodId); s.dirty = true; }
    }),

    // Use Cases
    addUseCase: () => {
      const id = nanoid();
      set((s) => {
        const uc = createDefaultUseCase();
        uc.id = id;
        uc.name = 'NewUseCase';
        s.definition.useCases.push(uc);
        s.selectedUseCaseId = id;
        s.dirty = true;
      });
      return id;
    },
    updateUseCase: (id, partial) => set((s) => {
      const uc = s.definition.useCases.find((x) => x.id === id);
      if (uc) { Object.assign(uc, partial); s.dirty = true; }
    }),
    deleteUseCase: (id) => set((s) => {
      s.definition.useCases = s.definition.useCases.filter((x) => x.id !== id);
      if (s.selectedUseCaseId === id) s.selectedUseCaseId = null;
      s.dirty = true;
    }),
    selectUseCase: (id) => set((s) => { s.selectedUseCaseId = id; }),

    addFlowNode: (useCaseId, node) => set((s) => {
      const uc = s.definition.useCases.find((x) => x.id === useCaseId);
      if (uc) {
        uc.flow.nodes.push({ id: nanoid(), type: 'assignment', label: 'New Step', position: { x: 250, y: 100 }, data: {}, ...node } as FlowNode);
        s.dirty = true;
      }
    }),
    updateFlowNode: (useCaseId, nodeId, partial) => set((s) => {
      const uc = s.definition.useCases.find((x) => x.id === useCaseId);
      if (uc) {
        const n = uc.flow.nodes.find((x) => x.id === nodeId);
        if (n) { Object.assign(n, partial); s.dirty = true; }
      }
    }),
    deleteFlowNode: (useCaseId, nodeId) => set((s) => {
      const uc = s.definition.useCases.find((x) => x.id === useCaseId);
      if (uc) {
        uc.flow.nodes = uc.flow.nodes.filter((x) => x.id !== nodeId);
        uc.flow.edges = uc.flow.edges.filter((x) => x.source !== nodeId && x.target !== nodeId);
        s.dirty = true;
      }
    }),
    addFlowEdge: (useCaseId, edge) => set((s) => {
      const uc = s.definition.useCases.find((x) => x.id === useCaseId);
      if (uc) {
        uc.flow.edges.push({ id: nanoid(), source: '', target: '', ...edge } as FlowEdge);
        s.dirty = true;
      }
    }),
    deleteFlowEdge: (useCaseId, edgeId) => set((s) => {
      const uc = s.definition.useCases.find((x) => x.id === useCaseId);
      if (uc) { uc.flow.edges = uc.flow.edges.filter((x) => x.id !== edgeId); s.dirty = true; }
    }),

    addTestScenario: (useCaseId) => set((s) => {
      const uc = s.definition.useCases.find((x) => x.id === useCaseId);
      if (uc) {
        uc.tests.push({
          id: nanoid(), name: 'New Test', description: '', type: 'happyPath',
          mocks: [], input: {}, assertions: [], verifications: [], expectedException: undefined,
        });
        s.dirty = true;
      }
    }),
    deleteTestScenario: (useCaseId, testId) => set((s) => {
      const uc = s.definition.useCases.find((x) => x.id === useCaseId);
      if (uc) { uc.tests = uc.tests.filter((x) => x.id !== testId); s.dirty = true; }
    }),

    // REST Resources
    addRestResource: () => {
      const id = nanoid();
      set((s) => {
        s.definition.restResources.push({ id, path: '/api/v1/', entityName: '', description: '', tags: [], endpoints: [] });
        s.selectedResourceId = id;
        s.dirty = true;
      });
      return id;
    },
    updateRestResource: (id, partial) => set((s) => {
      const r = s.definition.restResources.find((x) => x.id === id);
      if (r) { Object.assign(r, partial); s.dirty = true; }
    }),
    deleteRestResource: (id) => set((s) => {
      s.definition.restResources = s.definition.restResources.filter((x) => x.id !== id);
      if (s.selectedResourceId === id) s.selectedResourceId = null;
      s.dirty = true;
    }),
    selectResource: (id) => set((s) => { s.selectedResourceId = id; }),
    addEndpoint: (resourceId) => set((s) => {
      const r = s.definition.restResources.find((x) => x.id === resourceId);
      if (r) {
        r.endpoints.push({
          id: nanoid(), method: 'GET', path: '', operationId: '', summary: '', useCaseRef: '',
          responseType: 'void', responseStatus: 200, pathParams: [], queryParams: [],
          paginated: false, sorted: false, filtered: false, fileUpload: false,
          security: { authenticated: true, roles: [] },
        });
        s.dirty = true;
      }
    }),
    deleteEndpoint: (resourceId, endpointId) => set((s) => {
      const r = s.definition.restResources.find((x) => x.id === resourceId);
      if (r) { r.endpoints = r.endpoints.filter((x) => x.id !== endpointId); s.dirty = true; }
    }),

    // Exceptions
    addException: () => {
      const id = nanoid();
      set((s) => {
        s.definition.exceptions.push({ id, name: '', httpStatus: 400, messageTemplate: '', fields: [] });
        s.dirty = true;
      });
      return id;
    },
    updateException: (id, partial) => set((s) => {
      const e = s.definition.exceptions.find((x) => x.id === id);
      if (e) { Object.assign(e, partial); s.dirty = true; }
    }),
    deleteException: (id) => set((s) => {
      s.definition.exceptions = s.definition.exceptions.filter((x) => x.id !== id);
      s.dirty = true;
    }),

    // Event Handlers
    addEventHandler: () => {
      const id = nanoid();
      set((s) => {
        s.definition.eventHandlers.push({
          id, name: '', eventType: '', sourceModule: '', topic: '', description: '', action: '',
          retryPolicy: { enabled: false, maxAttempts: 3, delayMs: 1000, multiplier: 2, retryOn: [], noRetryOn: [] },
        });
        s.dirty = true;
      });
      return id;
    },
    updateEventHandler: (id, partial) => set((s) => {
      const h = s.definition.eventHandlers.find((x) => x.id === id);
      if (h) { Object.assign(h, partial); s.dirty = true; }
    }),
    deleteEventHandler: (id) => set((s) => {
      s.definition.eventHandlers = s.definition.eventHandlers.filter((x) => x.id !== id);
      s.dirty = true;
    }),

    // Scheduled Jobs
    addScheduledJob: () => {
      const id = nanoid();
      set((s) => {
        s.definition.scheduledJobs.push({ id, name: '', description: '', schedule: '', method: '', clusterWide: false, lockTimeout: 60 });
        s.dirty = true;
      });
      return id;
    },
    deleteScheduledJob: (id) => set((s) => {
      s.definition.scheduledJobs = s.definition.scheduledJobs.filter((x) => x.id !== id);
      s.dirty = true;
    }),

    // Response DTOs
    addResponseDto: () => {
      const id = nanoid();
      set((s) => {
        s.definition.responseDtos.push({ id, name: '', sourceEntity: '', fields: [] });
        s.dirty = true;
      });
      return id;
    },
    deleteResponseDto: (id) => set((s) => {
      s.definition.responseDtos = s.definition.responseDtos.filter((x) => x.id !== id);
      s.dirty = true;
    }),

    // Whole definition
    setDefinition: (def) => set((s) => { s.definition = def; s.dirty = false; }),
    markSaved: () => set((s) => { s.dirty = false; s.lastSaved = new Date(); }),

    // Undo/Redo
    pushHistory: () => set((s) => {
      const snapshot = JSON.parse(JSON.stringify(s.definition));
      s.history = s.history.slice(0, s.historyIndex + 1);
      s.history.push(snapshot);
      if (s.history.length > 50) s.history.shift();
      s.historyIndex = s.history.length - 1;
    }),
    undo: () => set((s) => {
      if (s.historyIndex > 0) {
        s.historyIndex--;
        s.definition = JSON.parse(JSON.stringify(s.history[s.historyIndex]));
        s.dirty = true;
      }
    }),
    redo: () => set((s) => {
      if (s.historyIndex < s.history.length - 1) {
        s.historyIndex++;
        s.definition = JSON.parse(JSON.stringify(s.history[s.historyIndex]));
        s.dirty = true;
      }
    }),
  }))
);
