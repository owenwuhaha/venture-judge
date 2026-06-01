#!/usr/bin/env node
/**
 * Venture Judge — Case Matching CLI
 * 
 * Usage:
 *   node scripts/match-cases.mjs "AI工具 小红书 商家"
 * 
 * Matches user input against the gold cases and normalized cases.
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const GOLD_PATH = path.resolve(__dirname, '../knowledge/cases/gold/gold-cases.jsonl');
const NORM_PATH = path.resolve(__dirname, '../knowledge/cases/normalized/normalized-cases.jsonl');

function loadJsonl(filePath) {
  if (!fs.existsSync(filePath)) return [];
  const raw = fs.readFileSync(filePath, 'utf-8').trim();
  return raw.split('\n').filter(Boolean).map(l => JSON.parse(l));
}

function normalizeFields(caseItem) {
  const id = caseItem.id || caseItem.case_id || '';
  const name = caseItem.name || (id.startsWith('gold_') ? id.replace('gold_', '').replace(/_/g, ' ') : id);
  const summary = caseItem.summary || caseItem.why_gold || '';

  return {
    id,
    name,
    summary,
    applicable_to: caseItem.applicable_to || [],
    target_user: caseItem.target_user || [],
    product_form: caseItem.product_form || [],
    route: caseItem.route || [],
    pricing: caseItem.pricing || [],
    type: caseItem.type || 'success',
  };
}

function scoreMatch(query, caseItem) {
  const n = normalizeFields(caseItem);
  let score = 0;
  const q = query.toLowerCase();
  const searchTexts = [
    n.name,
    n.summary,
    ...n.applicable_to,
    ...n.target_user,
    ...n.product_form,
    ...n.route,
    ...n.pricing,
  ].filter(Boolean).join(' ').toLowerCase();

  // Direct substring match
  if (searchTexts.includes(q)) score += 5;

  // Token-based matching
  const tokens = q.split(/[\s,，、:：]+/).filter(Boolean);
  for (const token of tokens) {
    if (searchTexts.includes(token)) score += 3;
  }

  return { ...n, matchScore: score };
}

function matchCases(query, topN = 5) {
  const gold = loadJsonl(GOLD_PATH);
  const norm = loadJsonl(NORM_PATH);
  const all = [...gold, ...norm];

  const scored = all
    .map(c => scoreMatch(query, c))
    .sort((a, b) => b.matchScore - a.matchScore)
    .filter(c => c.matchScore > 0)
    .slice(0, topN);
  return scored;
}

function prettyPrint(results) {
  if (results.length === 0) {
    console.log('\n📂 No matching cases found.\n');
    return;
  }
  console.log(`\n📂 Found ${results.length} matching case(s):\n`);
  for (const c of results) {
    const icon = c.type === 'warning' ? '🔴 警示' : '🟢 成功';
    console.log(`${icon} | ${c.name} (${c.id})`);
    console.log(`  匹配领域: ${c.applicable_to.join(', ') || 'N/A'}`);
    console.log(`  目标用户: ${(c.target_user || []).join(', ') || 'N/A'}`);
    console.log(`  匹配度: ${c.matchScore.toFixed(1)}`);
    console.log(`  摘要: ${c.summary.slice(0, 120)}...`);
    console.log('');
  }
}

// CLI
const args = process.argv.slice(2);
const query = args.join(' ');

if (!query) {
  console.log('Usage: node scripts/match-cases.mjs "<search query>"');
  console.log('Example: node scripts/match-cases.mjs "AI tool for creators"');
  process.exit(1);
}

const results = matchCases(query);
prettyPrint(results);
