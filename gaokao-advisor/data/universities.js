// 高校数据库（精选60所代表性院校）
// 说明：分数线使用"位次比"（全省该分数排名/全省高考人数）来跨省比较
// 每所学校存储：全国综合排名 + 各省理科/文科的往年录取位次中位数
// 实际系统应接入第三方API（如掌上志愿、夸克志愿）获取实时数据

const TIER_LABELS = {
  'S9': '顶尖985',
  'A985': '主流985',
  'B985': '末流985/强211',
  'A211': '主流211',
  'B211': '普通211/强双非',
  'C': '普通本科',
  'D': '专科',
};

// 位次比：该学校在全省录取的最低位次 / 全省参加高考人数（近3年均值）
// 数值越小 = 越难考，0.01 = 全省前1%
const UNIVERSITIES = [
  // ============ 顶尖985 ============
  {
    id: 'U001', name: '清华大学', shortName: '清华', city: '北京',
    tier: 'S9', rank985: 1, is985: true, is211: true,
    rankPercentile: 0.0005,  // 全省前0.05%
    strongMajors: ['计算机', '电气', '机械', '经济', '物理'],
    disciplineStrength: ['D07', 'D08', 'D02', 'D13'],
  },
  {
    id: 'U002', name: '北京大学', shortName: '北大', city: '北京',
    tier: 'S9', rank985: 2, is985: true, is211: true,
    rankPercentile: 0.0006,
    strongMajors: ['医学', '法学', '经济', '数学', '物理'],
    disciplineStrength: ['D07', 'D10', 'D03', 'D02', 'D13'],
  },
  {
    id: 'U003', name: '复旦大学', shortName: '复旦', city: '上海',
    tier: 'S9', rank985: 3, is985: true, is211: true,
    rankPercentile: 0.001,
    strongMajors: ['医学', '经济', '新闻', '管理', '理学'],
    disciplineStrength: ['D10', 'D02', 'D05', 'D11', 'D07'],
  },
  {
    id: 'U004', name: '上海交通大学', shortName: '上交', city: '上海',
    tier: 'S9', rank985: 4, is985: true, is211: true,
    rankPercentile: 0.001,
    strongMajors: ['机械', '计算机', '医学', '材料', '电气'],
    disciplineStrength: ['D08', 'D10', 'D13'],
  },
  {
    id: 'U005', name: '浙江大学', shortName: '浙大', city: '杭州',
    tier: 'S9', rank985: 5, is985: true, is211: true,
    rankPercentile: 0.001,
    strongMajors: ['计算机', '电气', '农学', '医学', '建筑'],
    disciplineStrength: ['D08', 'D09', 'D10', 'D13'],
  },
  {
    id: 'U006', name: '中国科学技术大学', shortName: '中科大', city: '合肥',
    tier: 'S9', rank985: 6, is985: true, is211: true,
    rankPercentile: 0.0015,
    strongMajors: ['物理', '数学', '计算机', '化学', '天文'],
    disciplineStrength: ['D07', 'D08', 'D13'],
  },
  {
    id: 'U007', name: '南京大学', shortName: '南大', city: '南京',
    tier: 'S9', rank985: 7, is985: true, is211: true,
    rankPercentile: 0.0018,
    strongMajors: ['物理', '化学', '天文', '数学', '地球科学'],
    disciplineStrength: ['D07', 'D02', 'D06'],
  },
  {
    id: 'U008', name: '武汉大学', shortName: '武大', city: '武汉',
    tier: 'S9', rank985: 8, is985: true, is211: true,
    rankPercentile: 0.002,
    strongMajors: ['法学', '计算机', '测绘', '经济', '文学'],
    disciplineStrength: ['D03', 'D08', 'D02', 'D05'],
  },
  {
    id: 'U009', name: '哈尔滨工业大学', shortName: '哈工大', city: '哈尔滨',
    tier: 'S9', rank985: 9, is985: true, is211: true,
    rankPercentile: 0.0025,
    strongMajors: ['机械', '航天', '电气', '计算机', '材料'],
    disciplineStrength: ['D08', 'D13'],
  },
  {
    id: 'U010', name: '同济大学', shortName: '同济', city: '上海',
    tier: 'A985', rank985: 10, is985: true, is211: true,
    rankPercentile: 0.003,
    strongMajors: ['土木', '建筑', '机械', '计算机', '环境'],
    disciplineStrength: ['D08'],
  },

  // ============ 主流985 ============
  {
    id: 'U011', name: '北京航空航天大学', shortName: '北航', city: '北京',
    tier: 'A985', rank985: 11, is985: true, is211: true,
    rankPercentile: 0.0028,
    strongMajors: ['航空', '计算机', '电子', '自动化', '机械'],
    disciplineStrength: ['D08', 'D13'],
  },
  {
    id: 'U012', name: '北京理工大学', shortName: '北理工', city: '北京',
    tier: 'A985', rank985: 12, is985: true, is211: true,
    rankPercentile: 0.003,
    strongMajors: ['兵器', '爆炸', '计算机', '光电', '材料'],
    disciplineStrength: ['D08', 'D13'],
  },
  {
    id: 'U013', name: '中山大学', shortName: '中大', city: '广州',
    tier: 'A985', rank985: 13, is985: true, is211: true,
    rankPercentile: 0.003,
    strongMajors: ['医学', '法学', '经济', '管理', '理学'],
    disciplineStrength: ['D10', 'D03', 'D02'],
  },
  {
    id: 'U014', name: '华中科技大学', shortName: '华科', city: '武汉',
    tier: 'A985', rank985: 14, is985: true, is211: true,
    rankPercentile: 0.0032,
    strongMajors: ['机械', '电气', '医学', '计算机', '光学'],
    disciplineStrength: ['D08', 'D10', 'D13'],
  },
  {
    id: 'U015', name: '西安交通大学', shortName: '西交', city: '西安',
    tier: 'A985', rank985: 15, is985: true, is211: true,
    rankPercentile: 0.0035,
    strongMajors: ['机械', '电气', '能源', '医学', '管理'],
    disciplineStrength: ['D08', 'D10'],
  },
  {
    id: 'U016', name: '电子科技大学', shortName: '电科大', city: '成都',
    tier: 'A985', rank985: 16, is985: true, is211: true,
    rankPercentile: 0.004,
    strongMajors: ['电子', '通信', '计算机', '信息安全', '自动化'],
    disciplineStrength: ['D08', 'D13'],
  },
  {
    id: 'U017', name: '天津大学', shortName: '天大', city: '天津',
    tier: 'A985', rank985: 17, is985: true, is211: true,
    rankPercentile: 0.004,
    strongMajors: ['化工', '建筑', '精仪', '材料', '计算机'],
    disciplineStrength: ['D08'],
  },
  {
    id: 'U018', name: '华南理工大学', shortName: '华南理工', city: '广州',
    tier: 'A985', rank985: 18, is985: true, is211: true,
    rankPercentile: 0.005,
    strongMajors: ['材料', '化工', '建筑', '计算机', '电气'],
    disciplineStrength: ['D08'],
  },
  {
    id: 'U019', name: '四川大学', shortName: '川大', city: '成都',
    tier: 'A985', rank985: 19, is985: true, is211: true,
    rankPercentile: 0.005,
    strongMajors: ['口腔', '临床', '化学', '材料', '计算机'],
    disciplineStrength: ['D10', 'D08', 'D07'],
  },
  {
    id: 'U020', name: '中南大学', shortName: '中南', city: '长沙',
    tier: 'A985', rank985: 20, is985: true, is211: true,
    rankPercentile: 0.005,
    strongMajors: ['材料', '冶金', '医学', '计算机', '交通'],
    disciplineStrength: ['D08', 'D10'],
  },

  // ============ 末流985 / 强211 ============
  {
    id: 'U021', name: '东南大学', shortName: '东南', city: '南京',
    tier: 'B985', rank985: 21, is985: true, is211: true,
    rankPercentile: 0.006,
    strongMajors: ['建筑', '电气', '信息', '交通', '医学'],
    disciplineStrength: ['D08'],
  },
  {
    id: 'U022', name: '厦门大学', shortName: '厦大', city: '厦门',
    tier: 'B985', rank985: 22, is985: true, is211: true,
    rankPercentile: 0.006,
    strongMajors: ['经济', '金融', '化学', '海洋', '法学'],
    disciplineStrength: ['D02', 'D03', 'D07'],
  },
  {
    id: 'U023', name: '大连理工大学', shortName: '大工', city: '大连',
    tier: 'B985', rank985: 23, is985: true, is211: true,
    rankPercentile: 0.008,
    strongMajors: ['化工', '机械', '计算机', '船舶', '土木'],
    disciplineStrength: ['D08'],
  },
  {
    id: 'U024', name: '吉林大学', shortName: '吉大', city: '长春',
    tier: 'B985', rank985: 24, is985: true, is211: true,
    rankPercentile: 0.008,
    strongMajors: ['汽车', '地质', '化学', '计算机', '医学'],
    disciplineStrength: ['D08', 'D10', 'D07'],
  },
  {
    id: 'U025', name: '兰州大学', shortName: '兰大', city: '兰州',
    tier: 'B985', rank985: 25, is985: true, is211: true,
    rankPercentile: 0.01,
    strongMajors: ['草学', '地质', '化学', '大气', '物理'],
    disciplineStrength: ['D07', 'D09'],
  },

  // ============ 主流211 ============
  {
    id: 'U026', name: '南京航空航天大学', shortName: '南航', city: '南京',
    tier: 'A211', rank985: null, is985: false, is211: true,
    rankPercentile: 0.012,
    strongMajors: ['航空', '机械', '计算机', '电子', '能源'],
    disciplineStrength: ['D08'],
  },
  {
    id: 'U027', name: '北京邮电大学', shortName: '北邮', city: '北京',
    tier: 'A211', rank985: null, is985: false, is211: true,
    rankPercentile: 0.012,
    strongMajors: ['通信', '计算机', '电子', '信息安全'],
    disciplineStrength: ['D08', 'D13'],
  },
  {
    id: 'U028', name: '西南财经大学', shortName: '西财', city: '成都',
    tier: 'A211', rank985: null, is985: false, is211: true,
    rankPercentile: 0.015,
    strongMajors: ['金融', '经济', '统计', '会计', '管理'],
    disciplineStrength: ['D02', 'D11'],
  },
  {
    id: 'U029', name: '对外经济贸易大学', shortName: '对外经贸', city: '北京',
    tier: 'A211', rank985: null, is985: false, is211: true,
    rankPercentile: 0.015,
    strongMajors: ['国际经济', '金融', '英语', '法学', '管理'],
    disciplineStrength: ['D02', 'D05', 'D03'],
  },
  {
    id: 'U030', name: '中国政法大学', shortName: '政法大', city: '北京',
    tier: 'A211', rank985: null, is985: false, is211: true,
    rankPercentile: 0.015,
    strongMajors: ['法学', '政治学', '行政管理'],
    disciplineStrength: ['D03'],
  },
  {
    id: 'U031', name: '华中师范大学', shortName: '华师', city: '武汉',
    tier: 'A211', rank985: null, is985: false, is211: true,
    rankPercentile: 0.018,
    strongMajors: ['教育', '心理', '历史', '数学', '物理'],
    disciplineStrength: ['D04', 'D06'],
  },
  {
    id: 'U032', name: '苏州大学', shortName: '苏大', city: '苏州',
    tier: 'A211', rank985: null, is985: false, is211: true,
    rankPercentile: 0.02,
    strongMajors: ['丝绸', '医学', '法学', '计算机', '化学'],
    disciplineStrength: ['D08', 'D10', 'D03'],
  },
  {
    id: 'U033', name: '南京医科大学', shortName: '南医大', city: '南京',
    tier: 'A211', rank985: null, is985: false, is211: true,
    rankPercentile: 0.02,
    strongMajors: ['临床', '口腔', '护理', '药学', '公卫'],
    disciplineStrength: ['D10'],
  },
  {
    id: 'U034', name: '北京中医药大学', shortName: '北中医', city: '北京',
    tier: 'A211', rank985: null, is985: false, is211: true,
    rankPercentile: 0.022,
    strongMajors: ['中医', '针灸', '中药', '护理'],
    disciplineStrength: ['D10'],
  },
  {
    id: 'U035', name: '中国传媒大学', shortName: '中传', city: '北京',
    tier: 'A211', rank985: null, is985: false, is211: true,
    rankPercentile: 0.02,
    strongMajors: ['新闻', '传播', '广告', '影视', '播音'],
    disciplineStrength: ['D05', 'D12'],
  },
  {
    id: 'U036', name: '中央财经大学', shortName: '央财', city: '北京',
    tier: 'A211', rank985: null, is985: false, is211: true,
    rankPercentile: 0.018,
    strongMajors: ['金融', '会计', '经济', '统计', '管理'],
    disciplineStrength: ['D02', 'D11'],
  },
  {
    id: 'U037', name: '上海财经大学', shortName: '上财', city: '上海',
    tier: 'A211', rank985: null, is985: false, is211: true,
    rankPercentile: 0.018,
    strongMajors: ['金融', '会计', '经济', '统计'],
    disciplineStrength: ['D02', 'D11'],
  },
  {
    id: 'U038', name: '哈尔滨工程大学', shortName: '哈工程', city: '哈尔滨',
    tier: 'B211', rank985: null, is985: false, is211: true,
    rankPercentile: 0.025,
    strongMajors: ['船舶', '核能', '计算机', '机械', '水声'],
    disciplineStrength: ['D08'],
  },
  {
    id: 'U039', name: '西安电子科技大学', shortName: '西电', city: '西安',
    tier: 'B211', rank985: null, is985: false, is211: true,
    rankPercentile: 0.025,
    strongMajors: ['通信', '计算机', '电子', '信号', '雷达'],
    disciplineStrength: ['D08', 'D13'],
  },
  {
    id: 'U040', name: '郑州大学', shortName: '郑大', city: '郑州',
    tier: 'B211', rank985: null, is985: false, is211: true,
    rankPercentile: 0.03,
    strongMajors: ['化工', '医学', '材料', '法学', '计算机'],
    disciplineStrength: ['D08', 'D10'],
  },

  // ============ 普通211 / 强双非 ============
  {
    id: 'U041', name: '深圳大学', shortName: '深大', city: '深圳',
    tier: 'B211', rank985: null, is985: false, is211: false,
    rankPercentile: 0.035,
    strongMajors: ['计算机', '电子', '建筑', '法学', '经济'],
    disciplineStrength: ['D08', 'D02'],
  },
  {
    id: 'U042', name: '南京邮电大学', shortName: '南邮', city: '南京',
    tier: 'B211', rank985: null, is985: false, is211: false,
    rankPercentile: 0.038,
    strongMajors: ['通信', '计算机', '电子', '信息管理'],
    disciplineStrength: ['D08'],
  },
  {
    id: 'U043', name: '杭州电子科技大学', shortName: '杭电', city: '杭州',
    tier: 'B211', rank985: null, is985: false, is211: false,
    rankPercentile: 0.04,
    strongMajors: ['电子', '计算机', '通信', '会计', '机械'],
    disciplineStrength: ['D08'],
  },
  {
    id: 'U044', name: '首都医科大学', shortName: '首医', city: '北京',
    tier: 'A211', rank985: null, is985: false, is211: false,
    rankPercentile: 0.03,
    strongMajors: ['临床', '口腔', '护理', '药学', '公卫'],
    disciplineStrength: ['D10'],
  },

  // ============ 普通本科 ============
  {
    id: 'U045', name: '成都理工大学', shortName: '成理工', city: '成都',
    tier: 'C', rank985: null, is985: false, is211: false,
    rankPercentile: 0.06,
    strongMajors: ['地质', '石油', '计算机', '环境', '土木'],
    disciplineStrength: ['D08', 'D09'],
  },
  {
    id: 'U046', name: '广东工业大学', shortName: '广工', city: '广州',
    tier: 'C', rank985: null, is985: false, is211: false,
    rankPercentile: 0.055,
    strongMajors: ['机械', '计算机', '电气', '自动化', '土木'],
    disciplineStrength: ['D08'],
  },
  {
    id: 'U047', name: '浙江工业大学', shortName: '浙工大', city: '杭州',
    tier: 'C', rank985: null, is985: false, is211: false,
    rankPercentile: 0.05,
    strongMajors: ['化工', '机械', '计算机', '药学', '电气'],
    disciplineStrength: ['D08', 'D10'],
  },
  {
    id: 'U048', name: '北京工业大学', shortName: '北工大', city: '北京',
    tier: 'B211', rank985: null, is985: false, is211: true,
    rankPercentile: 0.042,
    strongMajors: ['计算机', '机械', '电子', '建筑', '材料'],
    disciplineStrength: ['D08'],
  },
  {
    id: 'U049', name: '安徽大学', shortName: '安大', city: '合肥',
    tier: 'B211', rank985: null, is985: false, is211: true,
    rankPercentile: 0.045,
    strongMajors: ['计算机', '电子', '经济', '化学', '数学'],
    disciplineStrength: ['D08', 'D02'],
  },
  {
    id: 'U050', name: '宁波大学', shortName: '宁大', city: '宁波',
    tier: 'C', rank985: null, is985: false, is211: false,
    rankPercentile: 0.055,
    strongMajors: ['机械', '海洋', '计算机', '医学', '商学'],
    disciplineStrength: ['D08', 'D10'],
  },
];

// 各省高考人数参考（2024，万人）
const PROVINCE_GAOKAO_POPULATION = {
  '河南': 130, '广东': 80, '山东': 88, '四川': 77, '河北': 70,
  '湖南': 64, '江苏': 36, '安徽': 75, '湖北': 46, '广西': 63,
  '云南': 55, '贵州': 56, '江西': 59, '山西': 37, '陕西': 34,
  '辽宁': 26, '黑龙江': 22, '吉林': 18, '福建': 40, '浙江': 38,
  '北京': 6.1, '上海': 5.1, '天津': 6, '重庆': 32, '内蒙古': 23,
  '新疆': 24, '甘肃': 28, '宁夏': 8, '青海': 4, '西藏': 3,
  '海南': 9, '其他': 20,
};

export { UNIVERSITIES, PROVINCE_GAOKAO_POPULATION, TIER_LABELS };
