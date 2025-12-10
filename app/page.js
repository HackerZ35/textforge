'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import FormatSelector from '@/components/FormatSelector';
import Analytics from '@/components/Analytics';
import OutputDisplay from '@/components/OutputDisplay';

export default function Home() {
  const [inputText, setInputText] = useState('');
  const [selectedFormat, setSelectedFormat] = useState('twitter');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleTransform = async () => {
    if (!inputText.trim()) {
      setError('Please enter some text to transform');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/transform', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          text: inputText,
          format: selectedFormat,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to transform text');
      }

      setResult(data);

      // Store in session storage for history
      const history = JSON.parse(sessionStorage.getItem('textforge_history') || '[]');
      history.unshift({
        ...data,
        id: Date.now(),
      });
      sessionStorage.setItem('textforge_history', JSON.stringify(history.slice(0, 10)));

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    if (result?.transformed) {
      await navigator.clipboard.writeText(result.transformed);
    }
  };

  const handleReset = () => {
    setResult(null);
    setError(null);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      handleTransform();
    }
  };

  return (
    <div className="min-h-screen">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {!result ? (
          <div className="space-y-8">
            {/* Hero Section */}
            <div className="text-center space-y-4 animate-fade-in">
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold gradient-text leading-tight">
                Transform Your Text
                <br />
                <span className="text-3xl sm:text-4xl lg:text-5xl">
                  For Any Platform
                </span>
              </h2>
              <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto">
                Paste your messy text and instantly format it for Twitter, TikTok,
                LinkedIn, or any social platform. No sign-up required.
              </p>
            </div>

            {/* Input Section */}
            <div className="glass-card p-6 sm:p-8 space-y-6 animate-slide-in">
              <div>
                <label htmlFor="input-text" className="block text-sm font-semibold mb-3 text-gray-300">
                  Your Text
                </label>
                <textarea
                  id="input-text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyDown={handleKeyPress}
                  placeholder="Paste your text here... (Ctrl/Cmd + Enter to transform)"
                  className="textarea-field w-full"
                  rows={10}
                />
                <div className="flex items-center justify-between mt-2">
                  <span className="text-sm text-gray-500">
                    {inputText.length} characters • {inputText.split(/\s+/).filter(w => w).length} words
                  </span>
                  {inputText && (
                    <button
                      onClick={() => setInputText('')}
                      className="text-sm text-gray-400 hover:text-white transition-colors"
                    >
                      Clear
                    </button>
                  )}
                </div>
              </div>

              <FormatSelector
                selectedFormat={selectedFormat}
                onFormatChange={setSelectedFormat}
              />

              {error && (
                <div className="bg-red-500 bg-opacity-10 border border-red-500 rounded-lg p-4 text-red-400 animate-fade-in">
                  <span className="font-semibold">Error:</span> {error}
                </div>
              )}

              <button
                onClick={handleTransform}
                disabled={loading || !inputText.trim()}
                className="btn-primary w-full py-4 text-lg font-bold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
              >
                {loading ? (
                  <>
                    <div className="spinner"></div>
                    Transforming...
                  </>
                ) : (
                  <>
                    <span>⚡</span>
                    Transform Text
                  </>
                )}
              </button>

              <p className="text-center text-sm text-gray-500">
                Press <kbd className="px-2 py-1 bg-gray-800 rounded border border-gray-700">Ctrl</kbd> +
                <kbd className="px-2 py-1 bg-gray-800 rounded border border-gray-700 ml-1">Enter</kbd> to transform
              </p>
            </div>

            {/* Features Section */}
            <div className="grid sm:grid-cols-3 gap-4 sm:gap-6 mt-12">
              <div className="glass-card p-6 text-center animate-fade-in">
                <div className="text-4xl mb-3">🚀</div>
                <h3 className="font-semibold text-lg mb-2 text-white">Lightning Fast</h3>
                <p className="text-sm text-gray-400">
                  Transform your text in milliseconds with our optimized algorithms
                </p>
              </div>

              <div className="glass-card p-6 text-center animate-fade-in" style={{ animationDelay: '0.1s' }}>
                <div className="text-4xl mb-3">🔒</div>
                <h3 className="font-semibold text-lg mb-2 text-white">Privacy First</h3>
                <p className="text-sm text-gray-400">
                  Your text is processed securely and never stored on our servers
                </p>
              </div>

              <div className="glass-card p-6 text-center animate-fade-in" style={{ animationDelay: '0.2s' }}>
                <div className="text-4xl mb-3">💎</div>
                <h3 className="font-semibold text-lg mb-2 text-white">100% Free</h3>
                <p className="text-sm text-gray-400">
                  No hidden costs, no sign-up required. Transform unlimited text
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <OutputDisplay
              result={result}
              onCopy={handleCopy}
              onReset={handleReset}
            />

            {result.analytics && (
              <Analytics data={result.analytics} />
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-16 py-8 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-gray-500 text-sm">
            <p className="mb-2">
              Made with <span className="text-red-500">❤️</span> by TextForge
            </p>
            <p className="text-xs">
              Transform your text for Twitter, TikTok, LinkedIn, and more • Free Forever
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
