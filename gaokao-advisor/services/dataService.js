/**
 * 数据服务层 — 高校招生数据获取
 *
 * 优先级：① localStorage缓存  ② 用户CSV导入  ③ 静态内置数据
 *
 * 关于"真实API"现状：
 *   - 掌上志愿、夸克志愿：无公开API，需付费账号+逆向抓包，不建议
 *   - 阳光高考(chsi.com.cn)：官方平台，有CORS限制，无文档化接口
 *   - 可对接的合规途径：
 *     a) 教育部"全国高等学校名单"开放数据（只含院校基本信息）
 *     b) 省级招办官网 PDF/Excel（需手动导入）
 *     c) 付费API（志愿填报SaaS，如掌上志愿企业版）
 *
 * 本实现：完整缓存架构 + CSV导入 + 静态回退
 */

import { UNIVERSITIES_FULL } from '../data/universities_full.js';

const CACHE_KEY   = 'gaokao_scores_cache';
const CACHE_TTL   = 24 * 60 * 60 * 1000; // 24 小时

// ============ 缓存层 ============

function readCache() {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const { ts, data } = JSON.parse(raw);
    if (Date.now() - ts > CACHE_TTL) { localStorage.removeItem(CACHE_KEY); return null; }
    return data;
  } catch { return null; }
}

function writeCache(data) {
  try { localStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data })); }
  catch { /* storage full — skip */ }
}

function clearCache() { localStorage.removeItem(CACHE_KEY); }

// ============ 用户CSV导入 ============

/**
 * 解析用户从省招办网站复制/下载的分数线 CSV
 *
 * 期望格式（第一行为表头，顺序不限）：
 *   学校名称, 专业组/招生计划, 最低分, 最低位次, 省份, 年份, 科类
 *
 * 示例：
 *   清华大学,计算机类,677,312,广东,2024,物理
 *
 * @param {string} csvText
 * @returns {{ records: AdmissionRecord[], errors: string[] }}
 */
export function parseImportedCSV(csvText) {
  const lines = csvText.trim().split('\n').map(l => l.trim()).filter(Boolean);
  if (lines.length < 2) return { records: [], errors: ['CSV 内容为空或只有表头'] };

  const headers = lines[0].split(',').map(h => h.trim());
  const colIdx = {
    name:    findCol(headers, ['学校名称','院校名称','学校','院校']),
    score:   findCol(headers, ['最低分','录取分数','投档线','分数']),
    rank:    findCol(headers, ['最低位次','位次','排名']),
    province:findCol(headers, ['省份','生源地']),
    year:    findCol(headers, ['年份','招生年份']),
    stream:  findCol(headers, ['科类','文理','选科']),
    major:   findCol(headers, ['专业组','专业','招生计划']),
  };

  const errors = [];
  const records = [];

  for (let i = 1; i < lines.length; i++) {
    const cols = lines[i].split(',').map(c => c.trim());
    const name  = cols[colIdx.name]  || '';
    const score = parseInt(cols[colIdx.score]);
    const rank  = parseInt(cols[colIdx.rank]);
    if (!name || isNaN(score)) { errors.push(`第${i+1}行：缺少学校名称或分数`); continue; }

    records.push({
      universityName: name,
      score,
      rank:     isNaN(rank) ? null : rank,
      province: cols[colIdx.province] || '',
      year:     parseInt(cols[colIdx.year]) || new Date().getFullYear() - 1,
      stream:   normalizeStream(cols[colIdx.stream] || ''),
      major:    cols[colIdx.major]   || '',
    });
  }

  return { records, errors };
}

function findCol(headers, candidates) {
  for (const c of candidates) {
    const idx = headers.findIndex(h => h.includes(c));
    if (idx >= 0) return idx;
  }
  return -1;
}

function normalizeStream(raw) {
  if (/历史|文科/.test(raw)) return 'liberal';
  if (/物理|理科/.test(raw)) return 'science';
  return 'science';
}

// ============ 导入数据持久化 ============

const IMPORT_KEY = 'gaokao_imported_scores';

export function saveImportedRecords(records) {
  try {
    const existing = loadImportedRecords();
    const merged   = deduplicateRecords([...existing, ...records]);
    localStorage.setItem(IMPORT_KEY, JSON.stringify(merged));
    return { saved: merged.length, added: merged.length - existing.length };
  } catch { return { saved: 0, added: 0 }; }
}

export function loadImportedRecords() {
  try { return JSON.parse(localStorage.getItem(IMPORT_KEY) || '[]'); }
  catch { return []; }
}

export function clearImportedRecords() { localStorage.removeItem(IMPORT_KEY); }

function deduplicateRecords(records) {
  const seen = new Set();
  return records.filter(r => {
    const key = `${r.universityName}|${r.province}|${r.year}|${r.stream}`;
    if (seen.has(key)) return false;
    seen.add(key); return true;
  });
}

// ============ 分数线查询接口 ============

/**
 * 查询某院校在某省的历史录取分数线
 * @returns {{ source: 'imported'|'builtin', records: AdmissionRecord[] }}
 */
export function queryAdmissionScores(universityName, province, stream = 'science') {
  // 1. 优先用导入数据
  const imported = loadImportedRecords().filter(r =>
    r.universityName.includes(universityName) &&
    (!province || r.province === province) &&
    r.stream === stream
  );
  if (imported.length > 0) return { source: 'imported', records: imported };

  // 2. 回退静态内置（只有 rankPercentile，换算成近似分数区间）
  const univ = UNIVERSITIES_FULL.find(u =>
    u.name.includes(universityName) || universityName.includes(u.shortName)
  );
  if (!univ) return { source: 'builtin', records: [] };

  return {
    source: 'builtin',
    records: [{
      universityName: univ.name,
      province: province || '全国',
      year: 2024,
      stream,
      rankPercentile: univ.rankPercentile,
      note: '内置估算数据（基于近年录取位次比），建议导入省招办真实数据',
    }],
  };
}

// ============ 导入状态摘要 ============

export function getImportSummary() {
  const records = loadImportedRecords();
  if (records.length === 0) return null;
  const years    = [...new Set(records.map(r => r.year))].sort().reverse();
  const provinces= [...new Set(records.map(r => r.province))];
  const schools  = [...new Set(records.map(r => r.universityName))];
  return { total: records.length, years, provinces, schools: schools.length };
}

// ============ 外部 API 适配器骨架 ============
// 若未来对接掌上志愿企业版或其他合规API，在此实现

export class ApiAdapter {
  constructor(config = {}) {
    this.baseUrl = config.baseUrl || '';
    this.apiKey  = config.apiKey  || '';
    this.enabled = !!(config.baseUrl && config.apiKey);
  }

  async fetchScores(univName, province, year, stream) {
    if (!this.enabled) return null;
    try {
      const url = `${this.baseUrl}/admission-scores`
        + `?name=${encodeURIComponent(univName)}&province=${province}&year=${year}&stream=${stream}`;
      const res = await fetch(url, {
        headers: { 'Authorization': `Bearer ${this.apiKey}`, 'Content-Type': 'application/json' },
      });
      if (!res.ok) return null;
      const json = await res.json();
      // 写入缓存
      const cache = readCache() || {};
      cache[`${univName}|${province}|${year}|${stream}`] = { data: json, ts: Date.now() };
      writeCache(cache);
      return json;
    } catch { return null; }
  }
}

export { clearCache, readCache };
