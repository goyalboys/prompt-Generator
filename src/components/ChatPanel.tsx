import { useState, useRef, useEffect } from 'react';
import type { ChatMessage } from '../utils/gemini';
import { sendToGemini, extractFinalPrompt } from '../utils/gemini';

interface Props {
    prompt: string;
    onClose: () => void;
    onUseFinalPrompt: (finalPrompt: string) => void;
}

export default function ChatPanel({ prompt, onClose, onUseFinalPrompt }: Props) {
    const [apiKey, setApiKey] = useState(() => localStorage.getItem('gemini-api-key') || '');
    const [messages, setMessages] = useState<{ role: 'user' | 'model'; text: string }[]>([]);
    const [history, setHistory] = useState<ChatMessage[]>([]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [started, setStarted] = useState(false);
    const [finalPrompt, setFinalPrompt] = useState<string | null>(null);
    const bottomRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLTextAreaElement>(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, loading]);

    // Save API key whenever it changes
    const handleApiKeyChange = (key: string) => {
        setApiKey(key);
        localStorage.setItem('gemini-api-key', key);
    };

    const sendMessage = async (text: string, newHistory: ChatMessage[]) => {
        setLoading(true);
        setError('');
        try {
            const reply = await sendToGemini(apiKey, newHistory);
            const modelMsg: ChatMessage = { role: 'model', parts: [{ text: reply }] };
            setHistory((h) => [...h, modelMsg]);
            setMessages((m) => [...m, { role: 'model', text: reply }]);

            // Check if the model produced a final prompt
            const extracted = extractFinalPrompt(reply);
            if (extracted) {
                setFinalPrompt(extracted);
            }
        } catch (err: unknown) {
            setError(err instanceof Error ? err.message : 'Failed to call Gemini API');
        } finally {
            setLoading(false);
            setTimeout(() => inputRef.current?.focus(), 100);
        }
    };

    const handleStart = async () => {
        if (!apiKey.trim()) {
            setError('Please enter your Gemini API key');
            return;
        }
        if (!prompt.trim()) {
            setError('No prompt to analyze. Please generate a prompt first.');
            return;
        }

        setStarted(true);
        const userText = `Please analyze and help me refine this prompt:\n\n${prompt}`;
        const userMsg: ChatMessage = { role: 'user', parts: [{ text: userText }] };
        const newHistory = [userMsg];
        setHistory(newHistory);
        setMessages([{ role: 'user', text: userText }]);

        await sendMessage(userText, newHistory);
    };

    const handleSend = async () => {
        const text = input.trim();
        if (!text || loading) return;

        setInput('');
        const userMsg: ChatMessage = { role: 'user', parts: [{ text }] };
        const newHistory = [...history, userMsg];
        setHistory(newHistory);
        setMessages((m) => [...m, { role: 'user', text }]);

        await sendMessage(text, newHistory);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <div className="chat-overlay">
            <div className="chat-panel">
                {/* Header */}
                <div className="chat-header">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center">
                            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                            </svg>
                        </div>
                        <div>
                            <h3 className="text-sm font-bold text-white">AI Prompt Refiner</h3>
                            <p className="text-xs text-slate-400">Powered by Gemini</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* API Key input (shown before start) */}
                {!started && (
                    <div className="chat-setup">
                        {/* <div>
                            <label className="form-label">Gemini API Key</label>
                            <p className="form-hint">Your key is stored locally and never sent to any server other than Google's API.</p>
                            <input
                                type="password"
                                placeholder="AIza..."
                                value={apiKey}
                                onChange={(e) => handleApiKeyChange(e.target.value)}
                                className="form-input text-sm"
                            />
                        </div> */}
                        <div className="chat-info-box">
                            <p className="text-sm font-medium text-cyan-300 mb-1">How it works</p>
                            <ol className="text-xs text-slate-400 space-y-1 list-decimal list-inside">
                                <li>Your generated prompt is sent to Gemini for analysis</li>
                                <li>Gemini asks clarifying questions to improve it</li>
                                <li>You answer the questions in the chat</li>
                                <li>Gemini produces a final, refined prompt you can use</li>
                            </ol>
                        </div>
                        <button
                            onClick={handleStart}
                            disabled={!apiKey.trim() || !prompt.trim()}
                            className="toolbar-btn toolbar-btn-primary w-full justify-center py-2.5"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                            Send Prompt for Refinement
                        </button>
                    </div>
                )}

                {/* Chat Messages */}
                {started && (
                    <>
                        <div className="chat-messages">
                            {messages.map((msg, i) => (
                                <div key={i} className={`chat-bubble ${msg.role === 'user' ? 'chat-bubble-user' : 'chat-bubble-model'}`}>
                                    <div className="chat-bubble-label">
                                        {msg.role === 'user' ? 'You' : 'Gemini'}
                                    </div>
                                    <div className="chat-bubble-text">{msg.text}</div>
                                </div>
                            ))}

                            {loading && (
                                <div className="chat-bubble chat-bubble-model">
                                    <div className="chat-bubble-label">Gemini</div>
                                    <div className="chat-typing">
                                        <span></span><span></span><span></span>
                                    </div>
                                </div>
                            )}

                            {finalPrompt && !loading && (
                                <div className="chat-final-box">
                                    <p className="text-sm font-semibold text-emerald-400 mb-2">✅ Final prompt ready!</p>
                                    <button
                                        onClick={() => onUseFinalPrompt(finalPrompt)}
                                        className="toolbar-btn toolbar-btn-primary w-full justify-center py-2"
                                    >
                                        Use This Prompt
                                    </button>
                                </div>
                            )}

                            <div ref={bottomRef} />
                        </div>

                        {/* Input */}
                        <div className="chat-input-bar">
                            <textarea
                                ref={inputRef}
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={handleKeyDown}
                                placeholder="Type your answer..."
                                rows={1}
                                className="chat-input"
                                disabled={loading}
                            />
                            <button
                                onClick={handleSend}
                                disabled={!input.trim() || loading}
                                className="chat-send-btn"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                                </svg>
                            </button>
                        </div>
                    </>
                )}

                {/* Error */}
                {error && (
                    <div className="chat-error">
                        <p>{error}</p>
                        <button onClick={() => setError('')} className="text-red-300 underline text-xs mt-1">Dismiss</button>
                    </div>
                )}
            </div>
        </div>
    );
}
