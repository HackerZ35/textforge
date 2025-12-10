'use client';

import { useState } from 'react';

export default function OutputDisplay({ result, onCopy, onReset }) {
    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {
        await onCopy();
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    if (!result) return null;

    return (
        <div className="w-full space-y-4 animate-fade-in">
            <div className="glass-card p-6">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold gradient-text flex items-center gap-2">
                        <span>✨</span> Transformed Text
                    </h3>
                    <span className="badge capitalize">{result.format}</span>
                </div>

                <div className="bg-gray-900 rounded-lg p-6 border border-gray-700">
                    <pre className="whitespace-pre-wrap font-mono text-sm sm:text-base leading-relaxed text-gray-100">
                        {result.transformed}
                    </pre>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 mt-4">
                    <button
                        onClick={handleCopy}
                        className={`btn-primary flex-1 flex items-center justify-center gap-2 ${copied ? 'bg-green-600' : ''
                            }`}
                    >
                        {copied ? (
                            <>
                                <span>✓</span> Copied!
                            </>
                        ) : (
                            <>
                                <span>📋</span> Copy to Clipboard
                            </>
                        )}
                    </button>

                    <button
                        onClick={onReset}
                        className="btn-secondary flex items-center justify-center gap-2"
                    >
                        <span>🔄</span> Transform Again
                    </button>
                </div>
            </div>

            {/* Original Text Preview */}
            <details className="glass-card p-6 cursor-pointer">
                <summary className="font-semibold text-gray-300 hover:text-white transition-colors">
                    View Original Text
                </summary>
                <div className="mt-4 bg-gray-900 rounded-lg p-4 border border-gray-700">
                    <pre className="whitespace-pre-wrap font-mono text-sm text-gray-400">
                        {result.original}
                    </pre>
                </div>
            </details>
        </div>
    );
}
