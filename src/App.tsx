import { useState, useMemo, useCallback, useEffect } from 'react';
import type { PromptFormData, ValidationErrors, SavedTemplate } from './types';
import { DEFAULT_FORM_DATA } from './types';
import { generatePrompt, improvePrompt, exportAsJson } from './utils/promptBuilder';
import { saveTemplate, loadTemplates, deleteTemplate } from './utils/storage';
import PromptForm from './components/PromptForm';
import LivePreview from './components/LivePreview';
import Toolbar from './components/Toolbar';
import TemplateModal from './components/TemplateModal';
import ChatPanel from './components/ChatPanel';

export default function App() {
  const [formData, setFormData] = useState<PromptFormData>(DEFAULT_FORM_DATA);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [isDark, setIsDark] = useState(true);
  const [showTemplates, setShowTemplates] = useState(false);
  const [templates, setTemplates] = useState<SavedTemplate[]>([]);
  const [improvedPrompt, setImprovedPrompt] = useState<string | null>(null);
  const [showChat, setShowChat] = useState(false);

  // Apply dark mode
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  // Generate prompt from form data
  const generatedPrompt = useMemo(() => generatePrompt(formData), [formData]);

  // The displayed prompt — either improved or generated
  const displayPrompt = improvedPrompt ?? generatedPrompt;

  // Clear improved prompt when form changes
  useEffect(() => {
    setImprovedPrompt(null);
  }, [generatedPrompt]);

  const handleFormChange = useCallback((partial: Partial<PromptFormData>) => {
    setFormData((prev) => ({ ...prev, ...partial }));
    // Clear errors for changed fields
    setErrors((prev) => {
      const next = { ...prev };
      Object.keys(partial).forEach((key) => {
        delete next[key as keyof ValidationErrors];
      });
      return next;
    });
  }, []);

  const validate = (): boolean => {
    const e: ValidationErrors = {};
    if (!formData.task.trim()) e.task = 'Task is required';
    if (!formData.role.trim()) e.role = 'Role is required';
    if (!formData.outputFormat.trim()) e.outputFormat = 'Output format is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleCopy = () => {
    if (!displayPrompt) return;
    navigator.clipboard.writeText(displayPrompt);
  };

  const handleExportJson = () => {
    if (!displayPrompt) return;
    const json = exportAsJson(formData, displayPrompt);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `prompt-${formData.version}-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSave = (name: string) => {
    if (!validate()) return;
    saveTemplate(name, formData);
  };

  const handleLoadTemplates = () => {
    setTemplates(loadTemplates());
    setShowTemplates(true);
  };

  const handleSelectTemplate = (template: SavedTemplate) => {
    setFormData(template.data);
    setShowTemplates(false);
  };

  const handleDeleteTemplate = (id: string) => {
    deleteTemplate(id);
    setTemplates(loadTemplates());
  };

  const handleImprove = () => {
    if (!displayPrompt) return;
    const improved = improvePrompt(displayPrompt);
    setImprovedPrompt(improved);
  };

  const handleUseFinalPrompt = (finalPrompt: string) => {
    setImprovedPrompt(finalPrompt);
    setShowChat(false);
  };

  return (
    <div className="app-shell">
      {/* Header */}
      <header className="app-header">
        <div className="flex items-center gap-3">
          <div className="header-icon">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-bold text-white tracking-tight">Prompt Generator</h1>
            <p className="text-xs text-slate-400">Build high-quality AI prompts with structured frameworks</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="version-badge">{formData.version.toUpperCase()}</span>
          {improvedPrompt && (
            <span className="improved-badge">✨ Enhanced</span>
          )}
        </div>
      </header>

      {/* Toolbar */}
      <Toolbar
        prompt={displayPrompt}
        onCopy={handleCopy}
        onExportJson={handleExportJson}
        onSave={handleSave}
        onLoadTemplates={handleLoadTemplates}
        onImprove={handleImprove}
        onChat={() => setShowChat(true)}
        onToggleDark={() => setIsDark(!isDark)}
        isDark={isDark}
      />

      {/* Main Content */}
      <main className="app-main">
        {/* Left Panel - Form */}
        <section className="form-panel">
          <PromptForm data={formData} errors={errors} onChange={handleFormChange} />
        </section>

        {/* Right Panel - Preview */}
        <section className="preview-panel">
          <div className="preview-header">
            <h2 className="text-sm font-bold text-slate-300 uppercase tracking-wider">Live Preview</h2>
            {displayPrompt && (
              <span className="text-xs text-slate-500">{displayPrompt.length} chars</span>
            )}
          </div>
          <LivePreview prompt={displayPrompt} />
        </section>
      </main>

      {/* Template Modal */}
      {showTemplates && (
        <TemplateModal
          templates={templates}
          onSelect={handleSelectTemplate}
          onDelete={handleDeleteTemplate}
          onClose={() => setShowTemplates(false)}
        />
      )}

      {/* Chat Panel */}
      {showChat && (
        <ChatPanel
          prompt={displayPrompt}
          onClose={() => setShowChat(false)}
          onUseFinalPrompt={handleUseFinalPrompt}
        />
      )}
    </div>
  );
}
