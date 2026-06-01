#!/usr/bin/env node
/**
 * Venture Judge — 引�?一致性验证器
 * 验证 SKILL.md 中声明的文件路径与实际文件路径一致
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

// 从 SKILL.md 提取所有引用的文件路径
const skillPath = path.resolve(root, 'SKILL.md');
check(fs.existsSync(skillPath), 'SKILL.md 存在');

if (fs.existsSync(skillPath)) {
  const content = fs.readFileSync(skillPath, 'utf-8');

  // 匹配所有 references/ 下的文件
  const refMatches = content.matchAll(/`references\/([^`]+)`/g);
  for (const m of refMatches) {
    const f = path.resolve(root, 'references', m[1]);
    check(fs.existsSync(f), `引用文件 references/${m[1]} 存在`);
  }

  // 匹配所有 knowledge/ 下的文件
  const knowMatches = content.matchAll(/`knowledge\/([^`]+)`/g);
  for (const m of knowMatches) {
    const f = path.resolve(root, 'knowledge', m[1]);
    check(fs.existsSync(f), `引用文件 knowledge/${m[1]} 存在`);
  }

  // 匹配所有 templates/ 下的文件
  const tplMatches = content.matchAll(/`templates\/([^`]+)`/g);
  for (const m of tplMatches) {
    const f = path.resolve(root, 'templates', m[1]);
    check(fs.existsSync(f), `引用文件 templates/${m[1]} 存在`);
  }
}

console.log('\n🔗 Venture Judge — 引用一致性验证\n');
console.log(`检查了 ${passed + failed} 个引用路径`);
console.log(`结果: ${passed} 通过 · ${failed} 失��`);

if (errors.length > 0) {
  console.log('\n⚠️  失败详情:');
  errors.forEach(e => console.log(`  ❌ ${e}`));
  process.exit(1);
} else {
  console.log('✅ 全部引用路径一致!');
}
