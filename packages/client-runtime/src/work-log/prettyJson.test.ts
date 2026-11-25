import { describe, expect, it } from "vite-plus/test";

import { formatJsonTextForDisplay, formatJsonValueForDisplay } from "./prettyJson.ts";

const show = (value: unknown) => formatJsonValueForDisplay(value).text;

describe("formatJsonValueForDisplay layout", () => {
  it("keeps values that fit on one line and breaks the rest", () => {
    expect(show({ min: 0, max: 1, items: ["Off", "On"] })).toBe(
      '{ "min": 0, "max": 1, "items": ["Off", "On"] }',
    );
    expect(show({})).toBe("{}");
    expect(show([])).toBe("[]");

    const wide = { name: "x".repeat(60), nested: { a: "y".repeat(50) } };
    expect(show(wide)).toBe(
      ["{", `  "name": "${"x".repeat(60)}",`, `  "nested": { "a": "${"y".repeat(50)}" }`, "}"].join(
        "\n",
      ),
    );
  });

  it("packs short entries onto shared lines inside a broken object", () => {
    const value = {
      index: 0,
      name: "Device On",
      value: 1,
      min: 0,
      max: 1,
      is_quantized: true,
      automation_state: 0,
      note: "z".repeat(70),
    };
    expect(show(value).split("\n")).toEqual([
      "{",
      '  "index": 0, "name": "Device On", "value": 1, "min": 0, "max": 1, "is_quantized": true,',
      '  "automation_state": 0,',
      `  "note": "${"z".repeat(70)}"`,
      "}",
    ]);
  });

  it("fills long lists of plain values like text", () => {
    const text = show(Array.from({ length: 30 }, (_, index) => index * 1000));
    const lines = text.split("\n");
    expect(lines[0]).toBe("[");
    expect(lines.at(-1)).toBe("]");
    expect(lines.length).toBe(4);
    expect(lines.every((line) => line.length <= 100)).toBe(true);
  });
});

describe("formatJsonValueForDisplay decoding", () => {
  it("decodes JSON nested in strings at any depth and reports the deepest", () => {
    const inner = { device: "Pad", count: 3 };
    const once = { result: JSON.stringify(inner) };
    const twice = { result: JSON.stringify(JSON.stringify(inner)) };

    expect(formatJsonValueForDisplay(once)).toEqual({
      text: '{ "result": { "device": "Pad", "count": 3 } }',
      blocks: [],
      deepestDecode: 1,
      hasTable: false,
    });
    expect(formatJsonValueForDisplay(twice).text).toContain('"result": {');
    expect(formatJsonValueForDisplay(twice).deepestDecode).toBe(2);

    // Depth counts layers along a path, not markers in total.
    const chained = { a: JSON.stringify({ b: JSON.stringify({ c: 1 }) }), d: JSON.stringify([1]) };
    expect(formatJsonValueForDisplay(chained).deepestDecode).toBe(2);
  });

  it("leaves strings that only look like JSON alone", () => {
    expect(show({ note: "{not json" })).toBe('{ "note": "{not json" }');
    expect(show({ quoted: '"42"' })).toBe('{ "quoted": "\\"42\\"" }');
    expect(formatJsonValueForDisplay({ note: "[draft]" }).deepestDecode).toBe(0);
  });

  it("stops decoding at a fixed depth", () => {
    let value = JSON.stringify({ end: true });
    for (let layer = 0; layer < 12; layer += 1) value = JSON.stringify(value);
    expect(formatJsonValueForDisplay({ deep: value }).deepestDecode).toBe(8);
  });

  it("shows multi-line strings as text blocks a client can lift out", () => {
    const result = formatJsonValueForDisplay({
      error: "Traceback:\n  File x\nKeyError: 'device'",
      code: 1,
    });
    expect(result.text.split("\n")).toEqual([
      "{",
      '  "error": /* text ↓ */ "",',
      "    // Traceback:",
      "    //   File x",
      "    // KeyError: 'device'",
      '  "code": 1',
      "}",
    ]);
    expect(result.blocks).toEqual([
      {
        startLine: 2,
        endLine: 5,
        language: null,
        text: "Traceback:\n  File x\nKeyError: 'device'",
      },
    ]);
  });

  it("highlights a text field as the file a sibling path names", () => {
    const read = formatJsonValueForDisplay({
      filePath: "/repo/docs/proposal.md",
      content: "# Units\n\nThis proposes */ things",
    });
    expect(read.text).toContain('"content": /* markdown ↓ */ ""');
    expect(read.blocks).toEqual([
      {
        startLine: read.text.split("\n").findIndex((line) => line.includes("// # Units")),
        endLine: read.text.split("\n").length - 1,
        language: "markdown",
        text: "# Units\n\nThis proposes */ things",
      },
    ]);
    // Unknown extensions and objects without a path stay plain text.
    const unknown = { file_path: "notes.xyz", content: "a\nb" };
    expect(formatJsonValueForDisplay(unknown).blocks[0]?.language).toBeNull();
    expect(formatJsonValueForDisplay({ content: "a\nb" }).blocks[0]?.language).toBeNull();
  });
});

