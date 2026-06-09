function inlineToMd(node) {
    switch (node.type) {
        case 'text': return node.text;
        case 'strong': return `**${node.children.map(inlineToMd).join('')}**`;
        case 'em': return `*${node.children.map(inlineToMd).join('')}*`;
        case 'code': return '`' + node.text + '`';
        case 'link': return `[${node.children.map(inlineToMd).join('')}](${node.href})`;
    }
}
function blockToMd(block) {
    switch (block.type) {
        case 'heading':
            return `${'#'.repeat(block.level)} ${block.text}`;
        case 'paragraph':
            return block.children.map(inlineToMd).join('');
        case 'quote':
            return block.blocks.map(blockToMd).join('\n\n').split('\n').map(l => `> ${l}`).join('\n');
        case 'list':
            return block.items
                .map((item, i) => {
                const bullet = block.ordered ? `${i + 1}.` : '-';
                const body = item.map(blockToMd).join('\n');
                return `${bullet} ${body}`;
            })
                .join('\n');
        case 'image': {
            const cap = block.caption ? `\n\n*${block.caption}*` : '';
            return `![${block.alt ?? ''}](${block.src})${cap}`;
        }
        case 'code':
            return '```' + (block.language ?? '') + '\n' + block.code + '\n```';
        case 'table':
            return block.rows
                .map(row => '| ' + row.map(cell => cell.map(inlineToMd).join('')).join(' | ') + ' |')
                .join('\n');
        case 'divider':
            return '---';
    }
}
export function blocksToMarkdown(blocks) {
    return blocks.map(blockToMd).join('\n\n');
}
//# sourceMappingURL=blocks-to-md.js.map