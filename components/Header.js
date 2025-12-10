'use client';

import { useState } from 'react';

export default function Header() {
    const [showInfo, setShowInfo] = useState(false);

    return (
        <header className="w-full py-6 px-4 sm:px-6 lg:px-8 animate-fade-in">
            <div className="max-w-7xl mx-auto">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center animate-pulse-glow">
                            <span className="text-2xl">⚡</span>
                        </div>
                        <div>
                            <h1 className="text-2xl sm:text-3xl font-bold gradient-text">
                                TextForge
                            </h1>
                            <p className="text-xs sm:text-sm text-gray-400">
                                Transform text for any platform
                            </p>
                        </div>
                    </div>

                    <button
                        onClick={() => setShowInfo(!showInfo)}
                        className="btn-secondary text-sm px-4 py-2"
                    >
                        About
                    </button>
                </div>

                {showInfo && (
                    <div className="mt-6 glass-card p-6 animate-fade-in">
                        <h3 className="text-lg font-semibold mb-3 gradient-text">
                            About TextForge
                        </h3>
                        <p className="text-gray-300 mb-4 leading-relaxed">
                            TextForge transforms your messy input text into clean, formatted content
                            optimized for social media platforms. Whether you're creating Twitter threads,
                            TikTok captions, or LinkedIn posts, we've got you covered.
                        </p>
                        <div className="flex flex-wrap gap-2">
                            <span className="badge">Free Forever</span>
                            <span className="badge">No Sign-up Required</span>
                            <span className="badge">Privacy First</span>
                        </div>
                    </div>
                )}
            </div>
        </header>
    );
}
