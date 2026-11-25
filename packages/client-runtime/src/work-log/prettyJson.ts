/**
 * Readable JSON for tool output: JSON nested in strings is decoded in place, and tables and
 * text blocks are JSONC comments followed by a placeholder value, so it still highlights.
 */

const WIDTH = 100;
const TABLE_MAX_WIDTH = 160;
const MAX_DECODE_LAYERS = 8;
const MAX_INPUT_LENGTH = 512 * 1024;
const PACKED_VALUE_MAX = 40;
const TABLE_MIN_ROWS = 3;
const TABLE_MAX_COLUMNS = 12;
const TABLE_CELL_MAX = 40;
/** Marks a text block's first line while printing; removed before the text is returned. */
const BLOCK_MARK = "\uE000";

/** Keys whose value names the file a sibling's text came from. */
const PATH_KEYS = new Set(["filePath", "file_path", "path", "file", "filename", "fileName"]);
/** File extensions to highlighter language ids. Unknown extensions show as plain text. */
const EXTENSION_LANGUAGES: Readonly<Record<string, string>> = {
  md: "markdown",
  markdown: "markdown",
  mdx: "markdown",
  ts: "typescript",
  mts: "typescript",
  cts: "typescript",
  tsx: "tsx",
  js: "javascript",
  mjs: "javascript",
  cjs: "javascript",
  jsx: "jsx",
  json: "json",
  jsonc: "jsonc",
  py: "python",
  rs: "rust",
  go: "go",
  sh: "shellscript",
  bash: "shellscript",
  zsh: "shellscript",
  yaml: "yaml",
  yml: "yaml",
  toml: "toml",
  html: "html",
  css: "css",
  sql: "sql",
  swift: "swift",
  kt: "kotlin",
  java: "java",
  rb: "ruby",
  c: "c",
  h: "c",
  cpp: "cpp",
  cc: "cpp",
  hpp: "cpp",
  diff: "diff",
  patch: "diff",
};

type Node =
  | { readonly kind: "value"; readonly json: string; readonly decoded: number }
  | { readonly kind: "text"; readonly lines: ReadonlyArray<string>; readonly decoded: number }
  | { readonly kind: "array"; readonly items: ReadonlyArray<Node>; readonly decoded: number }
  | {
      readonly kind: "object";
      readonly entries: ReadonlyArray<readonly [string, Node]>;
      readonly decoded: number;
    };

interface Stats {
  deepest: number;
  tables: number;
  blocks: Array<{ language: string | null; text: string; lineCount: number }>;
}

/** The language of a file whose path an object names, for highlighting its text fields. */
function fileLanguage(entries: ReadonlyArray<readonly [string, Node]>): string | null {
  for (const [key, item] of entries) {
    if (!PATH_KEYS.has(key) || item.kind !== "value") continue;
    const path = tryParse(item.json);
    if (typeof path !== "string") continue;
    const extension = /\.([A-Za-z0-9]+)$/.exec(path)?.[1]?.toLowerCase();
    const language = extension === undefined ? undefined : EXTENSION_LANGUAGES[extension];
    if (language !== undefined) return language;
  }
  return null;
}

/** A text block's value sits on its first line, so its separator goes there too. */
function withSeparator(printed: string, separator: string): string {
  if (!separator || !printed.startsWith(BLOCK_MARK)) return printed + separator;
  const end = printed.indexOf("\n");
  return end === -1 ? printed + separator : printed.slice(0, end) + separator + printed.slice(end);
}

function tryParse(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return undefined;
  }
}

function looksEncoded(text: string): boolean {
  const start = text.trimStart()[0];
  return start === "{" || start === "[" || start === '"';
}

function toNode(value: unknown, layers: number, stats: Stats): Node {
  if (typeof value === "string") return stringNode(value, layers, stats);
  if (Array.isArray(value)) {
    return { kind: "array", items: value.map((item) => toNode(item, layers, stats)), decoded: 0 };
  }
  if (typeof value === "object" && value !== null) {
    return {
      kind: "object",
      entries: Object.entries(value).map(([key, item]) => [key, toNode(item, layers, stats)]),
      decoded: 0,
    };
  }
  return { kind: "value", json: JSON.stringify(value) ?? "null", decoded: 0 };
}

/** A string that holds JSON is decoded, layer by layer, until it no longer does. */
function stringNode(value: string, layers: number, stats: Stats): Node {
  let current: unknown = value;
  let decoded = 0;
  while (typeof current === "string" && decoded < MAX_DECODE_LAYERS && looksEncoded(current)) {
    const parsed = tryParse(current.trim());
    if (parsed === undefined || (typeof parsed !== "string" && typeof parsed !== "object")) break;
    current = parsed;
    decoded += 1;
  }
  if (typeof current !== "string") {
    stats.deepest = Math.max(stats.deepest, layers + decoded);
    return { ...toNode(current, layers + decoded, stats), decoded };
  }
  if (decoded === MAX_DECODE_LAYERS) {
    // Still encoded at the limit: show how far decoding got.
    stats.deepest = Math.max(stats.deepest, layers + decoded);
    return { kind: "value", json: JSON.stringify(current), decoded };
  }
  // Decoding that ends in plain text is kept as written: quotes in text are often meant.
  if (value.includes("\n")) {
    return { kind: "text", lines: value.replace(/\r\n/g, "\n").split("\n"), decoded: 0 };
  }
  return { kind: "value", json: JSON.stringify(value), decoded: 0 };
}

