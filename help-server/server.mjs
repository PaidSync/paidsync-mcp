#!/usr/bin/env node
// A local help server (MCP over stdio) for the hosted server this repository documents.
// It answers questions from the files of this repository: README.md, docs/, examples/ and server.json.
// It has no account, makes no network call and cannot read or change an ad account.
// This file is the same in every PaidSync MCP repository. What differs is read from the files.
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { createInterface } from "node:readline";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (file) => readFileSync(join(ROOT, file), "utf8").replace(/\r\n/g, "\n");
const list = (dir) => (existsSync(join(ROOT, dir)) ? readdirSync(join(ROOT, dir)).sort().map((f) => `${dir}/${f}`) : []);

// ---------- what this repository is about ----------

const entry = JSON.parse(read("server.json"));
const pkg = JSON.parse(read("package.json"));
const ADDRESS = entry.remotes[0].url;
const REPO = entry.repository.url;
const SUBJECT = entry.title.replace(/ ?by PaidSync\.ai$/, "");
const HOSTED = SUBJECT === "PaidSync.ai" ? "the hosted PaidSync server" : `PaidSync's hosted ${SUBJECT} server`;

// ---------- Markdown ----------

// Cuts a file into sections and each section into blocks (paragraph, list item, table, code fence).
function parse(file) {
  const sections = [];
  let section = { file, level: 0, title: "", blocks: [] };
  let block = [];
  let fence = null;
  const endBlock = () => {
    if (block.length) section.blocks.push(block.join("\n"));
    block = [];
  };
  for (const line of read(file).replace(/<!--[\s\S]*?-->\n?/g, "").split("\n")) {
    if (fence) {
      block.push(line);
      if (line.trim() === fence) { fence = null; endBlock(); }
      continue;
    }
    const open = line.match(/^\s*(`{3,})/);
    const heading = line.match(/^(#{1,6}) (.+)/);
    if (open) { endBlock(); fence = open[1]; block.push(line); }
    else if (heading) {
      endBlock();
      sections.push(section);
      section = { file, level: heading[1].length, title: heading[2].trim(), blocks: [] };
    } else if (!line.trim()) endBlock();
    else {
      if (/^([-*]|\d+\.) /.test(line)) endBlock();
      block.push(line);
    }
  }
  endBlock();
  sections.push(section);
  return sections.filter((s) => s.title || s.blocks.length);
}

// Relative links become full addresses, so that they work outside the repository.
const withLinks = (text, file) =>
  text.replace(/\]\((?!https?:|mailto:)([^)\s]+)\)/g, (_, to) => `](${new URL(to, `${REPO}/blob/main/${file}`).href})`);
const render = (blocks, file) => withLinks(blocks.reduce((out, b, i) =>
  out + (i && !(isItem(b) && isItem(blocks[i - 1])) ? "\n\n" : i ? "\n" : "") + b, ""), file);
const isItem = (b) => /^([-*]|\d+\.) /.test(b);
const isTable = (b) => /^\|.*\n\|[\s:|-]+(\n|$)/.test(b);
const cells = (row) => row.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
function table(block) {
  const [head, , ...rows] = block.split("\n");
  const names = cells(head);
  return rows.map((r) => Object.fromEntries(cells(r).map((c, i) => [names[i], c])));
}
const section = (s) => `## ${s.title}\n\n${render(s.blocks, s.file)}`;

const README = parse("README.md");
const DOCS = list("docs").filter((f) => f.endsWith(".md")).flatMap(parse);
const PLATFORMS = list("servers").map((d) => `${d}/README.md`).filter((f) => existsSync(join(ROOT, f))).flatMap(parse);
const ROOT_HELP = existsSync(join(ROOT, "TROUBLESHOOTING.md")) ? parse("TROUBLESHOOTING.md") : [];
const ALL = [...README, ...DOCS, ...PLATFORMS, ...ROOT_HELP];

// ---------- what the files say ----------

const titleOf = (file) => ALL.find((s) => s.file === file && s.level === 1)?.title ?? "";
const platformOf = (file) => (file.startsWith("servers/") ? titleOf(file).replace(/ address of .*/, "") : "");

// Every table with the columns Tool and Kind is a tool list.
const TOOLS = ALL.flatMap((s) => s.blocks.filter(isTable).flatMap(table).filter((r) => r.Tool && r.Kind).map((r) => ({
  name: r.Tool.replace(/`/g, ""),
  kind: r.Kind,
  preview: r["Preview first"] ?? r.Preview ?? "",
  what: r["What it does"],
  group: [platformOf(s.file), s.title].filter(Boolean).join(": "),
  note: render(s.blocks.filter((b) => !isTable(b) && !isItem(b)), s.file),
  file: s.file,
})));
const GROUPS = [...new Set(TOOLS.map((t) => t.group))];
const TOTALS = [...DOCS, ...PLATFORMS].flatMap((s) => s.blocks.filter((b) => /^\d+ tools: /.test(b)).map((b) => [platformOf(s.file), b].filter(Boolean).join(": ")));
const ADDRESSES = README.flatMap((s) => s.blocks.filter((b) => isTable(b) && /^\| Platform \| Address /.test(b)).map((b) => render([b], s.file)));
const PARTIAL = ADDRESSES.length ? "This repository lists single tools for some of these platforms only. For the others, open the page in the table." : "";

// A prompt is a code block or a quote under a heading or a bold line, with the tools named below it.
const PROMPTS = list("examples").filter((f) => f.endsWith("prompts.md")).flatMap(parse).flatMap((s) => {
  const found = [];
  let title = s.title.replace(/^\d+\. /, "");
  for (const b of s.blocks) {
    if (/^\*\*[^*]+\*\*$/.test(b)) title = b.slice(2, -2);
    else if (/^(```|>)/.test(b)) found.push({ title, text: b.replace(/^```.*\n|\n```$|^> ?/gm, ""), notes: [], file: s.file });
    else if (found.length) found.at(-1).notes.push(b);
  }
  return found;
});

const pick = (sections, title) => sections.filter((s) => title.test(s.title) && s.blocks.length);
const LIMITS = pick([...README, ...PLATFORMS], /^(limits|what it cannot do)/i);
const CHECKS = pick([...README, ...DOCS], /^(checks (before|on)|confirmations$|settings your app sends)/i);
const CHECK_DETAIL = CHECKS.some((s) => s.file !== "README.md") ? CHECKS.filter((s) => s.file !== "README.md") : CHECKS;
const ACCESS = pick(README, /^access you need/i);
const FAQ = README.filter((s) => s.title.endsWith("?"));
const FIXES = [
  ...[...DOCS, ...ROOT_HELP].filter((s) => /troubleshooting\.md$/i.test(s.file) && s.level > 1 && !/^(none of this|still stuck|something else|get help)/i.test(s.title)),
  ...FAQ,
];

// ---------- set-up ----------

const APPS = [
  ["Claude Code", /claude code/i],
  ["Claude", /\bclaude\b(?! code)/i],
  ["ChatGPT", /chatgpt/i],
  ["Codex", /codex/i],
  ["Cursor", /cursor/i],
  ["VS Code", /vs ?code/i],
  ["Gemini CLI", /gemini/i],
  ["Devin", /devin/i],
  ["Windsurf", /windsurf/i],
];
const appsIn = (label) => APPS.filter(([, re]) => re.test(label)).map(([name]) => name);

// The set-up part of the README, in pieces. A piece belongs to the apps its label names, or to everybody.
const SETUP = (() => {
  const start = README.findIndex((s) => /^(set up|quickstart)/i.test(s.title));
  const rest = README.slice(start + 1).findIndex((s) => s.level <= README[start].level);
  const pieces = [];
  for (const s of README.slice(start, rest < 0 ? undefined : start + 1 + rest)) {
    const headed = appsIn(s.title);
    let apps = headed;
    if (s.level > README[start].level && !headed.length) pieces.push({ apps: [], text: `### ${s.title}` });
    for (const b of s.blocks) {
      const label = b.match(/^(?:[-*] )?\*\*([^*]+)\*\*/)?.[1];
      if (label && !headed.length) apps = appsIn(label);
      else if (!b.startsWith("```") && !headed.length) apps = [];
      if (isTable(b) && /^\| (App|Client) /.test(b)) {
        for (const r of table(b)) {
          const [name, how] = Object.values(r);
          pieces.push({ apps: appsIn(name), text: withLinks(`**${name}.** ${how}`, s.file) });
        }
      } else if (/^# /m.test(b) && b.startsWith("```")) {
        // One code block for several apps: each part starts with a comment that names the app.
        for (const part of b.replace(/^```.*\n|\n```$/g, "").split(/\n(?=# )/)) {
          pieces.push({ apps: appsIn(part.split("\n")[0]), text: "```\n" + part.trim() + "\n```" });
        }
      } else pieces.push({ apps, text: withLinks(b, s.file) });
    }
  }
  return pieces;
})();
const APP_NAMES = APPS.map(([name]) => name).filter((name) => SETUP.some((p) => p.apps.includes(name)));
const CONFIGS = list("examples").filter((f) => /\.(json|toml)$/.test(f));

// ---------- search in plain words ----------

const SAME = [
  ["pause", "stop", "off", "disable"], ["enable", "start", "resume", "activate", "restart"],
  ["create", "new", "make", "build", "add", "launch"], ["update", "change", "edit", "raise", "lower", "increase", "decrease", "adjust"],
  ["performance", "result", "report", "metric", "stat", "number"], ["spend", "cost", "money", "spent", "expensive"],
  ["missing", "invisible", "absent", "hidden", "gone", "disappear"], ["refuse", "fail", "reject", "error", "deny"], ["remove", "delete"],
  ["sign", "login", "log"], ["query", "search"], ["approval", "approve", "confirm", "confirmation", "ask"],
];
const ROOTS = new Map(SAME.flatMap((g) => g.map((w) => [w, g[0]])));
const SKIP = new Set("a an and any are as at be by can could do does find for from give had has have how i if in is it its me my of or our please see show tell that the their them there these this to was we what when where which who why will with would you your not no".split(" "));
const stem = (w) => w.replace(/ies$/, "y").replace(/(ss|us|is)$/, "$1_").replace(/(?<=..)(ing|ed|es|s|e)$/, "").replace(/_$/, "").replace(/(?<=..)([^aeiouls])\1$/, "$1");
const STEMMED = new Map([...ROOTS].map(([w, root]) => [stem(w), stem(root)]));
const words = (text) => (text.toLowerCase().match(/[a-z0-9]+/g) ?? [])
  .filter((w) => !SKIP.has(w)).map(stem).filter((w) => !SKIP.has(w)).map((w) => STEMMED.get(w) ?? w);

// Ranks items by the words they share with the question; rare words count more.
function rank(items, question, fields) {
  const docs = items.map((item) => fields(item).map(([text, weight]) => [new Set(words(text)), weight]));
  const scored = items.map((item, i) => ({ item, hits: 0, score: 0, i }));
  for (const w of new Set(words(question))) {
    const weights = docs.map((d) => Math.max(0, ...d.filter(([set]) => set.has(w)).map(([, weight]) => weight)));
    const seen = weights.filter(Boolean).length;
    weights.forEach((weight, i) => {
      if (!weight) return;
      scored[i].hits += 1;
      scored[i].score += weight * Math.log(1 + items.length / seen);
    });
  }
  return scored.filter((s) => s.hits).sort((a, b) => b.score - a.score || a.i - b.i);
}

const best = (ranked, share, most, hits = 1) => ranked.filter((r) => r.hits >= hits && r.score >= ranked[0].score * share).slice(0, most).map((r) => r.item);

const promptsWith = (name) => PROMPTS.filter((p) => p.notes.some((n) => n.includes(`\`${name}\``)));
const findTools = (question, tools = TOOLS) => rank(tools, question, (t) => [
  [t.name.replace(/_/g, " "), t.kind === "connection" ? 1 : 3], [t.what, 2], [t.group, 1],
  [promptsWith(t.name).map((p) => `${p.title} ${p.text}`).join(" "), 1],
]);

// The platforms a text names, where one address serves several. The longest name wins, so "Google Analytics" is not also Google Ads.
// "ChatGPT" alone is the app; the platform is always called ChatGPT Ads.
const plain = (text) => ` ${text.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim()} `;
const slugOf = (row) => row.Address.match(/([a-z0-9-]+)`$/)[1];
const NAMES = ADDRESSES.flatMap(table).flatMap((row) => [...row.Platform.split(/[(),]/), slugOf(row)].map(plain)
  .flatMap((name) => [name, name.replace(/ (ads|advertising|4) $/, " ")]).filter((name) => name.trim() && name !== " chatgpt ").map((name) => [name, row]))
  .sort((a, b) => b[0].length - a[0].length);
function platformsIn(text) {
  let rest = plain(text);
  const found = new Set();
  for (const [name, row] of NAMES) if (rest.includes(name)) { found.add(row); rest = rest.replaceAll(name, " | "); }
  return [...found];
}
const addresses = (platforms) => platforms.map((r) => `- ${r.Platform}: ${r.Address}, ${r.Tools} tools, all listed in ${r.More}`).join("\n");
const promptsFor = (platforms) => (platforms.length ? PROMPTS.filter((p) => platformsIn(`${p.title} ${p.text}`).some((r) => platforms.includes(r))) : PROMPTS);

// ---------- answers ----------

const KIND = {
  read: "reads only, changes nothing",
  change: "changes the account",
  connection: "handles sign-in, account choice or a report to PaidSync, changes nothing on the platform",
};
const PREVIEW = {
  yes: "by default it only shows what would change, and it writes when a call tells it to apply; your app sends that call, so keep the app's own approval question on",
  no: "none, it acts on the first call",
  retired: "retired, it always refuses",
};
const line = (t) => `- \`${t.name}\` (${t.kind}${t.preview ? `, preview: ${t.preview}` : ""}): ${t.what}`;
const showPrompt = (p) => `**${p.title}**\n> ${p.text.replace(/\n/g, "\n> ")}${p.notes.length ? `\n\n${render(p.notes, p.file)}` : ""}`;
const source = (...files) => `Source: ${[...new Set(files)].map((f) => `${REPO}/blob/main/${f}`).join(" , ")}`;
const answer = (...parts) => parts.filter(Boolean).join("\n\n");
const RUNS = `These tools run at ${ADDRESS} after sign-in. They cannot be called on this help server.`;
class Wrong extends Error {}

function setup({ app }) {
  const name = APP_NAMES.find((n) => n.toLowerCase() === app.toLowerCase()) ?? appsIn(app).find((n) => APP_NAMES.includes(n));
  if (!name) throw new Wrong(`No steps for "${app}" in this repository. Apps with steps: ${APP_NAMES.join(", ")}. Any other app that supports Streamable HTTP and OAuth can use the address ${ADDRESS}.`);
  const pieces = SETUP.filter((p) => !p.apps.length || p.apps.includes(name)).map((p) => p.text).filter((p) => p !== "```\n" + ADDRESS + "\n```");
  const file = pieces.some((p) => p.startsWith("```") && p.includes(ADDRESS))
    ? null : CONFIGS.find((f) => appsIn(f.replace(/_/g, " ").replace("vscode", "vs code")).includes(name));
  return answer(`# ${SUBJECT} in ${name}`, `Address: ${ADDRESS}`, render(pieces, "README.md"), file && `${file}:\n\`\`\`\n${read(file).trim()}\n\`\`\``, source("README.md"));
}

function listTools({ group, kind }) {
  const near = group && GROUPS.filter((g) => g.toLowerCase().includes(group.toLowerCase()));
  const elsewhere = group && !near.length ? platformsIn(group) : [];
  if (group && !near.length) throw new Wrong(elsewhere.length ? `The tools of this platform are not listed in this repository. Look here:\n${addresses(elsewhere)}` : `No group "${group}". Groups: ${GROUPS.join("; ")}.`);
  const exact = near && GROUPS.filter((g) => g.toLowerCase() === group.toLowerCase());
  const groups = near ? (exact.length ? exact : near) : GROUPS;
  const found = TOOLS.filter((t) => groups.includes(t.group) && (!kind || t.kind === kind));
  const body = groups.map((g) => {
    const tools = found.filter((t) => t.group === g);
    if (!tools.length) return "";
    const short = !group && !kind;
    return `## ${g} (${tools.length})\n\n${short ? "" : tools[0].note ? `${tools[0].note}\n\n` : ""}${short ? tools.map((t) => `\`${t.name}\``).join(", ") : tools.map(line).join("\n")}`;
  });
  return answer(`# Tools of ${HOSTED}`, !group && !kind && ADDRESSES.join("\n\n"), !group && !kind && PARTIAL,
    !group && TOTALS.join("\n"), ...body, !found.length && "No tool matches this group and kind.",
    !group && !kind && "Give a group or a kind to see what each tool does.", RUNS, source(...found.map((t) => t.file)));
}

// Sentences about one tool, from every file except the tool lists themselves.
function mentions(name) {
  const mark = `\`${name}\``;
  return ALL.flatMap((s) => s.blocks.flatMap((b, i) => {
    if (!b.includes(mark) || b.startsWith("```")) return [];
    if (isTable(b)) return table(b).filter((r) => !r.Kind && !r.Group && !r.Job && Object.values(r).join(" ").includes(mark))
      .map((r) => [`- ${withLinks(Object.entries(r).map(([k, v]) => `${k}: ${v}`).join("; "), s.file)}`, s.file]);
    if (b !== mark) return [[`- ${withLinks(b.replace(/^([-*]|\d+\.) /, ""), s.file)}`, s.file]];
    const rest = s.blocks.slice(i + 1);
    const end = rest.findIndex((x) => !isItem(x));
    return [[render(rest.slice(0, end < 0 ? undefined : end), s.file), s.file]];
  }));
}

function describe({ name }) {
  const wanted = name.replace(/`/g, "").trim();
  const tools = TOOLS.filter((t) => t.name === wanted);
  const said = mentions(wanted);
  const prompts = promptsWith(wanted);
  if (!tools.length && !said.length && !prompts.length) {
    const near = findTools(wanted.replace(/_/g, " ")).slice(0, 5).map((r) => `\`${r.item.name}\``);
    throw new Wrong(`"${wanted}" is not described in this repository.${near.length ? ` Closest names: ${near.join(", ")}.` : ""}${ADDRESSES.length ? " The tools of most platforms are listed in their own repositories; list_hosted_tools gives the links." : ""}`);
  }
  const head = tools.map((t) => `${t.what}\n\n- Group: ${t.group}\n- Kind: ${t.kind} (${KIND[t.kind] ?? t.kind})${t.preview ? `\n- Preview: ${t.preview} (${PREVIEW[t.preview] ?? t.preview})` : ""}${t.note ? `\n\n${t.note}` : ""}`);
  return answer(`# ${wanted}`, ...(tools.length ? [...new Set(head)] : ["This repository has no full entry for this tool."]),
    said.length && `## What the pages say about it\n\n${[...new Set(said.map(([text]) => text))].join("\n")}`,
    tools.some((t) => t.kind === "change") && [...CHECK_DETAIL, ...LIMITS.filter((s) => s.file !== "README.md" && tools.some((t) => t.file === s.file))].map(section).join("\n\n"),
    prompts.length && `## Prompts that use it\n\n${prompts.map(showPrompt).join("\n\n")}`,
    `The exact arguments come from the hosted server's own tool list after sign-in. ${RUNS}`, source(...tools.map((t) => t.file), ...said.map(([, file]) => file), ...prompts.map((p) => p.file)));
}

function find({ question }) {
  const platforms = platformsIn(question);
  const files = platforms.map((r) => `servers/${slugOf(r)}/README.md`);
  const near = (file) => !files.length || !file.startsWith("servers/") || files.includes(file);
  const nearby = TOOLS.filter((t) => near(t.file));
  const tools = best(findTools(question, nearby), 0.45, 5);
  const offered = nearby.map((t) => `${t.name.replace(/_/g, " ")} ${t.what} ${t.group}`).join(" ");
  const asked = question.match(/[a-z0-9]+/gi) ?? [];
  const within = (text) => { const set = new Set(words(text)); return (w) => set.has(words(w)[0]); };
  const beyond = asked.filter((w) => words(w).length && !within(offered)(w)).join(" "); // what no tool mentions: one such word is enough to show a limit
  const bullets = LIMITS.filter((s) => near(s.file)).flatMap((s) => s.blocks.filter(isItem).map((b) => [b, s]));
  const limits = best(rank(bullets, question, ([b]) => [[b, 1]]).filter((r) => (nearby.length || platformsIn(r.item[0]).some((p) => platforms.includes(p))) && (r.hits > 1 || (nearby.length && words(beyond).some((w) => words(r.item[0]).includes(w))))), 0.7, 2);
  const faq = best(rank(FAQ, asked.filter((w) => !within(SUBJECT)(w)).join(" "), (s) => [[s.title, 1]]), 1, 1, 2);
  const start = limits.length ? [] : best(rank(promptsFor(platforms), question, (p) => [[`${p.title} ${p.text}`, 1]]), 0.6, 2, 2)
    .filter((p) => PARTIAL || !tools.length || tools.some((t) => promptsWith(t.name).includes(p)));
  if (!tools.length && !limits.length && !faq.length && !start.length && !platforms.length) throw new Wrong(`Nothing here matches "${question}". Try other words, or call list_hosted_tools for the groups.`);
  const known = within([offered, ...PROMPTS.map((p) => p.text), ...bullets.map(([b]) => b), ...faq.map((s) => s.title), ...platforms.map((r) => r.Platform)].join(" "));
  const unknown = asked.filter((w) => words(w).length && !known(w));
  const prompted = start.length && `## A prompt to start from\n\n${start.map(showPrompt).join("\n\n")}`;
  return answer(`# Tools for: ${question}`,
    platforms.length && !nearby.length ? "The tools of this platform are not listed in this repository. Open the link below before you say what is possible."
      : unknown.length && `No tool, limit or prompt here mentions: ${unknown.join(", ")}. The matches below cover only the rest of the question.`,
    PARTIAL && prompted,
    limits.length && `## Check first: ${limits[0][1].title.toLowerCase()}\n\n${limits.map(([b, s]) => render([b], s.file)).join("\n")}`,
    platforms.length && `## Platform address\n\n${addresses(platforms)}`,
    tools.length && `## Tools\n\n${tools.map((t) => `${line(t)} Group: ${t.group}.`).join("\n")}`,
    !platforms.length && PARTIAL.replace("these platforms", "the 14 platforms").replace("the page in the table", "the links from list_hosted_tools"),
    faq.length && faq.map(section).join("\n\n"),
    !PARTIAL && prompted,
    `Matched by words, so read the descriptions before you choose. ${RUNS}`, source(...tools.map((t) => t.file), ...limits.map(([, s]) => s.file), ...start.map((p) => p.file), "README.md"));
}

const limits = () => answer(`# Limits of ${HOSTED}`, ...[...LIMITS, ...CHECKS.filter((s) => s.file === "README.md"), ...ACCESS]
  .map((s) => (s.file === "README.md" ? section(s) : section({ ...s, title: `${platformOf(s.file)}: ${s.title}` }))), source(...LIMITS.map((s) => s.file)));

function troubleshoot({ problem }) {
  if (!problem) return answer(`# Problems covered for ${HOSTED}`, FIXES.map((s) => `- ${s.title}`).join("\n"), "Call again with the problem in your own words.", source(...FIXES.map((s) => s.file)));
  const found = best(rank(FIXES, problem, (s) => [[s.title, 3], [s.blocks.join(" "), 1]]), 0.5, 3);
  if (!found.length) throw new Wrong(`No page here covers "${problem}". Topics: ${FIXES.map((s) => s.title).join("; ")}. Otherwise open an issue at ${REPO}/issues/new, without tokens or account details.`);
  return answer(`# Closest answers for: ${problem}`, ...found.map(section), `Not it? Open an issue at ${REPO}/issues/new, without tokens or account details, or write to support@paidsync.ai.`, source(...found.map((s) => s.file)));
}

function prompts({ task }) {
  const platforms = task ? platformsIn(task) : [];
  const found = task ? best(rank(promptsFor(platforms), task, (p) => [[p.title, 2], [`${p.text} ${p.notes.join(" ").replace(/_/g, " ")}`, 1]]), 0.5, 4) : PROMPTS;
  if (!found.length) throw new Wrong(`No prompt here matches "${task}". ${platforms.length ? `More may be here:\n${addresses(platforms)}\n` : ""}Prompts cover: ${PROMPTS.map((p) => p.title).join("; ")}.`);
  return answer(`# Prompts for ${HOSTED}`, ...found.map(showPrompt), `Paste one into an app that is connected to ${ADDRESS}. This help server cannot run them.`, source(found[0].file));
}

// ---------- the tools of this help server ----------

const text = (description, more = {}) => ({ type: "string", minLength: 1, maxLength: 500, description, ...more });
const NOTE = "Answers from this repository's files, without an account or a network call.";
const HELP = [
  ["get_setup_steps", "Get set-up steps for an app", setup, ["app"],
    `Returns the steps to add ${HOSTED} to one AI app and sign in: the command or config to copy, then how to connect the platform. Use it before the hosted server is connected. It gives instructions and installs nothing. ${NOTE}`,
    { app: text("The AI app to set up.", { enum: APP_NAMES }) }],
  ["list_hosted_tools", "List the hosted server's tools", listTools, [],
    `Lists the tools ${HOSTED} offers, by group, and whether each one reads or changes something. Without arguments you get groups and names; with a group or a kind you also get what each tool does. ${ADDRESSES.length ? "For most platforms it gives the address and a link, because their tools are listed in other repositories. " : ""}Use find_hosted_tool when you have a task and no name. ${NOTE} The listed tools run at the hosted address, not here.`,
    { group: text("Only this group. Leave out for all groups.", { enum: GROUPS }), kind: text("Only tools that read, that change the account, or that handle the connection.", { enum: ["read", "change", "connection"] }) }],
  ["describe_hosted_tool", "Explain one hosted tool", describe, ["name"],
    `Explains one tool of ${HOSTED}: what it does, whether it changes the account, whether it shows a preview first, which confirmations it needs, and prompts that use it. Use it when you know the tool's name. ${NOTE} It does not run the tool.`,
    { name: text(`Exact tool name, for example ${TOOLS.find((t) => t.kind === "read" && /performance|report|analytics|list/.test(t.name))?.name ?? "connect_platform"}.`) }],
  ["find_hosted_tool", "Find the hosted tool for a task", find, ["question"],
    `Finds which tools of ${HOSTED} fit a task written in plain words, with the limits that may stop it and a prompt to start from. Matches words, not meaning, so it returns up to five candidates. ${NOTE} It does not do the task.`,
    { question: text("The task or question in English, for example: pause a campaign that spends too much.") }],
  ["get_limits", "Get limits and checks", limits, [],
    `Returns what ${HOSTED} cannot do, which changes ask for a preview or a confirmation, and the access your platform login needs. Use it before promising that a job can be done. ${NOTE}`, {}],
  ["troubleshoot", "Fix a problem", troubleshoot, [],
    `Returns the closest known fixes for a problem with ${HOSTED}, such as a missing account, a refused change or a lost sign-in. Without a problem it lists the topics. ${NOTE} It cannot look at your account or your connection.`,
    { problem: text("What goes wrong, in English. Include the error text if there is one, never a token.") }],
  ["get_example_prompts", "Get example prompts", prompts, [],
    `Returns prompts to paste into an app connected to ${HOSTED}, with the tools each one uses. Use it for ideas or for the wording of a request. ${NOTE} It does not run the prompts.`,
    { task: text("Only prompts about this, for example: budget. Leave out for all.") }],
].map(([name, title, run, required, description, properties]) => ({
  run,
  spec: {
    name, title, description,
    inputSchema: { type: "object", properties, ...(required.length ? { required } : {}), additionalProperties: false },
    annotations: { title, readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  },
}));

const INSTRUCTIONS = `This is a help server. It answers questions about ${HOSTED} from the documentation in ${REPO}: set-up, tools, limits, fixes and prompts. It has no account and cannot read or change an ad account. The server that does is ${ADDRESS}; add that address to your app and sign in to use it. Tool names returned here belong to the hosted server and cannot be called on this one.`;

function call({ name, arguments: given }) {
  const args = given ?? {};
  const tool = HELP.find((t) => t.spec.name === name);
  if (!tool) throw Object.assign(new Error(`Unknown tool: ${name}`), { code: -32602 });
  const { properties, required = [] } = tool.spec.inputSchema;
  try {
    for (const [key, value] of Object.entries(args)) {
      if (!Object.hasOwn(properties, key)) throw new Wrong(`Unknown argument "${key}". Allowed: ${Object.keys(properties).join(", ") || "none"}.`);
      if (typeof value !== "string" || !value.trim() || value.length > 500) throw new Wrong(`"${key}" must be text of 1 to 500 characters.`);
    }
    for (const key of required) if (!Object.hasOwn(args, key)) throw new Wrong(`"${key}" is missing. ${properties[key].description}${properties[key].enum ? ` One of: ${properties[key].enum.join(", ")}.` : ""}`);
    if (args.kind && !properties.kind.enum.includes(args.kind)) throw new Wrong(`"kind" must be one of: ${properties.kind.enum.join(", ")}.`);
    return { content: [{ type: "text", text: tool.run(args) }], isError: false };
  } catch (e) {
    if (!(e instanceof Wrong)) throw e;
    return { content: [{ type: "text", text: e.message }], isError: true };
  }
}

// ---------- MCP over stdio ----------

// Revisions up to 2025-11-25 open with initialize. From 2026-07-28 every request carries its version instead.
const MODERN = "2026-07-28";
const OLDER = ["2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05"];
const INFO = { name: pkg.name, title: `${SUBJECT} help (documentation only)`, version: pkg.version };
const fail = (code, message, data) => { throw Object.assign(new Error(message), { code, data }); };

function handle({ method, params: given }) {
  const params = given ?? {};
  const version = params._meta?.["io.modelcontextprotocol/protocolVersion"];
  if (version && version !== MODERN) fail(-32022, "Unsupported protocol version", { supported: [MODERN], requested: version });
  const result = (body, cached) => (version ? {
    resultType: "complete", ...body, ...(cached ? { ttlMs: 3600000, cacheScope: "public" } : {}),
    _meta: { "io.modelcontextprotocol/serverInfo": INFO },
  } : body);
  const capabilities = { tools: {} };
  if (method === "initialize" && !version) {
    return { protocolVersion: OLDER.includes(params.protocolVersion) ? params.protocolVersion : OLDER[0], capabilities, serverInfo: INFO, instructions: INSTRUCTIONS };
  }
  if (method === "server/discover" && version) return result({ supportedVersions: [MODERN], capabilities, instructions: INSTRUCTIONS }, true);
  if (method === "ping" && !version) return {};
  if (method === "tools/list") return result({ tools: HELP.map((t) => t.spec) }, true);
  if (method === "tools/call") return result(call(params));
  return fail(-32601, `Method not found: ${method}`);
}

function respond(message) {
  const id = message?.id;
  const named = typeof id === "string" || typeof id === "number";
  const error = (code, text, data) => ({ jsonrpc: "2.0", id: named ? id : null, error: { code, message: text, ...(data ? { data } : {}) } });
  if (message?.jsonrpc !== "2.0" || typeof message.method !== "string" || (id !== undefined && !named)) return error(-32600, "Invalid request");
  if (id === undefined) return null; // A notification gets no answer.
  try {
    return { jsonrpc: "2.0", id, result: handle(message) };
  } catch (e) {
    if (!e.code) console.error(e);
    return e.code ? error(e.code, e.message, e.data) : error(-32603, "Internal error");
  }
}

const send = (message) => message && process.stdout.write(`${JSON.stringify(message)}\n`);
process.stdout.on("error", () => process.exit(0));
createInterface({ input: process.stdin }).on("line", (raw) => {
  if (!raw.trim()) return;
  let message;
  try {
    message = JSON.parse(raw);
  } catch {
    return send({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } });
  }
  if (!Array.isArray(message) || !message.length) return send(respond(message));
  const answers = message.map(respond).filter(Boolean); // Batches exist in revision 2025-03-26 only.
  return send(answers.length ? answers : null);
});
