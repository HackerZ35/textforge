import { NextResponse } from 'next/server';

// Text transformation utilities
const transformers = {
    twitter: (text) => {
        const maxTweetLength = 280;
        const sentences = text.match(/[^.!?]+[.!?]+/g) || [text];
        const threads = [];
        let currentThread = '';

        sentences.forEach((sentence) => {
            const trimmed = sentence.trim();
            if ((currentThread + ' ' + trimmed).length <= maxTweetLength) {
                currentThread += (currentThread ? ' ' : '') + trimmed;
            } else {
                if (currentThread) threads.push(currentThread);
                currentThread = trimmed;
            }
        });

        if (currentThread) threads.push(currentThread);

        return threads.map((tweet, index) =>
            threads.length > 1 ? `${index + 1}/${threads.length} ${tweet}` : tweet
        ).join('\n\n');
    },

    tiktok: (text) => {
        const maxLength = 150;
        const words = text.split(' ');
        let caption = '';

        // Extract key phrases
        for (let i = 0; i < Math.min(words.length, 20); i++) {
            if ((caption + ' ' + words[i]).length <= maxLength - 30) {
                caption += (caption ? ' ' : '') + words[i];
            } else {
                break;
            }
        }

        // Add relevant hashtags
        const commonHashtags = ['#fyp', '#viral', '#trending', '#foryou'];
        const hashtags = commonHashtags.slice(0, 3).join(' ');

        return `${caption}...\n\n${hashtags}`;
    },

    linkedin: (text) => {
        const paragraphs = text.split('\n').filter(p => p.trim());
        let formatted = '';

        // Add professional formatting
        if (paragraphs.length > 0) {
            // First paragraph as hook
            formatted += paragraphs[0].trim() + '\n\n';

            // Add remaining content with spacing
            if (paragraphs.length > 1) {
                formatted += paragraphs.slice(1).map(p => p.trim()).join('\n\n');
            }

            // Add call to action
            formatted += '\n\n---\n\nWhat are your thoughts on this? Share in the comments below! 👇';
        }

        return formatted;
    },

    bullets: (text) => {
        const sentences = text.match(/[^.!?]+[.!?]+/g) || text.split('\n');

        return sentences
            .map(s => s.trim())
            .filter(s => s.length > 0)
            .map(s => `• ${s.replace(/^[•\-*]\s*/, '')}`)
            .join('\n');
    },

    summary: (text) => {
        const sentences = text.match(/[^.!?]+[.!?]+/g) || [text];
        const maxSentences = 3;

        // Take first few sentences as summary
        const summary = sentences.slice(0, maxSentences).join(' ').trim();

        // Add word count
        const wordCount = text.split(/\s+/).length;

        return `${summary}\n\n📊 Original: ${wordCount} words`;
    },

    clean: (text) => {
        // Remove extra whitespace, fix common issues
        return text
            .replace(/\s+/g, ' ')
            .replace(/\s+([.,!?])/g, '$1')
            .replace(/([.,!?])([A-Z])/g, '$1 $2')
            .trim();
    }
};

// Analytics helper
function analyzeText(text) {
    const words = text.split(/\s+/).filter(w => w.length > 0);
    const sentences = text.match(/[^.!?]+[.!?]+/g) || [];
    const hashtags = text.match(/#\w+/g) || [];
    const mentions = text.match(/@\w+/g) || [];
    const links = text.match(/https?:\/\/[^\s]+/g) || [];

    return {
        characters: text.length,
        words: words.length,
        sentences: sentences.length,
        hashtags: hashtags.length,
        mentions: mentions.length,
        links: links.length,
        readingTime: Math.ceil(words.length / 200) // avg reading speed
    };
}

export async function POST(request) {
    try {
        const { text, format } = await request.json();

        if (!text || typeof text !== 'string') {
            return NextResponse.json(
                { error: 'Invalid text input' },
                { status: 400 }
            );
        }

        if (!format || !transformers[format]) {
            return NextResponse.json(
                { error: 'Invalid format type' },
                { status: 400 }
            );
        }

        // Transform the text
        const transformed = transformers[format](text);

        // Analyze both original and transformed text
        const originalAnalytics = analyzeText(text);
        const transformedAnalytics = analyzeText(transformed);

        return NextResponse.json({
            success: true,
            original: text,
            transformed,
            format,
            analytics: {
                original: originalAnalytics,
                transformed: transformedAnalytics
            },
            timestamp: new Date().toISOString()
        });

    } catch (error) {
        console.error('Transform error:', error);
        return NextResponse.json(
            { error: 'Failed to transform text' },
            { status: 500 }
        );
    }
}
