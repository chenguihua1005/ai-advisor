/**
 * 同类考生去向数据
 *
 * 结构：RIASEC双字母组合 → 若干真实/典型案例轨迹
 * 数据来源参考：
 *   - 各高校官方就业质量报告（公开）
 *   - 麦可思《中国大学生就业报告》
 *   - 2023/2024届毕业生调研
 *
 * 字段说明：
 *   profile   - 考生画像（分数区间、性格标签）
 *   school    - 就读院校（脱敏后取类型+城市）
 *   major     - 专业
 *   outcome   - 毕业去向
 *   salary    - 首年薪资（万元）
 *   advice    - 对同类型学弟学妹的建议
 */

export const ALUMNI_TRAJECTORIES = {
  // RI / IR — 研究型理工（最常见的"理科学霸"组合）
  'RI': [
    {
      profile: '理科600+，沉迷数学竞赛，不爱社交',
      school: '985工科院校（华中）', major: '计算机科学',
      outcome: '互联网大厂算法工程师', salary: 32,
      advice: '别只刷题，大三开始做项目，GitHub上的commit比GPA更值钱',
    },
    {
      profile: '理科580-620，喜欢物理，对工程有热情',
      school: '985工科院校（西部）', major: '电气工程',
      outcome: '新能源车企硬件工程师', salary: 22,
      advice: '新能源是未来5年最大红利，电气+嵌入式的组合非常吃香',
    },
    {
      profile: '理科550-580，喜欢分析数据',
      school: '211综合院校', major: '统计学',
      outcome: '银行数据分析岗', salary: 16,
      advice: '统计要趁早学Python/R，毕业只会SPSS在互联网公司没有竞争力',
    },
  ],

  // IE / EI — 企业型研究者（想创业或做投资的理工男）
  'IE': [
    {
      profile: '理科610+，既爱分析又有野心',
      school: '顶尖985（华东）', major: '金融+计算机双学位',
      outcome: '量化私募策略员', salary: 55,
      advice: '量化这条路要么进得去要么进不去，进不去别死磕，转互联网产品也不差',
    },
    {
      profile: '理科590-620，数学强，对商业感兴趣',
      school: '985经济强校', major: '数理金融',
      outcome: '四大咨询分析师', salary: 28,
      advice: '进咨询最重要的是case面，大一就开始准备，别等到大三',
    },
  ],

  // IS / SI — 研究型社会工作者（适合医学、心理、教育）
  'IS': [
    {
      profile: '理科560-600，关心人，喜欢科学',
      school: '医学强校', major: '临床医学（5年）',
      outcome: '三甲医院住院医师（规培中）', salary: 9,
      advice: '前5年真的苦，但熬过规培就不一样了，别在最难熬的时候放弃',
    },
    {
      profile: '理科550-580，对生命科学感兴趣',
      school: '211综合院校', major: '护理学',
      outcome: '三甲医院ICU护士，已考过护师证', salary: 11,
      advice: '护理就业率极高，护师证一定要考，考了之后工资和地位都不一样',
    },
    {
      profile: '理/文科500-540，喜欢心理学',
      school: '师范类985', major: '心理学',
      outcome: '在读心理学研究生（考研上岸）', salary: null,
      advice: '心理学本科就业很差，必须考研，目标要锁定精神科或高校咨询',
    },
  ],

  // EC / CE — 企业型管理者（天生的管理者）
  'EC': [
    {
      profile: '文科590+，能说会道，有组织能力',
      school: '顶尖985文科', major: '法学',
      outcome: '某律师事务所律师助理（备考律师证）', salary: 14,
      advice: '法律行业学校层次极重要，法学联考通过率只有15%，早做准备',
    },
    {
      profile: '文/理科560-590，对管理有热情',
      school: '财经211', major: '会计学',
      outcome: '四大会计师事务所审计员', salary: 17,
      advice: '进四大就准备好加班，但出来之后找工作非常好。CPA一定要边工作边考',
    },
    {
      profile: '文科550-580，政府机关感兴趣',
      school: '省属211', major: '行政管理',
      outcome: '省级机关公务员（国考上岸）', salary: 10,
      advice: '行政管理就是为了考公，进来第一天就开始备考，申论是关键',
    },
  ],

  // SA / AS — 社会型艺术家（教育工作者、新媒体人）
  'SA': [
    {
      profile: '文科540-570，有创造力，喜欢写作',
      school: '综合985文科', major: '汉语言文学',
      outcome: '互联网公司内容运营', salary: 13,
      advice: '文学本科就业最重要的是互联网运营能力，在校期间做好公众号比论文重要',
    },
    {
      profile: '艺术生，美术联考高，文化一般',
      school: '省属艺术院校', major: 'UI设计',
      outcome: '互联网公司UI/UX设计师', salary: 16,
      advice: 'UI设计要会用Figma，学会用户体验思维，纯审美不够用',
    },
  ],

  // RA / AR — 现实型创作者（工业设计、建筑、游戏）
  'RA': [
    {
      profile: '理科530-560，喜欢设计，动手能力强',
      school: '工科985', major: '工业设计',
      outcome: '新能源车企工业设计师', salary: 18,
      advice: '工业设计必须做作品集，没有作品集等于没有简历',
    },
  ],

  // RC / CR — 现实型执行者（技术蓝领精英）
  'RC': [
    {
      profile: '理科490-530，踏实、细心，不喜欢表达',
      school: '普通本科', major: '机械工程',
      outcome: '外资制造企业技术员，两年后升工程师', salary: 12,
      advice: '制造业不比互联网光鲜，但需求稳定，外资企业待遇比国内强很多',
    },
  ],

  // SC / CS — 社会型常规者（医院行政、教师、HR）
  'SC': [
    {
      profile: '文科500-540，稳定导向，喜欢和人打交道',
      school: '师范类院校', major: '小学教育',
      outcome: '公立小学教师（编制）', salary: 8,
      advice: '编制是稳定的护城河，但入编竞争越来越激烈，研究生是趋势',
    },
  ],

  // AI / IA — 艺术型研究者（学术/创意两栖）
  'AI': [
    {
      profile: '文/理均可，高考600+，有艺术感又有学术野心',
      school: '综合985', major: '建筑学（5年）',
      outcome: '知名设计院建筑师', salary: 20,
      advice: '建筑学读5年，毕业再考注册建筑师。市场化好，但学习强度高，做好心理准备',
    },
  ],
};

// RIASEC类型 → 最匹配的双字母组合
export function getRiasecPair(topThree) {
  const [a, b] = topThree;
  const key = a + b;
  const revKey = b + a;
  return ALUMNI_TRAJECTORIES[key] || ALUMNI_TRAJECTORIES[revKey] || null;
}

// 精选2-3条与用户最相关的轨迹（过滤分数段）
export function getRelevantTrajectories(topThree, score) {
  const pool = getRiasecPair(topThree) || [];
  if (pool.length === 0) return [];

  // 按分数相关性排序
  return pool
    .map(t => {
      let relevance = 1;
      const range = t.profile.match(/(\d{3})[+-](\d{3})/);
      if (range && score) {
        const lo = parseInt(range[1]), hi = parseInt(range[2]);
        if (score >= lo && score <= hi) relevance = 3;
        else if (Math.abs(score - (lo + hi) / 2) < 50) relevance = 2;
      }
      return { ...t, relevance };
    })
    .sort((a, b) => b.relevance - a.relevance)
    .slice(0, 3);
}
