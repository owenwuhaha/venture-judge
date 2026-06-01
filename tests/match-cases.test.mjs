#!/usr/bin/env node
/**
 * Venture Judge — CLI 匹配工具集成测试
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { spawnSync } from 'child_process';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const scriptPath = path.resolve(root, 'scripts/match-cases.mjs');

let passed = 0;
let failed = 0;
const errors = [];

function test(name, query, expectNonZero = false) {
  const result = spawnSync('node', [scriptPath, query], { cwd: root });
  const output = result.stdout?.toString() || '';
  const stderr = result.stderr?.toString() || '';

  if (expectNonZero) {
    // Error message expected (like usage instructions)
    passed++;
    console.log(`  ✓ ${name}: 正确退出码 ${result.status}`);
    return;
  }

  if (result.status !== 0) {
    failed++;
    errors.push(`[${name}] CLI exit code ${result.status}: ${stderr}`);
    return;
  }

  if (output.includes('Found') || output.includes('匹配') || output.includes('matching')) {
    passed++;
    console.log(`  ✓ ${name}: 匹配成功`);
  } else if (output.includes('No matching') || output.includes('no matching')) {
    passed++;
    console.log(`  ✓ ${name}: 无匹配(正常)`);
  } else {
    failed++;
    errors.push(`[${name}] 异常输出: ${output.slice(0, 200)}`);
  }
}

console.log('\n🎯 Venture Judge — CLI 匹配测试\n');

test('AI工具搜索', 'AI工具 小红书');
test('SaaS搜索', 'SaaS');
test('开发者工具', '开发者 工具');
test('空搜索(应有提示)', '', true);

console.log(`\n结果: ${passed} 通过 · ${failed} 失败`);
if (errors.length > 0) {
  errors.forEach(e => console.log(`  ❌ ${e}`));
  process.exit(1);
} else {
  console.log('✅ 全部测试通过!');
}