/** Text inside a block comment must not end it early. */
function commentSafe(text: string): string {
  return text.replaceAll("*/", "* /");
}

/** The node on one line, or null when it has a text block or would pass `budget` characters. */
function inline(node: Node, budget: number): string | null {
  if (budget <= 0) return null;
  let out: string;
  switch (node.kind) {
    case "value":
      out = node.json;
      break;
    case "text":
      return null;
    case "array": {
      if (node.items.length === 0) {
        out = `[]`;
        break;
      }
      const parts: string[] = [];
      let used = 2;
      for (const item of node.items) {
        const part = inline(item, budget - used);
        if (part === null) return null;
        parts.push(part);
        used += part.length + 2;
        if (used > budget) return null;
      }
      out = `[${parts.join(", ")}]`;
      break;
    }
    case "object": {
      if (node.entries.length === 0) {
        out = `{}`;
        break;
      }
      const parts: string[] = [];
      let used = 4;
      for (const [key, item] of node.entries) {
        const keyText = `${JSON.stringify(key)}: `;
        const part = inline(item, budget - used - keyText.length);
        if (part === null) return null;
        parts.push(keyText + part);
        used += keyText.length + part.length + 2;
        if (used > budget) return null;
      }
      out = `{ ${parts.join(", ")} }`;
      break;
    }
  }
  return out.length <= budget ? out : null;
}

function cellText(node: Node): string | null {
  if (node.kind !== "value" || node.decoded > 0) {
    const text = node.kind === "text" ? null : inline(node, TABLE_CELL_MAX);
    return text;
  }
  const parsed = tryParse(node.json);
  // Strings read better bare in a table; keep quotes only where the text would be ambiguous.
  if (typeof parsed === "string" && parsed !== "" && !/^\s|\s$|[\t]/.test(parsed)) return parsed;
  return node.json;
}

/** Rows for an array of similar flat objects, or null when it does not read well as a table. */
function tableLines(node: Node, indent: number): ReadonlyArray<string> | null {
  if (node.kind !== "array" || node.items.length < TABLE_MIN_ROWS) return null;
  const columns: string[] = [];
  const rows: Array<Map<string, string>> = [];
  for (const item of node.items) {
    if (item.kind !== "object" || item.decoded > 0 || item.entries.length === 0) return null;
    const row = new Map<string, string>();
    for (const [key, value] of item.entries) {
      const cell = cellText(value);
      if (cell === null || cell.length > TABLE_CELL_MAX) return null;
      if (!columns.includes(key)) columns.push(key);
      row.set(key, cell);
    }
    rows.push(row);
  }
  if (columns.length > TABLE_MAX_COLUMNS) return null;
  // Rows must share most of their keys; a ragged list is clearer as objects.
  if (rows.some((row) => row.size * 2 < columns.length)) return null;
  const widths = columns.map((column) =>
    Math.max(column.length, ...rows.map((row) => row.get(column)?.length ?? 0)),
  );
  const pad = " ".repeat(indent);
  const line = (cells: ReadonlyArray<string>) =>
    commentSafe(
      (pad + cells.map((cell, index) => cell.padEnd(widths[index] ?? 0)).join("  ")).trimEnd(),
    );
  const lines = [line(columns), ...rows.map((row) => line(columns.map((c) => row.get(c) ?? "")))];
  return lines.every((text) => text.length <= TABLE_MAX_WIDTH) ? lines : null;
}

