import { useState } from 'react';

interface Props {
    prompt: string;
    onCopy: () => void;
    onExportJson: () => void;
    onSave: (name: string) => void;
    onLoadTemplates: () => void;
    onImprove: () => void;
    onChat: () => void;
    onToggleDark: () => void;
    isDark: boolean;
}

export default function Toolbar({
    prompt,
    onCopy,
    onExportJson,
    onSave,
    onLoadTemplates,
    onImprove,
    onChat,
    onToggleDark,
    isDark,
}: Props) {
    const [showSave, setShowSave] = useState(false);
    const [templateName, setTemplateName] = useState('');
    const [copyFeedback, setCopyFeedback] = useState(false);

    const handleCopy = () => {
        onCopy();
        setCopyFeedback(true);
        setTimeout(() => setCopyFeedback(false), 2000);
    };

    const handleSave = () => {
        if (templateName.trim()) {
            onSave(templateName.trim());
            setTemplateName('');
            setShowSave(false);
        }
    };

    return (
        <div className="toolbar">
            <div className="flex flex-wrap items-center gap-2">
                {/* Copy */}
                <button
                    onClick={handleCopy}
                    disabled={!prompt}
                    className="toolbar-btn toolbar-btn-primary"
                    title="Copy to clipboard"
                >
                    {copyFeedback ? (
                        <>
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                            Copied!
                        </>
                    ) : (
                        <>
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                            Copy
                        </>
                    )}
                </button>

                {/* Export JSON */}
                <button
                    onClick={onExportJson}
                    disabled={!prompt}
                    className="toolbar-btn toolbar-btn-secondary"
                    title="Export as JSON"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                    Export
                </button>

                {/* Save */}
                <button
                    onClick={() => setShowSave(!showSave)}
                    disabled={!prompt}
                    className="toolbar-btn toolbar-btn-secondary"
                    title="Save as template"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" /></svg>
                    Save
                </button>

                {/* Load Templates */}
                <button
                    onClick={onLoadTemplates}
                    className="toolbar-btn toolbar-btn-secondary"
                    title="Load saved template"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" /></svg>
                    Templates
                </button>

                {/* AI Improve */}
                <button
                    onClick={onImprove}
                    disabled={!prompt}
                    className="toolbar-btn toolbar-btn-accent"
                    title="AI Improve"
                >
                    Chat Refine
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                    
                </button>

                {/* Send to Chat */}
                <button
                    onClick={onChat}
                    disabled={!prompt}
                    className="toolbar-btn toolbar-btn-chat"
                    title="Refine with Gemini Chat"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
                    
                    AI Improve
                </button>
            </div>

            {/* Dark Mode Toggle */}
            <button
                onClick={onToggleDark}
                className="toolbar-btn toolbar-btn-ghost ml-auto"
                title="Toggle dark mode"
            >
                {isDark ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                ) : (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
                )}
            </button>

            {/* Save Template Inline Form */}
            {showSave && (
                <div className="save-inline">
                    <input
                        type="text"
                        placeholder="Template name..."
                        value={templateName}
                        onChange={(e) => setTemplateName(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSave()}
                        className="form-input text-sm flex-1"
                        autoFocus
                    />
                    <button onClick={handleSave} className="toolbar-btn toolbar-btn-primary text-sm">
                        Save
                    </button>
                    <button onClick={() => setShowSave(false)} className="toolbar-btn toolbar-btn-ghost text-sm">
                        Cancel
                    </button>
                </div>
            )}
        </div>
    );
}