describe("formatJsonValueForDisplay tables", () => {
  const rows = [
    { index: 0, name: "Device On", value: 1, display: "On" },
    { index: 1, name: "Osc 1 On", value: 1, display: "On" },
    { index: 2, name: "Osc 1 Transp", value: -12, display: "-12 st" },
  ];

  it("prints a list of similar flat objects as a table", () => {
    const result = formatJsonValueForDisplay({ device: "Pad", parameters: rows });
    expect(result.hasTable).toBe(true);
    expect(result.text.split("\n")).toEqual([
      "{",
      '  "device": "Pad",',
      '  "parameters": /* table · 3 rows',
      "    index  name          value  display",
      "    0      Device On     1      On",
      "    1      Osc 1 On      1      On",
      "    2      Osc 1 Transp  -12    -12 st",
      "    */ []",
      "}",
    ]);
  });

  it("leaves gaps for missing keys and keeps short inline values", () => {
    const ragged = rows.map((row, index) => (index === 0 ? { ...row, items: ["Off", "On"] } : row));
    expect(show(ragged).split("\n").slice(1, 3)).toEqual([
      "  index  name          value  display  items",
      '  0      Device On     1      On       ["Off", "On"]',
    ]);
  });

  it("keeps objects when rows are too few, too different, or not flat", () => {
    expect(formatJsonValueForDisplay(rows.slice(0, 2)).hasTable).toBe(false);
    const different = [{ a: 1, b: 2, c: 3, d: 4 }, { e: 5 }, { a: 1, b: 2, c: 3, d: 4 }];
    expect(formatJsonValueForDisplay(different).hasTable).toBe(false);
    const nested = rows.map((row) => ({ ...row, detail: { deep: "x".repeat(60) } }));
    expect(formatJsonValueForDisplay(nested).hasTable).toBe(false);
  });
});

describe("formatJsonTextForDisplay", () => {
  it("formats JSON text and newline-separated documents", () => {
    expect(formatJsonTextForDisplay('  {"a":1}  ')?.text).toBe('{ "a": 1 }');
    expect(formatJsonTextForDisplay('{"a":1}\n{"b":2}')?.text).toBe('{ "a": 1 }\n\n{ "b": 2 }');
  });

  it("decodes a top-level JSON string", () => {
    const result = formatJsonTextForDisplay(JSON.stringify(JSON.stringify({ a: 1 })));
    expect(result?.text).toBe('{ "a": 1 }');
  });

  it("returns null for text that is not JSON", () => {
    expect(formatJsonTextForDisplay("plain output")).toBeNull();
    expect(formatJsonTextForDisplay("{ broken")).toBeNull();
    expect(formatJsonTextForDisplay("42")).toBeNull();
  });
});