/** Prints `node`, whose first line already holds `prefixLength` characters at `indent`. */
function print(
  node: Node,
  indent: number,
  prefixLength: number,
  stats: Stats,
  language: string | null = null,
): string {
  const single = inline(node, WIDTH - indent - prefixLength);
  if (single !== null) return single;
  const pad = " ".repeat(indent + 2);
  const close = " ".repeat(indent);
  switch (node.kind) {
    case "value":
      return node.json;
    case "text": {
      // The text follows as line comments; a client can lift it out as a block of its own.
      stats.blocks.push({ language, text: node.lines.join("\n"), lineCount: node.lines.length });
      const lines = node.lines.map((line) => `${pad}// ${line}`);
      return `${BLOCK_MARK}/* ${language ?? "text"} ↓ */ ""\n${lines.join("\n")}`;
    }
    case "array": {
      const table = tableLines(node, indent + 2);
      if (table !== null) {
        stats.tables += 1;
        return `/* table · ${node.items.length} rows\n${table.join("\n")}\n${pad}*/ []`;
      }
      const values = node.items.map((item) => (item.kind === "value" ? item.json : null));
      if (values.every((value): value is string => value !== null && value.length <= WIDTH)) {
        // Plain values fill each line like text instead of taking a line each.
        const lines: string[] = [];
        let current = "";
        for (const [index, value] of values.entries()) {
          const piece = index < values.length - 1 ? `${value},` : value;
          if (current && pad.length + current.length + 1 + piece.length > WIDTH) {
            lines.push(pad + current);
            current = piece;
          } else {
            current = current ? `${current} ${piece}` : piece;
          }
        }
        if (current) lines.push(pad + current);
        return `[\n${lines.join("\n")}\n${close}]`;
      }
      const items = node.items.map(
        (item, index) =>
          pad +
          withSeparator(
            print(item, indent + 2, 0, stats),
            index < node.items.length - 1 ? "," : "",
          ),
      );
      return `[\n${items.join("\n")}\n${close}]`;
    }
    case "object": {
      // Short entries share lines; anything long or nested gets a line of its own.
      const language = fileLanguage(node.entries);
      const lines: string[] = [];
      let packed = "";
      const flush = () => {
        if (packed) lines.push(pad + packed);
        packed = "";
      };
      for (const [index, [key, item]] of node.entries.entries()) {
        const comma = index < node.entries.length - 1 ? "," : "";
        const keyText = `${JSON.stringify(key)}: `;
        const short = inline(item, PACKED_VALUE_MAX);
        if (short !== null && item.kind === "value") {
          const piece = keyText + short + comma;
          if (packed && pad.length + packed.length + 1 + piece.length > WIDTH) flush();
          packed = packed ? `${packed} ${piece}` : piece;
          continue;
        }
        flush();
        const printed = print(item, indent + 2, keyText.length, stats, language);
        lines.push(pad + keyText + withSeparator(printed, comma));
      }
      flush();
      return `{\n${lines.join("\n")}\n${close}}`;
    }
  }
}

/** Multi-line text shown as `//` lines `startLine` up to `endLine`, to render as a block. */
export interface JsonTextBlock {
  readonly startLine: number;
  readonly endLine: number;
  /** Highlighter language when the text is a file's contents; null for plain text. */
  readonly language: string | null;
  readonly text: string;
}

export interface JsonDisplay {
  readonly text: string;
  readonly blocks: ReadonlyArray<JsonTextBlock>;
  /** Most layers of JSON-in-a-string decoded on any path; 0 when none. */
  readonly deepestDecode: number;
  readonly hasTable: boolean;
}

/** Formats parsed JSON for display. */
export function formatJsonValueForDisplay(value: unknown): JsonDisplay {
  const stats: Stats = { deepest: 0, tables: 0, blocks: [] };
  const lines = print(toNode(value, 0, stats), 0, 0, stats).split("\n");
  const blocks: JsonTextBlock[] = [];
  for (const [index, line] of lines.entries()) {
    if (!line.includes(BLOCK_MARK)) continue;
    lines[index] = line.replace(BLOCK_MARK, "");
    const block = stats.blocks[blocks.length];
    if (block === undefined) continue;
    blocks.push({
      startLine: index + 1,
      endLine: index + 1 + block.lineCount,
      language: block.language,
      text: block.text,
    });
  }
  return {
    text: lines.join("\n"),
    blocks,
    deepestDecode: stats.deepest,
    hasTable: stats.tables > 0,
  };
}

/**
 * Formats JSON text, or newline-separated JSON documents, for display. Null when the text is
 * not JSON or is too large to format quickly.
 */
export function formatJsonTextForDisplay(text: string): JsonDisplay | null {
  const trimmed = text.trim();
  if (trimmed.length > MAX_INPUT_LENGTH || !/^[[{"]/.test(trimmed)) return null;
  const whole = tryParse(trimmed);
  if (whole !== undefined) return formatJsonValueForDisplay(whole);
  const documents = trimmed
    .split("\n")
    .filter((line) => line.trim())
    .map((line) => tryParse(line.trim()));
  if (documents.length < 2 || documents.some((document) => document === undefined)) return null;
  const formatted = documents.map(formatJsonValueForDisplay);
  const blocks: JsonTextBlock[] = [];
  let offset = 0;
  for (const document of formatted) {
    for (const block of document.blocks) {
      blocks.push({
        ...block,
        startLine: block.startLine + offset,
        endLine: block.endLine + offset,
      });
    }
    // Documents are joined by one blank line.
    offset += document.text.split("\n").length + 1;
  }
  return {
    text: formatted.map((document) => document.text).join("\n\n"),
    blocks,
    deepestDecode: Math.max(...formatted.map((document) => document.deepestDecode)),
    hasTable: formatted.some((document) => document.hasTable),
  };
}
