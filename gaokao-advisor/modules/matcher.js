// 冲稳保选校算法 — 基于全省位次法
import { UNIVERSITIES_FULL as UNIVERSITIES } from '../data/universities_full.js';
import { MAJORS } from '../data/majors.js';

/**
 * 根据原始分数和省份计算全省理论位次百分比
 * 实际系统应调用真实一分一段表，此处用正态分布近似
 * @param {number} score      - 高考分数
 * @param {number} fullScore  - 满分（750 或各省实际满分）
 * @param {string} province   - 省份
 * @param {string} stream     - 'science' | 'liberal'
 */
function estimateRankPercentile(score, fullScore = 750, province, stream = 'science') {
  // 理科/物理首选：各省均值与标准差（基于近年一分一段表估算）
  const scienceStats = {
    '北京': { mean: 480, std: 80 }, '上海': { mean: 470, std: 75 },
    '浙江': { mean: 490, std: 85 }, '江苏': { mean: 485, std: 80 },
    '广东': { mean: 460, std: 85 }, '河南': { mean: 455, std: 88 },
    '山东': { mean: 465, std: 82 }, '湖北': { mean: 475, std: 80 },
    '四川': { mean: 462, std: 83 }, '陕西': { mean: 458, std: 82 },
    '湖南': { mean: 460, std: 84 }, '安徽': { mean: 458, std: 85 },
    '福建': { mean: 462, std: 82 }, '辽宁': { mean: 460, std: 82 },
    '重庆': { mean: 458, std: 83 }, '河北': { mean: 455, std: 85 },
    default: { mean: 460, std: 83 },
  };
  // 文科/历史首选：均值整体低约20分，标准差稍窄
  const liberalStats = Object.fromEntries(
    Object.entries(scienceStats).map(([k, v]) => [k, { mean: v.mean - 20, std: v.std - 5 }])
  );

  const statsTable = stream === 'liberal' ? liberalStats : scienceStats;
  const stat = statsTable[province] || statsTable.default;

  // 满分不是750时等比缩放分数到750基准
  const normalizedScore = fullScore !== 750 ? score * (750 / fullScore) : score;
  const z = (normalizedScore - stat.mean) / stat.std;

  // 标准正态CDF近似（Abramowitz & Stegun）
  const cdf = standardNormalCDF(z);

  // 位次百分比 = 1 - CDF（排名越靠前，百分比越小）
  return Math.max(0.0001, Math.min(0.9999, 1 - cdf));
}

