import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}

export const getTrainingLimit = (plan: string) => {
    switch (plan) {
        case "PRO":
            return 3 * 1024 * 1024; // 3 MB
        case "ENTERPRISE":
            return 10 * 1024 * 1024; // 10 MB
        case "FREE":
        default:
            return 500 * 1024; // 500 KB
    }
};

export const formatMarkdown = (text: string) => {
    if (!text) return "";

    // Escape HTML to prevent XSS
    const escapeHtml = (unsafe: string) =>
        unsafe
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;");

    const escapedText = escapeHtml(text);

    let formatted = escapedText
        // Code blocks (```code```)
        .replace(/```([\s\S]*?)```/g, (_, code) =>
            `<pre class="bg-gray-800 text-white p-3 rounded text-sm overflow-x-auto"><code>${code}</code></pre>`
        )
        // Inline code (`code`)
        .replace(/`([^`]+)`/g, '<code class="bg-gray-800 text-white px-1 py-0.5 rounded text-sm">$1</code>')
        // Bold (**text** or __text__)
        .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
        .replace(/__(.*?)__/g, "<strong>$1</strong>")
        // Italics (*text* or _text_)
        .replace(/(?<!\*)\*(?!\*)(.*?)\*(?!\*)/g, "<em>$1</em>")
        .replace(/_(.*?)_/g, "<em>$1</em>")
        // Headers
        .replace(/^### (.*)$/gm, '<h3 class="text-lg font-semibold mt-4 mb-2">$1</h3>')
        .replace(/^## (.*)$/gm, '<h2 class="text-xl font-bold mt-5 mb-2">$1</h2>')
        .replace(/^# (.*)$/gm, '<h1 class="text-2xl font-bold mt-6 mb-3">$1</h1>')
        // Bullet list
        .replace(/^- (.*)$/gm, '<li>$1</li>')
        // Numbered list
        .replace(/^\d+\. (.*)$/gm, '<li>$1</li>')
        // Wrap lists in <ul> or <ol>
        .replace(/(<li>.*<\/li>)/g, '<ul class="list-disc ml-6 space-y-1 mt-2">$1</ul>')
        // Line breaks
        .replace(/\n{2,}/g, "<br/><br/>")
        .replace(/\n/g, "<br/>");

    return formatted;
};

