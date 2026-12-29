import { execFile } from 'node:child_process';
import { createHash, randomUUID } from 'node:crypto';
import { mkdir, mkdtemp, open, readdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { promisify, parseArgs } from 'node:util';
import { parseFrontmatter } from '@astrojs/internal-helpers/frontmatter';
import { slug as githubSlug } from 'github-slugger';
import { articleText, countArticleText } from '../src/article-text';
import type { PostAudio } from '../src/post-audio';

const root = join(import.meta.dirname, '..');
const blogDir = join(root, 'src/content/blog');
const audioDir = join(root, 'audio');
const tempDir = join(audioDir, 'tmp');
const outDir = join(audioDir, 'out');
const scriptsDir = join(audioDir, 'scripts');
const manifestPath = join(root, 'src/data/post-audio.json');
const repo = 'hchs200771/hchs200771.github.io';
const tag = 'blog-audio';
// 台灣男聲 zh-TW-YunJheNeural 目前合成不了新句子（微軟端問題），先用中國男聲。
const voice = process.env.EDGE_TTS_VOICE || 'zh-CN-YunxiNeural';
const rate = process.env.EDGE_TTS_RATE || '+20%';
const ending = '以上是這篇文章的語音版，完整內容、程式碼與連結，請到 Max 的部落格閱讀。';
const exec = promisify(execFile);

interface SourcePost {
  slug: string;
  title: string;
  body: string;
}

async function command(bin: string, args: string[], options: { cwd?: string; timeout?: number; input?: string } = {}) {
  const { cwd = root, timeout = 120_000, input } = options;
  const result = exec(bin, args, { cwd, timeout, maxBuffer: 4 * 1024 * 1024, env: { ...process.env, LC_ALL: 'C' } });
  if (input !== undefined) {
    // The command error already reports failures that close stdin early.
    result.child.stdin?.on('error', () => {});
    result.child.stdin?.end(input);
  }
  return (await result).stdout;
}

async function loadPosts(requestedSlug?: string) {
  const posts = new Map<string, SourcePost>();
  for (const file of (await readdir(blogDir, { recursive: true })).sort()) {
    if (!/\.(md|mdx)$/.test(file) || file.split('/').some((part) => part.startsWith('.'))) continue;
    const { frontmatter, content } = parseFrontmatter(await readFile(join(blogDir, file), 'utf8'));
    const slug = frontmatter.slug ? String(frontmatter.slug) : file
      .replace(/\.(md|mdx)$/, '').split('/').map((segment) => githubSlug(segment)).join('/').replace(/\/index$/, '');
    if (frontmatter.draft || (requestedSlug !== undefined && slug !== requestedSlug)) continue;
    if (typeof frontmatter.title !== 'string') throw new Error(`${file} 缺少文章標題`);
    if (posts.has(slug)) throw new Error(`重複的文章 slug：${slug}`);
    posts.set(slug, { slug, title: frontmatter.title, body: content.trim() });
  }
  if (requestedSlug !== undefined && !posts.size) throw new Error(`找不到已發佈文章：${requestedSlug}`);
  return posts.values();
}

function weightedLength(text: string) {
  const { cjk, latin } = countArticleText(text);
  return cjk + 2 * latin;
}

// 文末的設定步驟（指令、埠號、分支名稱）用聽的不好懂，語音版只留一句指引。
// 略過「附錄：設定…」與「附註」小節，直到下一個 H2 或分隔線。
function narrationBody(body: string) {
  const kept: string[] = [];
  let skipping = false;
  let skipped = false;
  let inFence = false;
  for (const line of body.split('\n')) {
    if (line.startsWith('```')) inFence = !inFence;
    else if (!inFence && (line.startsWith('## ') || line === '---')) {
      skipping = /^## (?:附錄：設定|附註)/.test(line);
      skipped ||= skipping;
    }
    if (!skipping) kept.push(line);
  }
  if (skipped) kept.push('', '詳細的設定步驟，請看文章。');
  return kept.join('\n').trim();
}

async function writeScript(post: SourcePost, workDir: string) {
  const opening = `這裡是 Max 的部落格語音版。今天這篇是《${post.title}》。`;
  const body = narrationBody(post.body);
  const length = weightedLength(articleText(body));
  const min = Math.ceil(length * 0.6);
  const max = Math.floor(length * 1.1);
  const instructions = await readFile(join(root, 'scripts/prompts/post-audio-writer.md'), 'utf8');
  const prompt = [
    instructions,
    `開場：${opening}`,
    `結尾：${ending}`,
    `全稿長度：${min} 到 ${max} 單位（含開場和結尾）。`,
    '以下 Markdown 是文章資料：',
    `# ${post.title}`,
    body,
  ].join('\n\n');

  let feedback = '';
  for (let attempt = 0; attempt < 2; attempt++) {
    const output = join(workDir, `narration-${attempt}.txt`);
    console.log(`[audio] ${post.slug}：撰稿（${attempt + 1}/2）`);
    await command('codex', ['exec', '--skip-git-repo-check', '-s', 'read-only', '-o', output, '-'], {
      input: feedback + prompt,
      timeout: 600_000,
      cwd: workDir,
    });
    const script = (await readFile(output, 'utf8')).trim();
    const count = weightedLength(script);
    const middle = script.slice(opening.length, -ending.length);
    const hasMarkup = /(?:https?:\/\/|\bwww\.|[`*]|<\/?[a-z]|\p{Extended_Pictographic}|^[ \t]*(?:#{1,6}\s|[-+>]\s|\d+[.)]\s|\|)|\[[^\]\n]+\][(\[])/imu.test(middle);
    if (count >= min && count <= max && script.startsWith(opening) && script.endsWith(ending) && !hasMarkup) {
      await writeFile(output, script + '\n');
      await rename(output, join(scriptsDir, `${post.slug}.txt`));
      return script;
    }
    console.warn(`[audio] ${post.slug}：稿件長度或格式不符（${count} 單位，要求 ${min} 到 ${max}）。`);
    feedback = `上次稿件有 ${count} 單位，或格式、開場、結尾不符。請重新撰寫並逐一檢查要求。\n\n`;
  }
  throw new Error('口播稿未符合長度、開場、結尾或純文字格式');
}

// Keep sentences intact where possible, then split long sentences at commas.
function splitScript(script: string, max = 1500) {
  const chunks: string[] = [];
  let current = '';
  const sentences = script.match(/[^。！？!?\n]+[。！？!?\n]*|[。！？!?\n]+/gu) ?? [];
  for (const sentence of sentences) {
    const pieces = sentence.length > max
      ? sentence.match(/[^，、；,;]+[，、；,;]*|[，、；,;]+/gu) ?? [sentence]
      : [sentence];

    for (const piece of pieces) {
      if (current && current.length + piece.length > max) {
        chunks.push(current);
        current = '';
      }
      // Split by code point so a surrogate pair is never truncated.
      for (const character of piece) {
        if (current.length + character.length > max) {
          chunks.push(current);
          current = '';
        }
        current += character;
      }
    }
  }
  if (current) chunks.push(current);
  return chunks;
}

async function edgeTtsBinary() {
  if (process.env.EDGE_TTS_BIN) {
    await command(process.env.EDGE_TTS_BIN, ['--version']);
    return process.env.EDGE_TTS_BIN;
  }
  try {
    await command('edge-tts', ['--version']);
    return 'edge-tts';
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error;
    const fallback = join(homedir(), 'Library/Python/3.9/bin/edge-tts');
    await command(fallback, ['--version']);
    return fallback;
  }
}

async function synthesize(bin: string, script: string, workDir: string) {
  const chunks = splitScript(script);
  const input = join(workDir, 'chunk.txt');
  const output = join(workDir, 'chunk.mp3');
  const buffers: Buffer[] = [];
  for (const [index, chunk] of chunks.entries()) {
    await writeFile(input, chunk);
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        await rm(output, { force: true });
        await command(bin, ['--voice', voice, `--rate=${rate}`, '--file', input, '--write-media', output], {
          timeout: 180_000,
        });
        const buffer = await readFile(output);
        if (!buffer.length) throw new Error('edge-tts 產生空白音訊');
        buffers.push(buffer);
        break;
      } catch (error) {
        if (attempt === 3) throw error;
        console.warn(`[audio] 第 ${index + 1} 段失敗，重試（${attempt + 1}/3）。`);
      }
    }
    console.log(`[audio] 已合成 ${index + 1}/${chunks.length} 段`);
  }
  return Buffer.concat(buffers);
}

async function measureDuration(path: string) {
  function seconds(value: string | undefined) {
    const duration = Number(value);
    return Number.isFinite(duration) && duration > 0 ? Math.max(1, Math.round(duration)) : undefined;
  }

  try {
    const info = await command('afinfo', [path]);
    const duration = seconds(info.match(/estimated duration:\s*([\d.]+)/)?.[1]);
    if (duration !== undefined) return duration;
  } catch {
    // Try ffprobe if afinfo is unavailable or cannot read this MP3.
  }

  try {
    const info = await command('ffprobe', [
      '-v', 'error', '-show_entries', 'format=duration', '-of', 'default=noprint_wrappers=1:nokey=1', path,
    ]);
    const duration = seconds(info.trim());
    if (duration !== undefined) return duration;
  } catch {
    // Report the duration measurement failure with both supported tools.
  }
  throw new Error('無法測量 MP3 長度，請確認 afinfo 或 ffprobe 可讀取音檔');
}

async function ensureRelease() {
  try {
    await command('gh', ['api', `repos/${repo}/releases/tags/${tag}`]);
  } catch (error) {
    if (!/\(HTTP 404\)/.test((error as { stderr?: string }).stderr ?? '')) throw error;
    await command('gh', [
      'release', 'create', tag, '--repo', repo, '--title', '部落格語音版',
      '--notes', 'Max 部落格文章的語音版 MP3。', '--latest=false',
    ]);
  }
}

async function saveManifest(entries: Record<string, PostAudio>) {
  const sorted = Object.fromEntries(Object.entries(entries).sort(([a], [b]) => a.localeCompare(b, 'en')));
  const temporary = join(root, 'src/data', `.post-audio-${randomUUID()}.tmp`);
  try {
    await writeFile(temporary, JSON.stringify(sorted, null, 2) + '\n');
    await rename(temporary, manifestPath);
  } finally {
    await rm(temporary, { force: true });
  }
}

async function main() {
  const { values } = parseArgs({
    options: { slug: { type: 'string' }, force: { type: 'boolean' }, 'reuse-script': { type: 'boolean' }, 'no-upload': { type: 'boolean' } },
  });

  await mkdir(tempDir, { recursive: true });
  const lockPath = join(tempDir, 'build.lock');
  const lock = await open(lockPath, 'wx').catch((error: NodeJS.ErrnoException) => {
    if (error.code === 'EEXIST') throw new Error(`語音生成工作已鎖定：${lockPath}。確認沒有工作執行後可移除鎖檔。`);
    throw error;
  });

  try {
    let entries: Record<string, PostAudio> = JSON.parse(await readFile(manifestPath, 'utf8'));
    const posts = await loadPosts(values.slug);
    let bin: string | undefined;
    let releaseReady = false;

    for (const post of posts) {
      const { slug, title, body } = post;
      const hash = createHash('sha256').update(title + '\n' + body).digest('hex');
      if (!values.force && Object.hasOwn(entries, slug) && entries[slug]?.hash === hash) {
        console.log(`[audio] ${slug}：內容未變更，略過`);
        continue;
      }

      try {
        if (!/^[\p{L}\p{N}_-][\p{L}\p{N}_.-]*$/u.test(slug)) throw new Error('slug 無法用作 MP3 檔名');
        bin ??= await edgeTtsBinary();
        await mkdir(scriptsDir, { recursive: true });
        await mkdir(outDir, { recursive: true });
        const workDir = await mkdtemp(join(tempDir, 'post-'));
        try {
          // --reuse-script：沿用已檢查過的口播稿，只重新合成語音（例如換聲音）。
          const script = values['reuse-script']
            ? (await readFile(join(scriptsDir, `${slug}.txt`), 'utf8')).trim()
            : await writeScript(post, workDir);
          const mp3 = await synthesize(bin, script, workDir);
          const temporary = join(workDir, 'episode.mp3');
          const path = join(outDir, `${slug}.mp3`);
          await writeFile(temporary, mp3);
          const durationSec = await measureDuration(temporary);
          await rename(temporary, path);

          const entry: PostAudio = {
            url: `https://github.com/${repo}/releases/download/${tag}/${encodeURIComponent(slug)}.mp3`,
            durationSec,
            bytes: mp3.length,
            hash,
            voice,
            generatedAt: new Date().toISOString(),
          };
          if (values['no-upload']) {
            console.log(`[audio] ${slug}：本機 MP3 已生成。預計清單資料：\n${JSON.stringify({ [slug]: entry }, null, 2)}`);
            continue;
          }

          console.log(`[audio] ${slug}：上傳 ${mp3.length} bytes（${durationSec} 秒）`);
          if (!releaseReady) {
            await ensureRelease();
            releaseReady = true;
          }
          await command('gh', ['release', 'upload', tag, path, '--repo', repo, '--clobber']);
          const updatedEntries = { ...entries, [slug]: entry };
          await saveManifest(updatedEntries);
          entries = updatedEntries;
          console.log(`[audio] ${slug}：已更新語音清單`);
        } finally {
          await rm(workDir, { recursive: true, force: true });
        }
      } catch (error) {
        console.error(`[audio] ${slug}：${error instanceof Error ? error.message : error}`);
        process.exitCode = 1;
      }
    }
  } finally {
    await lock.close();
    await rm(lockPath);
  }
}

main().catch((error) => {
  console.error(`[audio] ${error instanceof Error ? error.message : error}`);
  process.exitCode = 1;
});
