import type { PromptFormData, ValidationErrors, PromptVersion } from '../types';

interface Props {
    data: PromptFormData;
    errors: ValidationErrors;
    onChange: (data: Partial<PromptFormData>) => void;
}

export default function PromptForm({ data, errors, onChange }: Props) {
    const versions: { value: PromptVersion; label: string; desc: string }[] = [
        { value: 'v1', label: 'V1', desc: 'Simple CRITIC' },
        { value: 'v2', label: 'V2', desc: 'System Prompt' },
        { value: 'v3', label: 'V3', desc: 'Advanced Universal' },
    ];

    return (
        <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
            {/* Version Selector */}
            <div>
                <label className="form-label">Prompt Version</label>
                <div className="flex gap-2">
                    {versions.map((v) => (
                        <button
                            key={v.value}
                            type="button"
                            onClick={() => onChange({ version: v.value })}
                            className={`version-btn ${data.version === v.value ? 'version-btn-active' : 'version-btn-inactive'}`}
                        >
                            <span className="font-semibold">{v.label}</span>
                            <span className="text-xs opacity-70">{v.desc}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Mandatory Fields */}
            <fieldset className="space-y-4">
                <legend className="text-sm font-bold text-red-400 uppercase tracking-wider flex items-center gap-2 mb-2">
                    <span className="w-2 h-2 rounded-full bg-red-400 inline-block"></span>
                    Required Fields
                </legend>

                <div>
                    <label htmlFor="role" className="form-label">Role / Persona <span className="text-red-400">*</span></label>
                    <p className="form-hint">Defines the AI's expertise and perspective. A specific role like "Senior Data Scientist" produces far better answers than a generic one.</p>
                    <input
                        id="role"
                        type="text"
                        placeholder="e.g. Senior Python Developer"
                        value={data.role}
                        onChange={(e) => onChange({ role: e.target.value })}
                        className={`form-input ${errors.role ? 'form-input-error' : ''}`}
                    />
                    {errors.role && <p className="text-red-400 text-xs mt-1">{errors.role}</p>}
                </div>

                <div>
                    <label htmlFor="task" className="form-label">Task <span className="text-red-400">*</span></label>
                    <p className="form-hint">The core instruction — clearly describe what you need the AI to accomplish. Be specific to avoid vague or off-topic outputs.</p>
                    <textarea
                        id="task"
                        placeholder="Describe what you want the AI to do..."
                        value={data.task}
                        onChange={(e) => onChange({ task: e.target.value })}
                        rows={3}
                        className={`form-input ${errors.task ? 'form-input-error' : ''}`}
                    />
                    {errors.task && <p className="text-red-400 text-xs mt-1">{errors.task}</p>}
                </div>

                <div>
                    <label htmlFor="outputFormat" className="form-label">Output Format <span className="text-red-400">*</span></label>
                    <p className="form-hint">Tells the AI how to structure its response (e.g. JSON, Markdown, table). Without this, you'll get unpredictable formatting.</p>
                    <input
                        id="outputFormat"
                        type="text"
                        placeholder="e.g. JSON, Markdown, bullet list"
                        value={data.outputFormat}
                        onChange={(e) => onChange({ outputFormat: e.target.value })}
                        className={`form-input ${errors.outputFormat ? 'form-input-error' : ''}`}
                    />
                    {errors.outputFormat && <p className="text-red-400 text-xs mt-1">{errors.outputFormat}</p>}
                </div>
            </fieldset>

            {/* Optional Fields */}
            <fieldset className="space-y-4">
                <legend className="text-sm font-bold text-amber-400 uppercase tracking-wider flex items-center gap-2 mb-2">
                    <span className="w-2 h-2 rounded-full bg-amber-400 inline-block"></span>
                    Optional Fields
                </legend>

                <div>
                    <label htmlFor="context" className="form-label">Context</label>
                    <p className="form-hint">Background information that helps the AI understand the bigger picture — your project, audience, or domain.</p>
                    <textarea
                        id="context"
                        placeholder="Background info or scenario..."
                        value={data.context}
                        onChange={(e) => onChange({ context: e.target.value })}
                        rows={2}
                        className="form-input"
                    />
                </div>

                <div>
                    <label htmlFor="inputData" className="form-label">Input Data</label>
                    <p className="form-hint">Raw data, text, or examples the AI should process or reference when generating its response.</p>
                    <textarea
                        id="inputData"
                        placeholder="Data the AI should work with..."
                        value={data.inputData}
                        onChange={(e) => onChange({ inputData: e.target.value })}
                        rows={2}
                        className="form-input"
                    />
                </div>

                <div>
                    <label htmlFor="constraints" className="form-label">Constraints</label>
                    <p className="form-hint">Rules and boundaries for the AI — word limits, things to avoid, required standards. Prevents unwanted output.</p>
                    <textarea
                        id="constraints"
                        placeholder="Rules, limits, restrictions..."
                        value={data.constraints}
                        onChange={(e) => onChange({ constraints: e.target.value })}
                        rows={2}
                        className="form-input"
                    />
                </div>

                <div>
                    <label htmlFor="toneStyle" className="form-label">Tone & Style</label>
                    <p className="form-hint">Controls the voice of the response — professional, casual, academic, witty, etc. Matching tone to audience improves quality.</p>
                    <input
                        id="toneStyle"
                        type="text"
                        placeholder="e.g. Professional, Friendly, Academic"
                        value={data.toneStyle}
                        onChange={(e) => onChange({ toneStyle: e.target.value })}
                        className="form-input"
                    />
                </div>

                <div>
                    <label htmlFor="examples" className="form-label">Few-Shot Examples</label>
                    <p className="form-hint">Provide sample input/output pairs so the AI learns the exact pattern you want. This dramatically improves accuracy.</p>
                    <textarea
                        id="examples"
                        placeholder="Provide input/output examples..."
                        value={data.examples}
                        onChange={(e) => onChange({ examples: e.target.value })}
                        rows={3}
                        className="form-input"
                    />
                </div>
            </fieldset>

            {/* Toggles */}
            <fieldset className="space-y-3">
                <legend className="text-sm font-bold text-purple-400 uppercase tracking-wider flex items-center gap-2 mb-2">
                    <span className="w-2 h-2 rounded-full bg-purple-400 inline-block"></span>
                    Enhancements
                </legend>

                <div>
                    <label className="toggle-label">
                        <input
                            type="checkbox"
                            checked={data.thinkStepByStep}
                            onChange={(e) => onChange({ thinkStepByStep: e.target.checked })}
                            className="toggle-checkbox"
                        />
                        <span>Think Step-by-Step (Chain of Thought)</span>
                    </label>
                    <p className="form-hint ml-9">Forces the AI to reason through the problem before answering — reduces errors on complex tasks.</p>
                </div>

                <div>
                    <label className="toggle-label">
                        <input
                            type="checkbox"
                            checked={data.rciLoop}
                            onChange={(e) => onChange({ rciLoop: e.target.checked })}
                            className="toggle-checkbox"
                        />
                        <span>Enable RCI Loop (Review → Critique → Improve)</span>
                    </label>
                    <p className="form-hint ml-9">Instructs the AI to self-review, find weaknesses, and refine its own output for higher quality.</p>
                </div>

                <div className="mt-3">
                    <p className="text-sm font-medium text-slate-300 mb-1">Quality Checks</p>
                    <p className="form-hint mb-2">Adds a validation checklist the AI must verify against before giving its final answer.</p>
                    <div className="grid grid-cols-2 gap-2">
                        {(['accuracy', 'completeness', 'clarity', 'relevance'] as const).map((key) => (
                            <label key={key} className="toggle-label text-sm">
                                <input
                                    type="checkbox"
                                    checked={data.qualityCheck[key]}
                                    onChange={(e) =>
                                        onChange({
                                            qualityCheck: { ...data.qualityCheck, [key]: e.target.checked },
                                        })
                                    }
                                    className="toggle-checkbox"
                                />
                                <span className="capitalize">{key}</span>
                            </label>
                        ))}
                    </div>
                </div>
            </fieldset>
        </form>
    );
}
