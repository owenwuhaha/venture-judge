#!/usr/bin/env node
/**
 * Venture Judge — 案例库验证器
 * 验证 knowledge/cases/ 下所有 JSONL 文件的格式正确性
 * 
 * 三种格式的 schema:
 *   gold:     { id, case_id, score, why_gold, reusable_lessons, applicable_to, warning_flags }
 *   normalized: { id, raw_ids, name, founder_type, geography, target_user, product_form, route, ... }
 *   raw:      { id, source_id, url, title, captured_at, language, raw_signal, evidence_type, rights_note }
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');

let passed = 0;
let failed = 0;
const errors = [];

function check(condition, msg) {
  if (condition) { passed++; } else { failed++; errors.push(msg); }
}

function loadLines(filePath) {
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, 'utf-8').trim();
  return raw.split('\n').filter(Boolean);
}

function validateJSONL(filePath, label, schemaCheck) {
  const lines = loadLines(filePath);
  if (!lines) { check(false, `[${label}] 文件不存在: ${filePath}`); return 0; }
  
  check(lines.length > 0, `[${label}] 应有至少1条记录，实际0条`);
  
  for (let i = 0; i < lines.length; i++) {
    try {
      const obj = JSON.parse(lines[i]);
      check(typeof obj === 'object' && obj !== null, `[${label}] 第${i+1}行应为JSON对象`);
      check(typeof obj.id === 'string' && obj.id.length > 0, `[${label}] 第${i+1}行: id字段缺失或为空`);
      
      // Schema-specific checks
      if (schemaCheck) schemaCheck(obj, label, i);
    } catch (e) {
      check(false, `[${label}] 第${i+1}行JSON解析失败: ${e.message}`);
    }
  }
  console.log(`  ✓ ${label}: ${lines.length} 条记录`);
  return lines.length;
}

// Schema checks
function goldSchema(obj, label, i) {
  check(typeof obj.score === 'number' && obj.score > 0, `[${label}] 第${i+1}行: score字段缺失或无效`);
  check(Array.isArray(obj.reusable_lessons), `[${label}] 第${i+1}行: reusable_lessons应为数组`);
  check(Array.isArray(obj.applicable_to), `[${label}] 第${i+1}行: applicable_to应为数组`);
}

function normalizedSchema(obj, label, i) {
  check(typeof obj.name === 'string' && obj.name.length > 0, `[${label}] 第${i+1}行: name字段缺失或为空`);
  check(typeof obj.summary === 'string' && obj.summary.length > 0, `[${label}] 第${i+1}行: summary字段缺失`);
}

function rawSchema(obj, label, i) {
  check(typeof obj.title === 'string' && obj.title.length > 0, `[${label}] 第${i+1}行: title字段缺失或为空`);
  check(typeof obj.url === 'string' && obj.url.length > 0, `[${label}] 第${i+1}行: url字段缺失`);
}

console.log('\n🧪 Venture Judge — 完整性验证\n');

console.log('[1/4] 根目录文件检查');
const rootFiles = ['README.md', 'README.zh.md', 'SKILL.md', 'LICENSE', 'CHANGELOG.md', 'CONTRIBUTING.md', 'package.json', '.gitignore'];
for (const f of rootFiles) check(fs.existsSync(path.resolve(root, f)), `根文件 ${f} 存在`);
console.log(`  ✓ 根目录: ${rootFiles.length} 个文件`);

console.log('\n[2/4] 案例库检查');
let totalCases = 0;
totalCases += validateJSONL(
  path.resolve(root, 'knowledge/cases/gold/gold-cases.jsonl'),
  'gold-cases', goldSchema
);
totalCases += validateJSONL(
  path.resolve(root, 'knowledge/cases/normalized/normalized-cases.jsonl'),
  'normalized-cases', normalizedSchema
);
totalCases += validateJSONL(
  path.resolve(root, 'knowledge/cases/raw/raw-cases.jsonl'),
  'raw-cases', rawSchema
);

console.log('\n[3/4] 参考文档检查');
const refDir = path.resolve(root, 'references');
const refFiles = fs.readdirSync(refDir).filter(f => f.endsWith('.md'));
check(refFiles.length >= 14, `references/ 应有至少14个md文件，实际${refFiles.length}个`);
console.log(`  ✓ references/: ${refFiles.length} 个文档`);

console.log('\n[4/4] 模板检查');
check(fs.existsSync(path.resolve(root, 'templates/report/index.html')), 'report/index.html 存在');
check(fs.existsSync(path.resolve(root, 'templates/report/style.css')), 'report/style.css 存在');
console.log('  ✓ templates/report/');

console.log('\n' + '='.repeat(40));
console.log(`结果: ${passed} 通过 · ${failed} 失败 · ${totalCases} 案例`);
if (errors.length > 0) {
  console.log('\n⚠️  失败详情:');
  errors.forEach(e => console.log(`  ❌ ${e}`));
  process.exit(1);
} else {
  console.log('✅ 全部验证通过!');
}
