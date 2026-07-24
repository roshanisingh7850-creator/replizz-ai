class SimpleTokenizer {
    private static readonly TOKENS_PER_WORD = 1.3; // Average tokens per word for GPT models
    
    static countTokens(text: string): number {
        // Split by whitespace and common punctuation
        const words = text.split(/\s+/).filter(word => word.length > 0);
        const punctuationCount = (text.match(/[.,!?;:(){}[\]"'`]/g) || []).length;
        
        // Estimate tokens: words + punctuation, with some adjustment
        return Math.ceil(words.length * this.TOKENS_PER_WORD + punctuationCount * 0.5);
    }
    
    static sliceByTokens(text: string, maxTokens: number): string {
        const words = text.split(/(\s+)/); // Keep whitespace
        let currentTokens = 0;
        let result = '';
        
        for (const word of words) {
            const wordTokens = word.trim() ? 
                Math.ceil(word.length * this.TOKENS_PER_WORD / 4) : 0;
            
            if (currentTokens + wordTokens > maxTokens && result.length > 0) {
                break;
            }
            
            result += word;
            currentTokens += wordTokens;
        }
        
        return result;
    }
}

// Alternative implementations using the more accurate tokenizer
export async function chunkText(text: string, maxTokens: number = 7000): Promise<string[]> {
    const chunks: string[] = [];
    let remaining = text;
    
    while (remaining.length > 0) {
        const chunk = SimpleTokenizer.sliceByTokens(remaining, maxTokens);
        if (chunk.length === 0) break; // Safety check
        
        chunks.push(chunk);
        remaining = remaining.slice(chunk.length);
    }
    
    return chunks;
}

export function buildContextFromMatches(
    matches: {
        metadata?: { content?: string };
        score?: number;
    }[],
    {
        maxTokens = 500,
        minScore = 0.8,
        maxChunks = 5,
    }: {
        maxTokens?: number;
        minScore?: number;
        maxChunks?: number;
    } = {}
): string {
    const selectedChunks: string[] = [];
    let tokenCount = 0;

    const sorted = matches
        .filter(m => (m.score ?? 0) >= minScore)
        .sort((a, b) => (b.score ?? 0) - (a.score ?? 0));

    for (const match of sorted) {
        const content = match.metadata?.content;
        if (!content) continue;

        const contentTokens = SimpleTokenizer.countTokens(content);
        if (tokenCount + contentTokens > maxTokens) break;

        selectedChunks.push(content);
        tokenCount += contentTokens;

        if (selectedChunks.length >= maxChunks) break;
    }

    return selectedChunks.join("\n---\n");
}