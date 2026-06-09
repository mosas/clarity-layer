/**
 * Semantic document model.
 *
 * 我们刻意不直接复用原网页的 DOM 节点 —— 内部一律使用结构化 block AST，
 * 这样 reader、TTS、AI、笔记、导出都可以在同一份语义模型上工作。
 */
export type BlockId = string;
export type InlineNode = {
    type: 'text';
    text: string;
} | {
    type: 'strong';
    children: InlineNode[];
} | {
    type: 'em';
    children: InlineNode[];
} | {
    type: 'code';
    text: string;
} | {
    type: 'link';
    href: string;
    children: InlineNode[];
};
export type ReadingBlock = {
    type: 'heading';
    id: BlockId;
    level: 1 | 2 | 3 | 4;
    text: string;
} | {
    type: 'paragraph';
    id: BlockId;
    children: InlineNode[];
} | {
    type: 'quote';
    id: BlockId;
    blocks: ReadingBlock[];
} | {
    type: 'list';
    id: BlockId;
    ordered: boolean;
    items: ReadingBlock[][];
} | {
    type: 'image';
    id: BlockId;
    src: string;
    alt?: string;
    caption?: string;
} | {
    type: 'code';
    id: BlockId;
    language?: string;
    code: string;
} | {
    type: 'table';
    id: BlockId;
    rows: InlineNode[][][];
} | {
    type: 'divider';
    id: BlockId;
};
export interface ReadingDocumentMeta {
    title: string;
    author?: string;
    publishedAt?: string;
    siteName?: string;
    language?: string;
    sourceUrl: string;
    estimatedReadingMinutes?: number;
}
export interface ReadingDocument {
    meta: ReadingDocumentMeta;
    blocks: ReadingBlock[];
}
