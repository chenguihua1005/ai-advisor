// 新高考选科兼容性过滤器
import {
  PROVINCE_GAOKAO_SYSTEM,
  MAJOR_SUBJECT_REQ,
  DISCIPLINE_SUBJECT_TENDENCY,
  SUBJECTS,
} from '../data/subject_requirements.js';

/**
 * 检查用户选科是否满足某专业要求
 * @param {Object} userSubjects - { first: 'P'|'H', second: ['C','B'] }
 * @param {string} majorId
 * @returns {{ compatible: boolean, reason: string, level: 'ok'|'warn'|'block' }}
 */
export function checkMajorCompatibility(userSubjects, majorId) {
  const req = MAJOR_SUBJECT_REQ[majorId];
  if (!req) return { compatible: true, reason: '该专业无特殊选科要求', level: 'ok' };

  const { first, second = [] } = userSubjects;

  // 检查首选
  if (req.mustFirst === 'P' && first !== 'P') {
    return {
      compatible: false,
      reason: `该专业要求首选物理，你选了${SUBJECTS[first]?.name || '历史'}`,
      level: 'block',
    };
  }
  if (req.mustFirst === 'H' && first !== 'H') {
    return {
      compatible: false,
      reason: `该专业要求首选历史，你选了${SUBJECTS[first]?.name || '物理'}`,
      level: 'block',
    };
  }

  // 检查再选必选科目
  const missedSecond = (req.mustSecond || []).filter(s => !second.includes(s));
  if (missedSecond.length > 0) {
    const missedNames = missedSecond.map(s => SUBJECTS[s]?.name).join('、');
    return {
      compatible: false,
      reason: `该专业还需选${missedNames}，你的再选科目不满足`,
      level: 'block',
    };
  }

  return { compatible: true, reason: req.label || '选科符合要求', level: 'ok' };
}

/**
 * 过滤专业列表，返回每个专业的兼容性标注
 * @param {Array} majors
 * @param {Object} userSubjects - { first, second, province }
 * @returns {Array} 带 subjectCompat 字段的专业列表
 */
export function filterMajorsBySubjects(majors, userSubjects) {
  const system = PROVINCE_GAOKAO_SYSTEM[userSubjects.province];

  // 传统文理科省份或用户没填选科 → 不过滤
  if (!system || system === '文理' || !userSubjects.first) {
    return majors.map(m => ({ ...m, subjectCompat: { compatible: true, reason: '传统文理科，不做选科限制', level: 'ok' } }));
  }

  return majors.map(m => ({
    ...m,
    subjectCompat: checkMajorCompatibility(userSubjects, m.id),
  }));
}

/**
 * 检查学科门类与选科的兼容性
 */
export function checkDisciplineCompatibility(userSubjects, disciplineId) {
  const tendency = DISCIPLINE_SUBJECT_TENDENCY[disciplineId];
  if (!tendency || !userSubjects.first) return { level: 'ok', note: '' };

  if (tendency.firstPref === 'P' && userSubjects.first !== 'P') {
    return { level: 'warn', note: `⚠️ 该门类多数专业要求物理首选` };
  }
  if (tendency.firstPref === 'H' && userSubjects.first !== 'H') {
    return { level: 'warn', note: `⚠️ 该门类建议历史首选` };
  }

  // 检查再选
  if (tendency.secondPref) {
    const missing = tendency.secondPref.filter(s => !(userSubjects.second || []).includes(s));
    if (missing.length > 0) {
      return { level: 'warn', note: `⚠️ 建议加选${missing.map(s => SUBJECTS[s]?.name).join('、')}` };
    }
  }

  return { level: 'ok', note: tendency.note || '' };
}

/**
 * 生成选科建议文本
 */
export function getSubjectAdvice(userSubjects, topDisciplines) {
  if (!userSubjects.first) return null;

  const advices = [];
  const physicsNeeded = topDisciplines.some(d =>
    ['D08', 'D10', 'D07', 'D13'].includes(d.id)
  );

  if (physicsNeeded && userSubjects.first !== 'P') {
    advices.push({
      level: 'warn',
      msg: '你的推荐门类（工学/理学/医学/交叉）大量专业要求物理首选，但你选了历史首选，可选专业范围会大幅缩窄',
    });
  }

  if (topDisciplines.some(d => d.id === 'D10') &&
    !(userSubjects.second || []).includes('B')) {
    advices.push({
      level: 'warn',
      msg: '医学类专业（临床/口腔/药学）通常要求选生物，建议确认你的再选包含生物',
    });
  }

  return advices;
}

export { PROVINCE_GAOKAO_SYSTEM, SUBJECTS };
