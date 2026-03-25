import type { ModuleDefinition } from '@/types/module-definition';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8090/api/v1';

class ForgeApi {
  private async request<T>(path: string, options?: RequestInit): Promise<T> {
    const res = await fetch(`${API_BASE}${path}`, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ message: res.statusText }));
      throw new Error(err.message || res.statusText);
    }
    return res.json();
  }

  // Module CRUD
  async listModules(): Promise<{ modules: { name: string; version: string; updatedAt: string }[] }> {
    return this.request('/modules');
  }

  async getModule(name: string): Promise<ModuleDefinition> {
    return this.request(`/modules/${name}`);
  }

  async saveModule(definition: ModuleDefinition): Promise<{ ok: boolean }> {
    return this.request(`/modules/${definition.module.name}`, {
      method: 'PUT',
      body: JSON.stringify(definition),
    });
  }

  async deleteModule(name: string): Promise<void> {
    await this.request(`/modules/${name}`, { method: 'DELETE' });
  }

  // Validation
  async validateModule(definition: ModuleDefinition): Promise<{ valid: boolean; errors: string[] }> {
    return this.request('/modules/validate', {
      method: 'POST',
      body: JSON.stringify(definition),
    });
  }

  // Code generation
  async generateCode(definition: ModuleDefinition): Promise<Blob> {
    const res = await fetch(`${API_BASE}/modules/${definition.module.name}/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(definition),
    });
    if (!res.ok) throw new Error('Generation failed');
    return res.blob();
  }

  // Preview generated code for a single file
  async previewCode(definition: ModuleDefinition, filePath: string): Promise<{ code: string; language: string }> {
    return this.request('/modules/preview', {
      method: 'POST',
      body: JSON.stringify({ definition, filePath }),
    });
  }
}

export const forgeApi = new ForgeApi();
