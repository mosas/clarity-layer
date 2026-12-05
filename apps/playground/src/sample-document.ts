import type { ReadingDocument } from '@clarity/core'

const warmSwatch =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="320"><rect width="800" height="320" fill="#ECE3CF"/><text x="48" y="172" font-size="32" fill="#242424">暖纸色</text></svg>',
  )

/** Sample ReadingDocument for the playground. Not parsed from page DOM. */
export const SAMPLE_DOCUMENT: ReadingDocument = {
  meta: {
    title: '视觉疲劳与长文阅读：我们能为四十岁后的眼睛做什么',
    author: 'Clarity Layer',
    language: 'zh',
    sourceUrl: 'about:playground',
    estimatedReadingMinutes: 4,
  },
  blocks: [
    {
      type: 'heading',
      level: 1,
      id: 'h1',
      text: '视觉疲劳与长文阅读：我们能为四十岁后的眼睛做什么',
    },
    {
      type: 'paragraph',
      id: 'p1',
      children: [
        { type: 'text', text: '近些年我发现自己读屏幕越来越累。同一篇文章，二十岁时可以一口气读完，现在常常读到一半就需要' },
        { type: 'strong', children: [{ type: 'text', text: '闭眼休息' }] },
        { type: 'text', text: '。' },
      ],
    },
    { type: 'heading', level: 2, id: 'h2', text: 'The shape of the problem' },
    {
      type: 'paragraph',
      id: 'p2',
      children: [
        { type: 'text', text: 'Digital eye strain is not a single problem. It is a stack: ' },
        {
          type: 'link',
          href: 'https://en.wikipedia.org/wiki/Presbyopia',
          children: [{ type: 'text', text: 'presbyopia' }],
        },
        { type: 'text', text: ' reduces near-focus stamina, blink rate drops on screens, and most websites still ship 16px gray text on white.' },
      ],
    },
    {
      type: 'quote',
      id: 'q1',
      blocks: [
        {
          type: 'paragraph',
          id: 'q1p',
          children: [
            { type: 'em', children: [{ type: 'text', text: 'The right reading environment is not a theme. It is a profile.' }] },
          ],
        },
      ],
    },
    { type: 'heading', level: 2, id: 'h3', text: '三个最常被忽略的变量' },
    {
      type: 'list',
      id: 'list1',
      ordered: false,
      items: [
        [{ type: 'paragraph', id: 'li1', children: [{ type: 'text', text: '行宽：每行的字数直接决定视觉追踪难度。' }] }],
        [{ type: 'paragraph', id: 'li2', children: [{ type: 'text', text: '对比：纯白底纯黑字并不是最舒服，暖纸色更耐看。' }] }],
        [{ type: 'paragraph', id: 'li3', children: [{ type: 'text', text: '节奏：每读 15 分钟应该让眼睛短暂离开屏幕。' }] }],
      ],
    },
    { type: 'divider', id: 'd1' },
    { type: 'heading', level: 2, id: 'h4', text: '一行宽度，写在配置里' },
    {
      type: 'code',
      id: 'code1',
      language: 'ts',
      code: 'max-width: calc(var(--clarity-max-zh-chars) * 1em);',
    },
    {
      type: 'image',
      id: 'img1',
      src: warmSwatch,
      alt: '暖纸色示例',
      caption: '背景感觉来自 Profile，而不是页面自己的主题。',
    },
    {
      type: 'paragraph',
      id: 'p3',
      children: [
        { type: 'text', text: '设计阅读工具的真正问题不是“怎样让网页变干净”，而是“怎样让我的眼睛现在能继续读”。' },
      ],
    },
  ],
}
