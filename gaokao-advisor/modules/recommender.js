// 专业推荐引擎 — 学科门类推荐 + 具体专业推荐
import { DISCIPLINES, CITY_DISCIPLINE_BONUS } from '../data/disciplines.js';
import { MAJORS, CAREER_GOAL_TAGS } from '../data/majors.js';
import { cosineSimilarity } from './personality.js';

/**
 * 推荐学科门类（Top 3）
 * @param {Object} riasecScores  - 用户RIASEC分数
 * @param {string} targetCity    - 目标就业城市
 * @param {string} careerGoal    - 'work' | 'postgrad' | 'civil' | 'startup' | 'abroad'
 * @returns {Array} 排序后的学科门类推荐列表
 */
function recommendDisciplines(riasecScores, targetCity = '其他城市', careerGoal = 'work') {
  const cityBonus = CITY_DISCIPLINE_BONUS[targetCity] || {};

  const scored = DISCIPLINES.map(disc => {
    // 1. 基础分：RIASEC余弦相似度（权重60%）
    const similarity = cosineSimilarity(riasecScores, disc.riasec);

    // 2. 城市加成（权重15%）
    const cityScore = cityBonus[disc.id] || 0;

    // 3. 就业/考研倾向加成（权重15%）
    let goalScore = 0;
    if (careerGoal === 'work') goalScore = disc.employmentScore / 5;
    else if (careerGoal === 'postgrad') goalScore = disc.postgraduateRate;
    else if (careerGoal === 'civil') goalScore = ['D04', 'D03', 'D11', 'D06'].includes(disc.id) ? 0.8 : 0.2;

    // 4. 薪资层级加成（权重10%）
    const salaryBonus = { high: 0.3, 'medium-high': 0.2, medium: 0.1, 'medium-low': 0.05, low: 0 };
    const salaryScore = salaryBonus[disc.avgSalaryTier] || 0;

    const total = similarity * 0.60 + cityScore * 0.15 + goalScore * 0.15 + salaryScore * 0.10;

    return { ...disc, score: total, similarity };
  });

  return scored.sort((a, b) => b.score - a.score);
}

/**
 * 推荐具体专业（Top 10）
 * @param {Object} params
 *   riasecScores, selectedDisciplines (门类id数组), careerGoal, targetCity,
 *   careerField (期望行业), considerPostgrad (boolean)
 */
function recommendMajors(params) {
  const {
    riasecScores,
    selectedDisciplines = [],
    careerGoal = 'work',
    targetCity = '其他城市',
    careerField = '',
    considerPostgrad = false,
  } = params;

  const goalTags = CAREER_GOAL_TAGS[careerGoal] || { prefer: [], penalize: [] };

  const scored = MAJORS
    .filter(m => selectedDisciplines.length === 0 || selectedDisciplines.includes(m.disciplineId))
    .map(major => {
      // 1. RIASEC相似度（50%）
      const similarity = cosineSimilarity(riasecScores, major.riasec);

      // 2. 就业/薪资得分（20%）
      const employScore = major.salaryMedian / 22 * 0.5 + major.employmentRate * 0.5;

      // 3. 目标导向得分（15%）
      let goalScore = 0;
      if (careerGoal === 'work') goalScore = (1 - major.postgraduateRate) * major.employmentRate;
      else if (careerGoal === 'postgrad') goalScore = major.postgraduateRate;
      else if (careerGoal === 'civil') goalScore = major.tags.includes('公务员') || major.tags.includes('体制') ? 0.9 : 0.2;

      // 4. 偏好标签加成（10%）
      let tagScore = 0;
      for (const tag of goalTags.prefer) {
        if (major.tags.includes(tag)) tagScore += 0.15;
      }
      for (const tag of goalTags.penalize) {
        if (major.tags.includes(tag)) tagScore -= 0.3;
      }

      // 5. 城市热度加成（5%）
      const cityScore = major.hotCities.includes(targetCity) ? 0.2 : 0;

      // 6. AI风险扣分
      const aiPenalty = { high: -0.15, medium: -0.05, low: 0 };
      const aiDeduct = aiPenalty[major.aiRisk] || 0;

      const total = similarity * 0.50
        + employScore * 0.20
        + goalScore * 0.15
        + Math.min(tagScore, 0.3) * 0.10
        + cityScore * 0.05
        + aiDeduct;

      return {
        ...major,
        score: Math.max(0, total),
        similarity,
        matchReasons: buildMatchReasons(major, similarity, careerGoal, targetCity),
      };
    });

  return scored.sort((a, b) => b.score - a.score).slice(0, 10);
}

function buildMatchReasons(major, similarity, careerGoal, city) {
  const reasons = [];
  if (similarity > 0.7) reasons.push('与你的性格高度匹配');
  if (major.employmentRate > 0.90) reasons.push(`就业率高达${(major.employmentRate * 100).toFixed(0)}%`);
  if (major.salaryMedian >= 15) reasons.push(`应届薪资中位数${major.salaryMedian}万/年`);
  if (major.hotCities.includes(city)) reasons.push(`${city}需求旺盛`);
  if (major.aiRisk === 'low') reasons.push('AI替代风险低，职业稳定性强');
  if (careerGoal === 'postgrad' && major.postgraduateRate > 0.5) reasons.push(`考研率${(major.postgraduateRate * 100).toFixed(0)}%，考研通道顺畅`);
  return reasons;
}

export { recommendDisciplines, recommendMajors };
