import { describe, expect, it, vi } from 'vitest';
import { readingMinutes } from './blog';

vi.mock('astro:content', () => ({ getCollection: vi.fn() }));

describe('readingMinutes', () => {
  it('counts CJK characters at 400 per minute', () => {
    expect(readingMinutes('中'.repeat(400))).toBe(1);
    expect(readingMinutes('中'.repeat(401))).toBe(2);
  });

  it('counts Latin words at 200 per minute', () => {
    expect(readingMinutes('hello '.repeat(200))).toBe(1);
    expect(readingMinutes('hello '.repeat(201))).toBe(2);
  });

  it('excludes backtick and tilde code fences', () => {
    const code = 'echo command '.repeat(300);
    expect(readingMinutes(`你好\n\n\`\`\`sh\n${code}\n\`\`\`\n\n~~~js\n${code}\n~~~\n\n結束`)).toBe(1);
  });

  it('combines prose counts and excludes frontmatter, markup, and URLs', () => {
    const noise = 'noise '.repeat(400);
    const body = `---\ntitle: ${noise}\n---\nimport Demo from './Demo.astro';\n<Demo title="${noise}" />\n${'中'.repeat(200)}\n[**hello**](https://example.com/a_(b)) ${'word '.repeat(99)}\n`;
    expect(readingMinutes(body)).toBe(1);
    expect(readingMinutes(body + 'word')).toBe(2);
    expect(readingMinutes('')).toBe(1);
  });
});
