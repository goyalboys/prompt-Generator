export type PromptVersion = 'v1' | 'v2' | 'v3';

export interface PromptFormData {
    // Mandatory
    task: string;
    role: string;
    outputFormat: string;

    // Optional
    context: string;
    inputData: string;
    constraints: string;
    toneStyle: string;
    examples: string;

    // Toggles
    thinkStepByStep: boolean;
    qualityCheck: {
        accuracy: boolean;
        completeness: boolean;
        clarity: boolean;
        relevance: boolean;
    };
    rciLoop: boolean;

    // Meta
    version: PromptVersion;
}

export interface SavedTemplate {
    id: string;
    name: string;
    data: PromptFormData;
    createdAt: string;
}

export interface ValidationErrors {
    task?: string;
    role?: string;
    outputFormat?: string;
}

export const DEFAULT_FORM_DATA: PromptFormData = {
    task: '',
    role: '',
    outputFormat: '',
    context: '',
    inputData: '',
    constraints: '',
    toneStyle: '',
    examples: '',
    thinkStepByStep: false,
    qualityCheck: {
        accuracy: false,
        completeness: false,
        clarity: false,
        relevance: false,
    },
    rciLoop: false,
    version: 'v1',
};
