import type { PromptFormData, PromptVersion } from '../types';

function buildV1(data: PromptFormData): string {
    const sections: string[] = [];

    sections.push(`## Role\nYou are ${data.role}.`);
    sections.push(`## Task\n${data.task}`);

    if (data.context) sections.push(`## Context\n${data.context}`);
    if (data.inputData) sections.push(`## Input Data\n${data.inputData}`);
    if (data.constraints) sections.push(`## Constraints\n${data.constraints}`);
    if (data.toneStyle) sections.push(`## Tone & Style\n${data.toneStyle}`);
    if (data.examples) sections.push(`## Examples\n${data.examples}`);

    sections.push(`## Output Format\n${data.outputFormat}`);

    if (data.thinkStepByStep) {
        sections.push(`## Instruction\nThink step-by-step before providing your answer.`);
    }

    const checks = Object.entries(data.qualityCheck)
        .filter(([, v]) => v)
        .map(([k]) => `- ${k.charAt(0).toUpperCase() + k.slice(1)}`);
    if (checks.length > 0) {
        sections.push(`## Quality Checklist\nBefore finalizing, ensure:\n${checks.join('\n')}`);
    }

    return sections.join('\n\n');
}

function buildV2(data: PromptFormData): string {
    const sections: string[] = [];

    sections.push(`[SYSTEM]\nYou are ${data.role}. Follow the instructions below precisely.`);

    if (data.context) sections.push(`[CONTEXT]\n${data.context}`);

    sections.push(`[TASK]\n${data.task}`);

    if (data.inputData) sections.push(`[INPUT]\n${data.inputData}`);

    if (data.constraints) sections.push(`[CONSTRAINTS]\n${data.constraints}`);

    if (data.toneStyle) sections.push(`[TONE]\n${data.toneStyle}`);

    if (data.examples) sections.push(`[EXAMPLES]\n${data.examples}`);

    sections.push(`[OUTPUT FORMAT]\n${data.outputFormat}`);

    if (data.thinkStepByStep) {
        sections.push(`[CHAIN OF THOUGHT]\nThink step-by-step. Show your reasoning before providing the final answer.`);
    }

    const checks = Object.entries(data.qualityCheck)
        .filter(([, v]) => v)
        .map(([k]) => `- ${k.charAt(0).toUpperCase() + k.slice(1)}`);
    if (checks.length > 0) {
        sections.push(`[QUALITY CHECK]\nValidate your response against:\n${checks.join('\n')}`);
    }

    return sections.join('\n\n');
}

function buildV3(data: PromptFormData): string {
    const sections: string[] = [];

    sections.push(`================ ADVANCED UNIVERSAL PROMPT ================`);

    sections.push(`[PERSONA]\nYou are ${data.role}.\nEmbody this persona fully — adopt the expertise, vocabulary, and decision-making style of this role.`);

    if (data.context) sections.push(`[CONTEXT & BACKGROUND]\n${data.context}`);

    sections.push(`[OBJECTIVE]\n${data.task}`);

    sections.push(`[EXECUTION PLAN]\nApproach this task systematically:\n1. Analyze the requirements thoroughly\n2. Plan your approach before starting\n3. Execute with precision\n4. Review and refine your output`);

    if (data.inputData) sections.push(`[INPUT DATA]\n${data.inputData}`);

    if (data.constraints) sections.push(`[CONSTRAINTS & BOUNDARIES]\n${data.constraints}`);

    if (data.toneStyle) sections.push(`[TONE & STYLE]\n${data.toneStyle}`);

    if (data.examples) sections.push(`[FEW-SHOT EXAMPLES]\n${data.examples}`);

    sections.push(`[OUTPUT FORMAT]\n${data.outputFormat}`);

    if (data.thinkStepByStep) {
        sections.push(`[CHAIN OF THOUGHT]\nIMPORTANT: Think step-by-step.\n- Break the problem into sub-problems\n- Solve each sub-problem independently\n- Synthesize the sub-solutions into a coherent final answer\n- Show your reasoning process`);
    }

    const checks = Object.entries(data.qualityCheck)
        .filter(([, v]) => v)
        .map(([k]) => `- ${k.charAt(0).toUpperCase() + k.slice(1)}`);
    if (checks.length > 0) {
        sections.push(`[QUALITY ASSURANCE]\nBefore finalizing, validate against:\n${checks.join('\n')}`);
    }

    if (data.rciLoop) {
        sections.push(`[RCI LOOP — SELF-IMPROVEMENT]\nAfter generating your initial response, perform:\n\nStep 1 — REVIEW: Re-read your output critically.\nStep 2 — CRITIQUE: Identify weaknesses, missing points, or inaccuracies.\nStep 3 — IMPROVE: Revise and enhance the output.\n\nRepeat this loop once more for optimal quality.\nPresent only the final improved version.`);
    }

    sections.push(`================================================================`);

    return sections.join('\n\n');
}

const builders: Record<PromptVersion, (data: PromptFormData) => string> = {
    v1: buildV1,
    v2: buildV2,
    v3: buildV3,
};

export function generatePrompt(data: PromptFormData): string {
    if (!data.task || !data.role || !data.outputFormat) return '';
    return builders[data.version](data);
}

export function improvePrompt(prompt: string): string {
    if (!prompt) return prompt;

    let improved = prompt;

    // Add specificity reminders
    if (!improved.includes('specific')) {
        improved += '\n\n[ENHANCEMENT — SPECIFICITY]\nBe as specific and detailed as possible. Avoid vague or generic statements.';
    }

    // Add formatting improvements
    if (!improved.includes('formatting') && !improved.includes('markdown')) {
        improved += '\n\n[ENHANCEMENT — FORMATTING]\nUse clear formatting: headings, bullet points, numbered lists, and code blocks where appropriate.';
    }

    // Add error handling
    if (!improved.includes('edge case') && !improved.includes('error')) {
        improved += '\n\n[ENHANCEMENT — EDGE CASES]\nConsider and address potential edge cases, limitations, and error scenarios in your response.';
    }

    // Add audience awareness
    if (!improved.includes('audience')) {
        improved += '\n\n[ENHANCEMENT — AUDIENCE]\nTailor the response to the intended audience, ensuring the language and complexity level are appropriate.';
    }


    return improved;
}

export function exportAsJson(data: PromptFormData, generatedPrompt: string): string {
    return JSON.stringify({ formData: data, generatedPrompt, exportedAt: new Date().toISOString() }, null, 2);
}