function standardNormalCDF(x) {
  const a1 = 0.254829592, a2 = -0.284496736, a3 = 1.421413741;
  const a4 = -1.453152027, a5 = 1.061405429, p = 0.3275911;
  const sign = x < 0 ? -1 : 1;
  x = Math.abs(x) / Math.sqrt(2);
  const t = 1.0 / (1.0 + p * x);
  const y = 1.0 - (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t * Math.exp(-x * x);
  return 0.5 * (1.0 + sign * y);
}

/**
 * 冲稳保选校
 * @param {Object} params
 *   score, province, stream, selectedMajors (专业id数组), topN (每档数量)
 * @returns {{ reach, match, safety }}
 */
function matchUniversities(params) {
  const {
    score,
    province,
    stream = 'science',
    selectedMajors = [],
    topN = 4,
    manualRankPercentile = null,  // 可直接传入位次百分比
  } = params;

  const userPercentile = manualRankPercentile != null
    ? manualRankPercentile
    : estimateRankPercentile(score, 750, province, stream);

  // 三档分位阈值 — 连续无间隙的半开区间，确保每所学校只属于一档
  // 冲：rankPercentile 在 [0.30x, 0.78x) —— 比用户难，录取风险较高
  // 稳：rankPercentile 在 [0.78x, 1.30x) —— 与用户水平相当
  // 保：rankPercentile 在 [1.30x, 2.00x] —— 比用户容易，安全选择
  const reachLo  = userPercentile * 0.30;
  const reachHi  = userPercentile * 0.78;  // 不含上限
  const matchLo  = userPercentile * 0.78;  // 与 reachHi 无缝衔接
  const matchHi  = userPercentile * 1.30;  // 不含上限
  const safetyLo = userPercentile * 1.30;  // 与 matchHi 无缝衔接
  const safetyHi = userPercentile * 2.00;

  // 过滤出专业匹配的学校
  const relevantUniversities = filterByMajors(UNIVERSITIES, selectedMajors);

  const addScore = (univ, userPct) => {
    const diff = Math.abs(univ.rankPercentile - userPct) / userPct;
    const tierBonus = { 'S9': 5, 'A985': 4, 'B985': 3, 'A211': 2, 'B211': 1, 'C': 0, 'D': -1 };
    return (tierBonus[univ.tier] || 0) - diff * 2;
  };

  const reach = relevantUniversities
    .filter(u => u.rankPercentile >= reachLo && u.rankPercentile < reachHi)
    .sort((a, b) => addScore(b, userPercentile) - addScore(a, userPercentile))
    .slice(0, topN)
    .map(u => annotateUniversity(u, userPercentile, 'reach'));

  const reachIds = new Set(reach.map(u => u.id));

  const match = relevantUniversities
    .filter(u => u.rankPercentile >= matchLo && u.rankPercentile < matchHi)
    .sort((a, b) => addScore(b, userPercentile) - addScore(a, userPercentile))
    .slice(0, topN)
    .map(u => annotateUniversity(u, userPercentile, 'match'));

  const matchIds = new Set([...reachIds, ...match.map(u => u.id)]);

  const safety = relevantUniversities
    .filter(u => u.rankPercentile >= safetyLo && u.rankPercentile <= safetyHi)
    .sort((a, b) => addScore(b, userPercentile) - addScore(a, userPercentile))
    .slice(0, topN)
    .map(u => annotateUniversity(u, userPercentile, 'safety'));

  return {
    userPercentile,
    reach:  reach.length  > 0 ? reach  : getFallback(relevantUniversities, 'reach',  userPercentile, topN, new Set()),
    match:  match.length  > 0 ? match  : getFallback(relevantUniversities, 'match',  userPercentile, topN, reachIds),
    safety: safety.length > 0 ? safety : getFallback(relevantUniversities, 'safety', userPercentile, topN, matchIds),
  };
}

function filterByMajors(universities, selectedMajors) {
  if (!selectedMajors || selectedMajors.length === 0) return universities;

  const neededDisciplines = new Set(
    MAJORS.filter(m => selectedMajors.includes(m.id)).map(m => m.disciplineId)
  );

  if (neededDisciplines.size === 0) return universities;

  return universities.filter(u =>
    u.disciplineStrength.some(d => neededDisciplines.has(d))
  );
}

function annotateUniversity(u, userPercentile, tier) {
  const diffPct = ((u.rankPercentile - userPercentile) / userPercentile * 100).toFixed(0);
  const tierLabels = { reach: '冲一冲', match: '稳一稳', safety: '保一保' };

  let admissionChance;
  if (tier === 'reach') admissionChance = '录取概率约20-40%';
  else if (tier === 'match') admissionChance = '录取概率约60-80%';
  else admissionChance = '录取概率约85-95%';

  return {
    ...u,
    tierLabel: tierLabels[tier],
    admissionChance,
    diffNote: diffPct > 0
      ? `该校往年录取分位比你低${diffPct}%`
      : `该校往年录取分位比你高${Math.abs(diffPct)}%`,
  };
}

function getFallback(universities, tier, userPercentile, topN, excludeIds = new Set()) {
  const sorted = [...universities]
    .filter(u => !excludeIds.has(u.id))
    .sort((a, b) => Math.abs(a.rankPercentile - userPercentile) - Math.abs(b.rankPercentile - userPercentile));
  return sorted.slice(0, topN).map(u => annotateUniversity(u, userPercentile, tier));
}

export { matchUniversities, estimateRankPercentile };
