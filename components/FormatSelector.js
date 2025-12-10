'use client';

export default function FormatSelector({ selectedFormat, onFormatChange }) {
    const formats = [
        {
            id: 'twitter',
            name: 'Twitter Thread',
            icon: '🐦',
            description: 'Auto-split into tweets',
            color: 'from-blue-500 to-cyan-500'
        },
        {
            id: 'tiktok',
            name: 'TikTok Caption',
            icon: '🎵',
            description: 'Short & catchy with hashtags',
            color: 'from-pink-500 to-rose-500'
        },
        {
            id: 'linkedin',
            name: 'LinkedIn Post',
            icon: '💼',
            description: 'Professional formatting',
            color: 'from-blue-600 to-indigo-600'
        },
        {
            id: 'bullets',
            name: 'Bullet Points',
            icon: '📝',
            description: 'Clean bullet list',
            color: 'from-purple-500 to-violet-500'
        },
        {
            id: 'summary',
            name: 'Summary',
            icon: '📊',
            description: 'Quick overview',
            color: 'from-emerald-500 to-teal-500'
        },
        {
            id: 'clean',
            name: 'Clean Text',
            icon: '✨',
            description: 'Remove extra spaces',
            color: 'from-amber-500 to-orange-500'
        }
    ];

    return (
        <div className="w-full">
            <label className="block text-sm font-semibold mb-3 text-gray-300">
                Select Output Format
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {formats.map((format) => (
                    <button
                        key={format.id}
                        onClick={() => onFormatChange(format.id)}
                        className={`
              glass-card-hover p-4 text-left transition-all duration-300
              ${selectedFormat === format.id
                                ? 'ring-2 ring-blue-500 bg-gradient-to-br ' + format.color + ' bg-opacity-10'
                                : ''
                            }
            `}
                    >
                        <div className="text-3xl mb-2">{format.icon}</div>
                        <div className="font-semibold text-sm mb-1 text-white">
                            {format.name}
                        </div>
                        <div className="text-xs text-gray-400">
                            {format.description}
                        </div>
                    </button>
                ))}
            </div>
        </div>
    );
}
