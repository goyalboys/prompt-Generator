import type { SavedTemplate, PromptFormData } from '../types';

const STORAGE_KEY = 'prompt-generator-templates';

export function saveTemplate(name: string, data: PromptFormData): SavedTemplate {
    const templates = loadTemplates();
    const template: SavedTemplate = {
        id: crypto.randomUUID(),
        name,
        data,
        createdAt: new Date().toISOString(),
    };
    templates.push(template);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(templates));
    return template;
}

export function loadTemplates(): SavedTemplate[] {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : [];
    } catch {
        return [];
    }
}

export function deleteTemplate(id: string): void {
    const templates = loadTemplates().filter((t) => t.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(templates));
}
