// Holland RIASEC 测试引擎
import { HOLLAND_QUESTIONS, RIASEC_ADJACENT, RIASEC_LABELS } from '../data/questions.js';

/**
 * 计算 RIASEC 六维分数
 * @param {Object} answers - { questionId: score(1-5), ... }
 * @returns {{ scores, topCode, topThree, profile }}
 */
function calcRiasecScores(answers) {
  const raw = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
  const counts = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };

  for (const q of HOLLAND_QUESTIONS) {
    const score = answers[q.id];
    if (score != null) {
      raw[q.type] += score;
      counts[q.type]++;
    }
  }

  // 归一化到 0-100
  const scores = {};
  for (const type of Object.keys(raw)) {
    const max = counts[type] * 5;
    scores[type] = max > 0 ? Math.round((raw[type] / max) * 100) : 0;
  }

  // 按分数排序
  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  const topCode = sorted[0][0] + sorted[1][0] + sorted[2][0];
  const topThree = sorted.slice(0, 3).map(([type]) => type);

  // 生成性格描述
  const profile = generateProfile(scores, topThree);

  return { scores, topCode, topThree, profile };
}

function generateProfile(scores, topThree) {
  const primary = topThree[0];
  const secondary = topThree[1];

  const traits = {
    R: { strength: '动手能力强', work: '技术/工程类工作', env: '实验室、工厂、户外' },
    I: { strength: '分析能力强', work: '科研/数据分析', env: '研究室、高校、科技公司' },
    A: { strength: '创造力强', work: '设计/文化创作', env: '创意公司、媒体、艺术机构' },
    S: { strength: '人际能力强', work: '服务/教育/医疗', env: '学校、医院、NGO' },
    E: { strength: '领导力强', work: '管理/商业/创业', env: '企业、政府机关、自创公司' },
    C: { strength: '执行力强', work: '财务/行政/数据管理', env: '银行、政府机关、大型企业' },
  };

  const p = traits[primary];
  const s = traits[secondary];

  return {
    summary: `你是 ${RIASEC_LABELS[primary].name}（${primary}）主导型，辅以${RIASEC_LABELS[secondary].name}（${secondary}）特质`,
    strengths: [p.strength, s.strength],
    suitableWork: [p.work, s.work],
    suitableEnv: [p.env, s.env],
    warning: getWarning(primary, secondary),
  };
}

function getWarning(primary, secondary) {
  const warnings = {
    'RA': '你动手能力强且有创意，但要注意有时过于关注"做法"而忽略"大局"',
    'RI': '你既能动手又能分析，适合工程研发，注意不要陷入技术细节忘记目标',
    'IE': '你思维深度与领导力兼备，是研究型创业者的典型画像',
    'SA': '你有共情力又有创造力，适合教育创新或心理咨询类工作',
    'EC': '你有执行力和领导力，适合体制内管理岗，但注意平衡灵活性',
  };
  const key = primary + secondary;
  return warnings[key] || `${RIASEC_LABELS[primary].name}和${RIASEC_LABELS[secondary].name}的组合有独特优势，关注专业与性格的匹配度`;
}

/**
 * 计算 RIASEC 向量与学科门类的余弦相似度
 * @param {Object} riasecScores - 用户RIASEC分数 { R, I, A, S, E, C }
 * @param {Object} disciplineRiasec - 门类RIASEC权重向量
 */
function cosineSimilarity(riasecScores, disciplineRiasec) {
  const types = ['R', 'I', 'A', 'S', 'E', 'C'];
  let dot = 0, magA = 0, magB = 0;

  for (const t of types) {
    const a = riasecScores[t] || 0;
    const b = disciplineRiasec[t] || 0;
    dot += a * b;
    magA += a * a;
    magB += b * b;
  }

  if (magA === 0 || magB === 0) return 0;
  return dot / (Math.sqrt(magA) * Math.sqrt(magB));
}

export { calcRiasecScores, cosineSimilarity, RIASEC_LABELS };
