import type { SavedTemplate } from '../types';

interface Props {
    templates: SavedTemplate[];
    onSelect: (template: SavedTemplate) => void;
    onDelete: (id: string) => void;
    onClose: () => void;
}

export default function TemplateModal({ templates, onSelect, onDelete, onClose }: Props) {
    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-white">Saved Templates</h2>
                    <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {templates.length === 0 ? (
                    <div className="text-center py-12 text-slate-500">
                        <svg className="w-12 h-12 mx-auto mb-3 opacity-30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                        </svg>
                        <p className="font-medium">No templates saved yet</p>
                        <p className="text-sm mt-1 opacity-60">Generate a prompt and save it as a template</p>
                    </div>
                ) : (
                    <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
                        {templates.map((t) => (
                            <div key={t.id} className="template-card">
                                <div className="flex-1 min-w-0">
                                    <h3 className="font-semibold text-white truncate">{t.name}</h3>
                                    <div className="flex items-center gap-3 mt-1 text-xs text-slate-400">
                                        <span className="inline-flex items-center gap-1">
                                            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                                            {t.data.version.toUpperCase()}
                                        </span>
                                        <span>{new Date(t.createdAt).toLocaleDateString()}</span>
                                        <span className="truncate max-w-[180px]">{t.data.role || 'No role'}</span>
                                    </div>
                                </div>
                                <div className="flex gap-2 shrink-0">
                                    <button
                                        onClick={() => onSelect(t)}
                                        className="toolbar-btn toolbar-btn-primary text-xs"
                                    >
                                        Load
                                    </button>
                                    <button
                                        onClick={() => onDelete(t.id)}
                                        className="toolbar-btn toolbar-btn-ghost text-xs text-red-400 hover:text-red-300"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
