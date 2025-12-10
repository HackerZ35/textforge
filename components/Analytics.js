'use client';

export default function Analytics({ data }) {
    if (!data) return null;

    const { original, transformed } = data;

    const stats = [
        {
            label: 'Characters',
            original: original.characters,
            transformed: transformed.characters,
            icon: '📝'
        },
        {
            label: 'Words',
            original: original.words,
            transformed: transformed.words,
            icon: '📖'
        },
        {
            label: 'Sentences',
            original: original.sentences,
            transformed: transformed.sentences,
            icon: '💬'
        },
        {
            label: 'Reading Time',
            original: `${original.readingTime}m`,
            transformed: `${transformed.readingTime}m`,
            icon: '⏱️'
        }
    ];

    return (
        <div className="w-full glass-card p-6 animate-fade-in">
            <h3 className="text-lg font-semibold mb-4 gradient-text flex items-center gap-2">
                <span>📊</span> Text Analytics
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {stats.map((stat, index) => (
                    <div key={index} className="text-center">
                        <div className="text-2xl mb-2">{stat.icon}</div>
                        <div className="text-xs text-gray-400 mb-1">{stat.label}</div>
                        <div className="flex items-center justify-center gap-2">
                            <span className="text-sm text-gray-500 line-through">
                                {stat.original}
                            </span>
                            <span className="text-lg font-bold gradient-text">
                                {stat.transformed}
                            </span>
                        </div>
                    </div>
                ))}
            </div>

            {transformed.hashtags > 0 && (
                <div className="mt-4 pt-4 border-t border-gray-700">
                    <div className="flex flex-wrap gap-3 text-sm">
                        <span className="text-gray-400">
                            🏷️ Hashtags: <span className="text-blue-400 font-semibold">{transformed.hashtags}</span>
                        </span>
                        {transformed.mentions > 0 && (
                            <span className="text-gray-400">
                                @ Mentions: <span className="text-purple-400 font-semibold">{transformed.mentions}</span>
                            </span>
                        )}
                        {transformed.links > 0 && (
                            <span className="text-gray-400">
                                🔗 Links: <span className="text-green-400 font-semibold">{transformed.links}</span>
                            </span>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
