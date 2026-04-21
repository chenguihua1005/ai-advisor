// 新高考 3+1+2 选科体系
// 语文+数学+外语固定，首选1门（物理/历史），再选2门（化学/生物/政治/地理）

// ========== 省份改革进度 ==========
export const PROVINCE_GAOKAO_SYSTEM = {
  // 3+3 体系（首批）
  '浙江': '3+3', '上海': '3+3',
  // 3+1+2 体系（第二批，2021届）
  '广东': '3+1+2', '湖南': '3+1+2', '湖北': '3+1+2',
  '河北': '3+1+2', '辽宁': '3+1+2', '重庆': '3+1+2',
  '江苏': '3+1+2', '福建': '3+1+2',
  // 3+1+2 体系（第三批，2022届）
  '山东': '3+1+2',
  // 3+1+2 体系（第四/五批）
  '安徽': '3+1+2', '云南': '3+1+2', '黑龙江': '3+1+2',
  '吉林': '3+1+2', '宁夏': '3+1+2', '山西': '3+1+2',
  '贵州': '3+1+2', '广西': '3+1+2', '四川': '3+1+2',
  '西藏': '3+1+2', '海南': '3+3',
  // 传统文理分科（仍保留）
  '河南': '文理', '陕西': '文理', '内蒙古': '文理',
  '江西': '文理', '甘肃': '文理', '青海': '文理',
  '新疆': '文理', '北京': '3+3', '天津': '3+3',
};

// ========== 选科科目代号 ==========
// 首选：P=物理  H=历史
// 再选：C=化学  B=生物  Po=政治  G=地理
export const SUBJECTS = {
  P: { name: '物理', group: 'first', icon: '⚛️' },
  H: { name: '历史', group: 'first', icon: '🏛️' },
  C: { name: '化学', group: 'second', icon: '⚗️' },
  B: { name: '生物', group: 'second', icon: '🧬' },
  Po: { name: '政治', group: 'second', icon: '🏛️' },
  G: { name: '地理', group: 'second', icon: '🌍' },
};

// ========== 各专业选科要求 ==========
// mustFirst: 首选必须包含（P/H/both）
// mustSecond: 再选必须包含的科目列表（所有都要满足）
// mustOneOfSecond: 再选至少包含其中之一
// noLimit: 不限制选科
//
// 来源：教育部《普通高校本科招生专业选考科目要求指引》2021版

export const MAJOR_SUBJECT_REQ = {
  // ===== 工学 =====
  // 计算机类
  'M0801': { mustFirst: 'P', mustSecond: [], label: '物理必选' },
  'M0802': { mustFirst: 'P', mustSecond: [], label: '物理必选' },
  'M0803': { mustFirst: 'P', mustSecond: [], label: '物理必选' },
  'M0804': { mustFirst: 'P', mustSecond: ['C'], label: '物理+化学必选' },
  'M0805': { mustFirst: 'P', mustSecond: [], label: '物理必选' },
  'M0806': { mustFirst: 'P', mustSecond: ['C'], label: '物理+化学必选' },
  'M0807': { mustFirst: 'P', mustSecond: [], label: '物理必选' },
  'M0808': { mustFirst: 'P', mustSecond: [], label: '物理必选' },
  'M0809': { mustFirst: 'P', mustSecond: [], label: '物理必选' },
  'M0810': { mustFirst: 'both', mustSecond: [], label: '物理/历史均可' },
  // ===== 经济学 =====
  'M0201': { mustFirst: 'both', mustSecond: [], label: '不限首选' },
  'M0202': { mustFirst: 'both', mustSecond: [], label: '不限首选' },
  // ===== 管理学 =====
  'M1101': { mustFirst: 'both', mustSecond: [], label: '不限首选' },
  'M1102': { mustFirst: 'both', mustSecond: [], label: '不限首选' },
  'M1103': { mustFirst: 'both', mustSecond: [], label: '不限首选' },
  'M1104': { mustFirst: 'both', mustSecond: [], label: '不限首选' },
  'M1105': { mustFirst: 'both', mustSecond: [], label: '不限首选' },
  // ===== 医学 =====
  'M1001': { mustFirst: 'P', mustSecond: ['C', 'B'], label: '物理+化学+生物全选' },
  'M1002': { mustFirst: 'P', mustSecond: ['C', 'B'], label: '物理+化学+生物全选' },
  'M1003': { mustFirst: 'both', mustSecond: ['B'], label: '生物必选' },
  'M1004': { mustFirst: 'P', mustSecond: ['C', 'B'], label: '物理+化学+生物全选' },
  // ===== 理学 =====
  'M0701': { mustFirst: 'P', mustSecond: [], label: '物理必选' },
  'M0702': { mustFirst: 'P', mustSecond: ['C'], label: '物理+化学必选' },
  'M0703': { mustFirst: 'both', mustSecond: [], label: '不限首选' },
  // ===== 法学 =====
  'M0301': { mustFirst: 'both', mustSecond: [], label: '不限首选' },
  // ===== 文学 =====
  'M0501': { mustFirst: 'both', mustSecond: [], label: '不限首选' },
  'M0502': { mustFirst: 'both', mustSecond: [], label: '不限首选' },
  'M0503': { mustFirst: 'both', mustSecond: [], label: '不限首选' },
  'M0504': { mustFirst: 'both', mustSecond: [], label: '不限首选' },
  // ===== 教育学 =====
  'M0401': { mustFirst: 'both', mustSecond: [], label: '不限首选' },
  'M0402': { mustFirst: 'both', mustSecond: [], label: '不限首选' },
  // ===== 艺术学 =====
  'M1201': { mustFirst: 'both', mustSecond: [], label: '不限首选' },
  'M1202': { mustFirst: 'both', mustSecond: [], label: '不限首选' },
  'M1203': { mustFirst: 'both', mustSecond: [], label: '不限首选' },
  // ===== 农学 =====
  'M0901': { mustFirst: 'P', mustSecond: ['C'], label: '物理+化学必选' },
  // ===== 交叉学科 =====
  'M1301': { mustFirst: 'P', mustSecond: ['C'], label: '物理+化学必选' },
};

// ========== 学科门类选科倾向 ==========
// 用于门类推荐时提示用户"你的选科是否支持该门类"
export const DISCIPLINE_SUBJECT_TENDENCY = {
  D08: { firstPref: 'P', note: '工学绝大多数专业要求物理首选' },
  D10: { firstPref: 'P', secondPref: ['C', 'B'], note: '医学要求物理+化学+生物全选' },
  D07: { firstPref: 'P', note: '理学基础学科需要物理首选' },
  D13: { firstPref: 'P', note: '交叉学科（AI/芯片）要求物理' },
  D02: { firstPref: 'both', note: '经济学文理均可' },
  D11: { firstPref: 'both', note: '管理学不限选科' },
  D03: { firstPref: 'both', note: '法学不限选科' },
  D04: { firstPref: 'both', note: '教育学不限选科' },
  D05: { firstPref: 'both', note: '文学不限选科，历史首选更契合' },
  D06: { firstPref: 'H', note: '历史学建议历史首选' },
  D12: { firstPref: 'both', note: '艺术类不限选科' },
  D09: { firstPref: 'P', note: '农学多数专业需要物理或化学' },
  D01: { firstPref: 'both', note: '哲学不限选科' },
};
