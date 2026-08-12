import { useRef, useEffect } from 'react';

interface Props {
    prompt: string;
}

export default function LivePreview({ prompt }: Props) {
    const preRef = useRef<HTMLPreElement>(null);

    useEffect(() => {
        if (preRef.current) {
            preRef.current.scrollTop = preRef.current.scrollHeight;
        }
    }, [prompt]);

    if (!prompt) {
        return (
            <div className="h-full flex flex-col items-center justify-center text-slate-500 gap-4 p-8">
                <svg className="w-16 h-16 opacity-30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <div className="text-center">
                    <p className="text-lg font-medium">No preview yet</p>
                    <p className="text-sm mt-1 opacity-60">Fill in the required fields to see your generated prompt</p>
                </div>
            </div>
        );
    }

    const highlightedPrompt = prompt
        .replace(
            /^(#{1,3}\s.*|^\[.*?\]|\={3,}.*)/gm,
            '<span class="text-cyan-400 font-bold">$&</span>'
        )
        .replace(
            /^(Step \d+.*)/gm,
            '<span class="text-amber-400">$&</span>'
        )
        .replace(
            /^(\s*-\s.*)/gm,
            '<span class="text-emerald-400">$&</span>'
        )
        .replace(
            /^(\s*\d+\.\s.*)/gm,
            '<span class="text-purple-300">$&</span>'
        );

    return (
        <pre
            ref={preRef}
            className="preview-content"
            dangerouslySetInnerHTML={{ __html: highlightedPrompt }}
        />
    );
}
