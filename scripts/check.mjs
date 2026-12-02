#!/usr/bin/env node
/**
 * 案例与接口自检：node scripts/check.mjs
 *
 * 做两件事：
 *   1. 校验 cases/*.json 的格式（spec 第 9 节），防止两人用不同结构各写一套；
 *   2. 尝试用 example-basic 跑一遍核心接口，把还没实现的部分按负责人列出来。
 * 不替换测试：算法正确性由 tests/ 负责。
 */
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const casesDir = path.join(root, 'cases');

const MAX_OPS = 20;
const errors = [];
const warnings = [];
const rows = [];

const files = (await readdir(casesDir))
  .filter((f) => f.endsWith('.json') && f !== 'presets.json')
  .sort();

for (const file of files) {
  const rel = `cases/${file}`;
  const caseId = file.replace(/\.json$/, '');
  let data;
  try {
    data = JSON.parse(await readFile(path.join(casesDir, file), 'utf8'));
  } catch (e) {
    errors.push(`${rel}: JSON 解析失败 — ${e.message}`);
    continue;
  }

  const bad = [];
  if (data.caseId !== caseId) bad.push(`caseId 应等于文件名 "${caseId}"，实际 "${data.caseId}"`);
  if (!Number.isInteger(data.size) || data.size <= 0) bad.push('size 必须是正整数');
  if (typeof data.desc !== 'string' || !data.desc.trim()) bad.push('缺少 desc');
  if (!Array.isArray(data.ops)) bad.push('ops 必须是数组');

  const ops = Array.isArray(data.ops) ? data.ops : [];
  if (ops.length > MAX_OPS) warnings.push(`${rel}: ${ops.length} 步，超过题面 ${MAX_OPS} 步`);

  const seen = new Map();
  ops.forEach((op, i) => {
    const at = `第 ${i + 1} 步`;
    if (op?.op === 'alloc') {
      if (!Number.isInteger(op.id) || op.id <= 0) bad.push(`${at}: alloc 缺少正整数 id`);
      else if (seen.has(op.id)) bad.push(`${at}: id ${op.id} 重复申请`);
      else seen.set(op.id, true);
      if (!Number.isInteger(op.size) || op.size <= 0) bad.push(`${at}: alloc 的 size 必须是正整数`);
    } else if (op?.op === 'free') {
      if (!Number.isInteger(op.id)) bad.push(`${at}: free 缺少整数 id`);
      else if (!seen.has(op.id)) bad.push(`${at}: 释放了从未申请的 id ${op.id}`);
      else seen.delete(op.id);
    } else {
      bad.push(`${at}: op 只能是 "alloc" 或 "free"，实际 "${op?.op}"`);
    }
  });

  errors.push(...bad.map((b) => `${rel}: ${b}`));
  rows.push({
    name: caseId,
    size: data.size,
    ops: ops.length,
    state: bad.length ? '格式错误' : ops.length === 0 ? '待填写' : '就绪',
  });
}

// ── 打印案例表 ────────────────────────────────────────────
const mark = { 就绪: '✓', 待填写: '·', 格式错误: '✗' };
console.log('\n案例');
for (const r of rows) {
  const ops = r.ops === 0 ? 'ops 为空' : `${r.ops} 步`;
  console.log(`  ${mark[r.state]} ${r.name.padEnd(20)} ${String(r.size).padStart(4)}B  ${ops.padEnd(8)} ${r.state}`);
}

// ── 尝试跑一遍接口 ────────────────────────────────────────
console.log('\n核心接口');
const basic = rows.find((r) => r.name === 'example-basic');
if (!basic) {
  warnings.push('cases/example-basic.json 缺失，无法验证接口');
} else {
  try {
    const { runCase } = await import('../src/core/runner.js');
    const caseObj = JSON.parse(await readFile(path.join(casesDir, 'example-basic.json'), 'utf8'));
    const first = runCase(caseObj, 'first');
    const best = runCase(caseObj, 'best');
    console.log(`  ✓ 跑通 example-basic：${first.trace.length} 条轨迹，最终 freeTotal=${first.final.blocks.reduce((s, b) => s + (b.state === 'free' ? b.size : 0), 0)}`);
    const diverge = first.trace.findIndex((s, i) => JSON.stringify(s.blocks) !== JSON.stringify(best.trace[i].blocks));
    console.log(diverge === -1 ? '  · 两种策略在这组样例上不分叉（符合预期）' : `  · 两种策略在第 ${diverge} 步分叉`);
  } catch (e) {
    console.log(`  ✗ ${e.message}`);
    console.log('    以上未实现的接口按文件头的负责人分工，实现后重跑本脚本。');
    if (!e.message.startsWith('TODO')) throw e;
  }
}

// ── 汇总 ─────────────────────────────────────────────────
if (warnings.length) {
  console.log('\n提示');
  for (const w of warnings) console.log(`  · ${w}`);
}
if (errors.length) {
  console.log(`\n错误 ${errors.length} 条`);
  for (const e of errors) console.log(`  ✗ ${e}`);
  process.exit(1);
}
console.log('\n格式检查通过。\n');
