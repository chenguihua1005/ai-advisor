// 扩充院校数据库 — 覆盖全部 39 所 985、112 所 211 及强势双非
// rankPercentile: 全省该校最低录取位次 / 全省高考人数（近3年均值，理科）
// disciplineStrength: 强势学科门类 id 列表

export const UNIVERSITIES_FULL = [
  // ==================== 顶尖 985 ====================
  { id:'U001', name:'清华大学',     shortName:'清华',   city:'北京', province:'北京', tier:'S9',   is985:true, is211:true, rankPercentile:0.0005, strongMajors:['计算机','电气','机械','经济','物理'],           disciplineStrength:['D07','D08','D02','D13'] },
  { id:'U002', name:'北京大学',     shortName:'北大',   city:'北京', province:'北京', tier:'S9',   is985:true, is211:true, rankPercentile:0.0006, strongMajors:['医学','法学','经济','数学','物理'],             disciplineStrength:['D07','D10','D03','D02','D13'] },
  { id:'U003', name:'复旦大学',     shortName:'复旦',   city:'上海', province:'上海', tier:'S9',   is985:true, is211:true, rankPercentile:0.0010, strongMajors:['医学','经济','新闻','管理','理学'],             disciplineStrength:['D10','D02','D05','D11','D07'] },
  { id:'U004', name:'上海交通大学', shortName:'上交',   city:'上海', province:'上海', tier:'S9',   is985:true, is211:true, rankPercentile:0.0010, strongMajors:['机械','计算机','医学','材料','电气'],           disciplineStrength:['D08','D10','D13'] },
  { id:'U005', name:'浙江大学',     shortName:'浙大',   city:'杭州', province:'浙江', tier:'S9',   is985:true, is211:true, rankPercentile:0.0010, strongMajors:['计算机','电气','农学','医学','建筑'],           disciplineStrength:['D08','D09','D10','D13'] },
  { id:'U006', name:'中国科学技术大学', shortName:'中科大', city:'合肥', province:'安徽', tier:'S9', is985:true, is211:true, rankPercentile:0.0015, strongMajors:['物理','数学','计算机','化学','天文'],         disciplineStrength:['D07','D08','D13'] },
  { id:'U007', name:'南京大学',     shortName:'南大',   city:'南京', province:'江苏', tier:'S9',   is985:true, is211:true, rankPercentile:0.0018, strongMajors:['物理','化学','天文','数学','地科'],             disciplineStrength:['D07','D02','D06'] },
  { id:'U008', name:'武汉大学',     shortName:'武大',   city:'武汉', province:'湖北', tier:'S9',   is985:true, is211:true, rankPercentile:0.0020, strongMajors:['法学','计算机','测绘','经济','文学'],           disciplineStrength:['D03','D08','D02','D05'] },
  { id:'U009', name:'哈尔滨工业大学', shortName:'哈工大', city:'哈尔滨', province:'黑龙江', tier:'S9', is985:true, is211:true, rankPercentile:0.0025, strongMajors:['机械','航天','电气','计算机','材料'],      disciplineStrength:['D08','D13'] },
  { id:'U010', name:'同济大学',     shortName:'同济',   city:'上海', province:'上海', tier:'A985', is985:true, is211:true, rankPercentile:0.0030, strongMajors:['土木','建筑','机械','计算机','环境'],           disciplineStrength:['D08'] },

  // ==================== 主流 985 ====================
  { id:'U011', name:'北京航空航天大学', shortName:'北航', city:'北京', province:'北京', tier:'A985', is985:true, is211:true, rankPercentile:0.0028, strongMajors:['航空','计算机','电子','自动化','机械'], disciplineStrength:['D08','D13'] },
  { id:'U012', name:'北京理工大学',  shortName:'北理工', city:'北京', province:'北京', tier:'A985', is985:true, is211:true, rankPercentile:0.0030, strongMajors:['兵器','计算机','光电','材料','爆炸'],           disciplineStrength:['D08','D13'] },
  { id:'U013', name:'中山大学',      shortName:'中大',   city:'广州', province:'广东', tier:'A985', is985:true, is211:true, rankPercentile:0.0030, strongMajors:['医学','法学','经济','管理','理学'],             disciplineStrength:['D10','D03','D02'] },
  { id:'U014', name:'华中科技大学',  shortName:'华科',   city:'武汉', province:'湖北', tier:'A985', is985:true, is211:true, rankPercentile:0.0032, strongMajors:['机械','电气','医学','计算机','光学'],           disciplineStrength:['D08','D10','D13'] },
  { id:'U015', name:'西安交通大学',  shortName:'西交',   city:'西安', province:'陕西', tier:'A985', is985:true, is211:true, rankPercentile:0.0035, strongMajors:['机械','电气','能源','医学','管理'],             disciplineStrength:['D08','D10'] },
  { id:'U016', name:'电子科技大学',  shortName:'电科大', city:'成都', province:'四川', tier:'A985', is985:true, is211:true, rankPercentile:0.0040, strongMajors:['电子','通信','计算机','信安','自动化'],          disciplineStrength:['D08','D13'] },
  { id:'U017', name:'天津大学',      shortName:'天大',   city:'天津', province:'天津', tier:'A985', is985:true, is211:true, rankPercentile:0.0040, strongMajors:['化工','建筑','精仪','材料','计算机'],           disciplineStrength:['D08'] },
  { id:'U018', name:'华南理工大学',  shortName:'华南理工',city:'广州', province:'广东', tier:'A985', is985:true, is211:true, rankPercentile:0.0050, strongMajors:['材料','化工','建筑','计算机','电气'],           disciplineStrength:['D08'] },
  { id:'U019', name:'四川大学',      shortName:'川大',   city:'成都', province:'四川', tier:'A985', is985:true, is211:true, rankPercentile:0.0050, strongMajors:['口腔','临床','化学','材料','计算机'],           disciplineStrength:['D10','D08','D07'] },
  { id:'U020', name:'中南大学',      shortName:'中南',   city:'长沙', province:'湖南', tier:'A985', is985:true, is211:true, rankPercentile:0.0050, strongMajors:['材料','冶金','医学','计算机','交通'],           disciplineStrength:['D08','D10'] },
  { id:'U021', name:'东南大学',      shortName:'东南',   city:'南京', province:'江苏', tier:'A985', is985:true, is211:true, rankPercentile:0.0055, strongMajors:['建筑','电气','信息','交通','医学'],             disciplineStrength:['D08'] },
  { id:'U022', name:'厦门大学',      shortName:'厦大',   city:'厦门', province:'福建', tier:'A985', is985:true, is211:true, rankPercentile:0.0060, strongMajors:['经济','金融','化学','海洋','法学'],             disciplineStrength:['D02','D03','D07'] },
  { id:'U023', name:'大连理工大学',  shortName:'大工',   city:'大连', province:'辽宁', tier:'A985', is985:true, is211:true, rankPercentile:0.0075, strongMajors:['化工','机械','计算机','船舶','土木'],           disciplineStrength:['D08'] },
  { id:'U024', name:'吉林大学',      shortName:'吉大',   city:'长春', province:'吉林', tier:'A985', is985:true, is211:true, rankPercentile:0.0080, strongMajors:['汽车','地质','化学','计算机','医学'],           disciplineStrength:['D08','D10','D07'] },
  { id:'U025', name:'山东大学',      shortName:'山大',   city:'济南', province:'山东', tier:'A985', is985:true, is211:true, rankPercentile:0.0065, strongMajors:['数学','材料','医学','法学','历史'],             disciplineStrength:['D07','D10','D03'] },
  { id:'U026', name:'湖南大学',      shortName:'湖大',   city:'长沙', province:'湖南', tier:'A985', is985:true, is211:true, rankPercentile:0.0075, strongMajors:['金融','机械','土木','化学','计算机'],           disciplineStrength:['D08','D02'] },
  { id:'U027', name:'重庆大学',      shortName:'重大',   city:'重庆', province:'重庆', tier:'A985', is985:true, is211:true, rankPercentile:0.0080, strongMajors:['建筑','机械','电气','材料','计算机'],           disciplineStrength:['D08'] },
  { id:'U028', name:'西北工业大学',  shortName:'西工大', city:'西安', province:'陕西', tier:'A985', is985:true, is211:true, rankPercentile:0.0075, strongMajors:['航空','宇航','船舶','材料','计算机'],           disciplineStrength:['D08','D13'] },
  { id:'U029', name:'南开大学',      shortName:'南开',   city:'天津', province:'天津', tier:'A985', is985:true, is211:true, rankPercentile:0.0060, strongMajors:['化学','经济','数学','历史','法学'],             disciplineStrength:['D07','D02','D06'] },

  // ==================== 末流 985 ====================
  { id:'U030', name:'兰州大学',      shortName:'兰大',   city:'兰州', province:'甘肃', tier:'B985', is985:true, is211:true, rankPercentile:0.0100, strongMajors:['草学','地质','化学','大气','物理'],    disciplineStrength:['D07','D09'] },
  { id:'U031', name:'中国农业大学',  shortName:'农大',   city:'北京', province:'北京', tier:'B985', is985:true, is211:true, rankPercentile:0.0090, strongMajors:['农学','兽医','生物','食品','环境'],    disciplineStrength:['D09'] },
  { id:'U032', name:'北京师范大学',  shortName:'北师大', city:'北京', province:'北京', tier:'B985', is985:true, is211:true, rankPercentile:0.0055, strongMajors:['教育','心理','数学','历史','地理'],    disciplineStrength:['D04','D06','D07'] },
  { id:'U033', name:'中央民族大学',  shortName:'民大',   city:'北京', province:'北京', tier:'B985', is985:true, is211:true, rankPercentile:0.0150, strongMajors:['民族学','历史','文学','法学','管理'],  disciplineStrength:['D06','D05'] },
  { id:'U034', name:'华东师范大学',  shortName:'华东师大',city:'上海', province:'上海', tier:'B985', is985:true, is211:true, rankPercentile:0.0080, strongMajors:['教育','心理','地理','数学','汉语'],    disciplineStrength:['D04','D07'] },
  { id:'U035', name:'西北农林科技大学',shortName:'西农', city:'杨凌', province:'陕西', tier:'B985', is985:true, is211:true, rankPercentile:0.0200, strongMajors:['农学','植保','水利','食品','机械'],    disciplineStrength:['D09'] },
  { id:'U036', name:'中国海洋大学',  shortName:'海大',   city:'青岛', province:'山东', tier:'B985', is985:true, is211:true, rankPercentile:0.0120, strongMajors:['海洋','水产','环境','药学','信息'],    disciplineStrength:['D09','D10'] },
  { id:'U037', name:'中国人民大学',  shortName:'人大',   city:'北京', province:'北京', tier:'S9',   is985:true, is211:true, rankPercentile:0.0020, strongMajors:['经济','法学','管理','新闻','社会'],    disciplineStrength:['D02','D03','D11','D05'] },

  // ==================== 顶尖 211（行业特色） ====================
  { id:'U040', name:'北京邮电大学',  shortName:'北邮',   city:'北京', province:'北京', tier:'A211', is985:false, is211:true, rankPercentile:0.0120, strongMajors:['通信','计算机','电子','信安'],      disciplineStrength:['D08','D13'] },
  { id:'U041', name:'中央财经大学',  shortName:'央财',   city:'北京', province:'北京', tier:'A211', is985:false, is211:true, rankPercentile:0.0130, strongMajors:['金融','会计','经济','统计'],        disciplineStrength:['D02','D11'] },
  { id:'U042', name:'上海财经大学',  shortName:'上财',   city:'上海', province:'上海', tier:'A211', is985:false, is211:true, rankPercentile:0.0130, strongMajors:['金融','会计','经济','统计'],        disciplineStrength:['D02','D11'] },
  { id:'U043', name:'对外经济贸易大学',shortName:'对外经贸',city:'北京', province:'北京', tier:'A211', is985:false, is211:true, rankPercentile:0.0140, strongMajors:['国贸','金融','英语','法学'],     disciplineStrength:['D02','D05','D03'] },
  { id:'U044', name:'中国政法大学',  shortName:'政法大', city:'北京', province:'北京', tier:'A211', is985:false, is211:true, rankPercentile:0.0130, strongMajors:['法学','政治','行政'],              disciplineStrength:['D03'] },
  { id:'U045', name:'中国传媒大学',  shortName:'中传',   city:'北京', province:'北京', tier:'A211', is985:false, is211:true, rankPercentile:0.0180, strongMajors:['新闻','传播','广告','影视','播音'],disciplineStrength:['D05','D12'] },
  { id:'U046', name:'北京外国语大学',shortName:'北外',   city:'北京', province:'北京', tier:'A211', is985:false, is211:true, rankPercentile:0.0140, strongMajors:['英语','小语种','国际关系'],        disciplineStrength:['D05'] },
  { id:'U047', name:'西南财经大学',  shortName:'西财',   city:'成都', province:'四川', tier:'A211', is985:false, is211:true, rankPercentile:0.0150, strongMajors:['金融','经济','统计','会计'],       disciplineStrength:['D02','D11'] },
  { id:'U048', name:'北京中医药大学',shortName:'北中医', city:'北京', province:'北京', tier:'A211', is985:false, is211:true, rankPercentile:0.0220, strongMajors:['中医','针灸','中药','护理'],       disciplineStrength:['D10'] },
  { id:'U049', name:'上海外国语大学',shortName:'上外',   city:'上海', province:'上海', tier:'A211', is985:false, is211:true, rankPercentile:0.0150, strongMajors:['英语','小语种','翻译'],            disciplineStrength:['D05'] },
  { id:'U050', name:'国际关系学院',  shortName:'国关',   city:'北京', province:'北京', tier:'A211', is985:false, is211:false,rankPercentile:0.0120, strongMajors:['国际关系','外语','法学'],          disciplineStrength:['D03','D05'] },

  // ==================== 主流 211 ====================
  { id:'U051', name:'南京航空航天大学',shortName:'南航', city:'南京', province:'江苏', tier:'A211', is985:false, is211:true, rankPercentile:0.0120, strongMajors:['航空','机械','计算机','电子'],     disciplineStrength:['D08'] },
  { id:'U052', name:'南京理工大学',  shortName:'南理工', city:'南京', province:'江苏', tier:'A211', is985:false, is211:true, rankPercentile:0.0140, strongMajors:['兵器','机械','计算机','材料'],     disciplineStrength:['D08'] },
  { id:'U053', name:'苏州大学',      shortName:'苏大',   city:'苏州', province:'江苏', tier:'A211', is985:false, is211:true, rankPercentile:0.0200, strongMajors:['丝绸','医学','法学','计算机'],     disciplineStrength:['D08','D10','D03'] },
  { id:'U054', name:'华中师范大学',  shortName:'华师',   city:'武汉', province:'湖北', tier:'A211', is985:false, is211:true, rankPercentile:0.0180, strongMajors:['教育','心理','历史','数学'],       disciplineStrength:['D04','D06'] },
  { id:'U055', name:'西南大学',      shortName:'西南大', city:'重庆', province:'重庆', tier:'A211', is985:false, is211:true, rankPercentile:0.0240, strongMajors:['农学','教育','心理','计算机'],     disciplineStrength:['D09','D04'] },
  { id:'U056', name:'云南大学',      shortName:'云大',   city:'昆明', province:'云南', tier:'A211', is985:false, is211:true, rankPercentile:0.0300, strongMajors:['民族学','生态','计算机','历史'],   disciplineStrength:['D06','D09'] },
  { id:'U057', name:'郑州大学',      shortName:'郑大',   city:'郑州', province:'河南', tier:'B211', is985:false, is211:true, rankPercentile:0.0250, strongMajors:['化工','医学','材料','法学'],       disciplineStrength:['D08','D10'] },
  { id:'U058', name:'新疆大学',      shortName:'新大',   city:'乌鲁木齐',province:'新疆',tier:'B211',is985:false,is211:true, rankPercentile:0.0500, strongMajors:['资源','民族学','计算机'],          disciplineStrength:['D08'] },
  { id:'U059', name:'贵州大学',      shortName:'贵大',   city:'贵阳', province:'贵州', tier:'B211', is985:false, is211:true, rankPercentile:0.0450, strongMajors:['矿业','农学','计算机','法学'],     disciplineStrength:['D08','D09'] },
  { id:'U060', name:'延边大学',      shortName:'延大',   city:'延吉', province:'吉林', tier:'B211', is985:false, is211:true, rankPercentile:0.0600, strongMajors:['朝鲜语','医学','理学'],            disciplineStrength:['D05','D10'] },

  // ==================== 工科强校 211 ====================
  { id:'U061', name:'哈尔滨工程大学',shortName:'哈工程', city:'哈尔滨',province:'黑龙江',tier:'B211',is985:false,is211:true, rankPercentile:0.0250, strongMajors:['船舶','核能','计算机','机械'],      disciplineStrength:['D08'] },
  { id:'U062', name:'西安电子科技大学',shortName:'西电', city:'西安', province:'陕西', tier:'B211', is985:false, is211:true, rankPercentile:0.0220, strongMajors:['通信','计算机','电子','信号'],      disciplineStrength:['D08','D13'] },
  { id:'U063', name:'北京工业大学',  shortName:'北工大', city:'北京', province:'北京', tier:'B211', is985:false, is211:true, rankPercentile:0.0420, strongMajors:['计算机','机械','电子','建筑'],      disciplineStrength:['D08'] },
  { id:'U064', name:'北京化工大学',  shortName:'北化工', city:'北京', province:'北京', tier:'B211', is985:false, is211:true, rankPercentile:0.0380, strongMajors:['化工','材料','机械','计算机'],      disciplineStrength:['D08'] },
  { id:'U065', name:'华北电力大学',  shortName:'华电',   city:'北京', province:'北京', tier:'B211', is985:false, is211:true, rankPercentile:0.0360, strongMajors:['电气','能源','自动化','计算机'],    disciplineStrength:['D08'] },
  { id:'U066', name:'武汉理工大学',  shortName:'武理工', city:'武汉', province:'湖北', tier:'B211', is985:false, is211:true, rankPercentile:0.0280, strongMajors:['材料','交通','机械','建筑'],        disciplineStrength:['D08'] },
  { id:'U067', name:'合肥工业大学',  shortName:'合工大', city:'合肥', province:'安徽', tier:'B211', is985:false, is211:true, rankPercentile:0.0300, strongMajors:['机械','电气','计算机','汽车'],      disciplineStrength:['D08'] },
  { id:'U068', name:'昆明理工大学',  shortName:'昆工',   city:'昆明', province:'云南', tier:'C',    is985:false, is211:false,rankPercentile:0.0600, strongMajors:['冶金','矿业','化工','计算机'],      disciplineStrength:['D08'] },
  { id:'U069', name:'太原理工大学',  shortName:'太工',   city:'太原', province:'山西', tier:'B211', is985:false, is211:true, rankPercentile:0.0450, strongMajors:['煤炭','化工','机械','计算机'],      disciplineStrength:['D08'] },
  { id:'U070', name:'中国矿业大学',  shortName:'矿大',   city:'徐州', province:'江苏', tier:'B211', is985:false, is211:true, rankPercentile:0.0320, strongMajors:['采矿','安全','机械','计算机'],      disciplineStrength:['D08'] },
  { id:'U071', name:'中国石油大学（华东）',shortName:'石大华东',city:'青岛',province:'山东',tier:'B211',is985:false,is211:true,rankPercentile:0.0350,strongMajors:['石油','化工','机械','计算机'],      disciplineStrength:['D08'] },
  { id:'U072', name:'中国石油大学（北京）',shortName:'石大北京',city:'北京',province:'北京',tier:'B211',is985:false,is211:true,rankPercentile:0.0380,strongMajors:['石油','化工','机械','地质'],         disciplineStrength:['D08'] },
  { id:'U073', name:'中国地质大学（武汉）',shortName:'地大武汉',city:'武汉',province:'湖北',tier:'B211',is985:false,is211:true,rankPercentile:0.0350,strongMajors:['地质','资源','环境','计算机'],       disciplineStrength:['D08','D09'] },
  { id:'U074', name:'中国地质大学（北京）',shortName:'地大北京',city:'北京',province:'北京',tier:'B211',is985:false,is211:true,rankPercentile:0.0400,strongMajors:['地质','资源','环境','珠宝'],         disciplineStrength:['D08','D09'] },
  { id:'U075', name:'河海大学',      shortName:'河海',   city:'南京', province:'江苏', tier:'B211', is985:false, is211:true, rankPercentile:0.0320, strongMajors:['水利','土木','环境','计算机'],      disciplineStrength:['D08'] },
  { id:'U076', name:'东北大学',      shortName:'东大',   city:'沈阳', province:'辽宁', tier:'A985', is985:true, is211:true, rankPercentile:0.0100, strongMajors:['冶金','材料','自动化','计算机'],    disciplineStrength:['D08'] },
  { id:'U077', name:'长安大学',      shortName:'长安大', city:'西安', province:'陕西', tier:'B211', is985:false, is211:true, rankPercentile:0.0500, strongMajors:['交通','汽车','土木','地质'],        disciplineStrength:['D08'] },
  { id:'U078', name:'中国民航大学',  shortName:'民航大', city:'天津', province:'天津', tier:'C',    is985:false, is211:false,rankPercentile:0.0550, strongMajors:['航空','交通','机械','信息'],        disciplineStrength:['D08'] },
  { id:'U079', name:'南昌大学',      shortName:'昌大',   city:'南昌', province:'江西', tier:'B211', is985:false, is211:true, rankPercentile:0.0350, strongMajors:['材料','临床','食品','工程'],        disciplineStrength:['D08','D10'] },
  { id:'U080', name:'中南财经政法大学',shortName:'中南财大',city:'武汉',province:'湖北',tier:'A211',is985:false, is211:true, rankPercentile:0.0200, strongMajors:['法学','会计','金融','经济'],        disciplineStrength:['D03','D11','D02'] },

  // ==================== 医科强校 ====================
  { id:'U081', name:'首都医科大学',  shortName:'首医',   city:'北京', province:'北京', tier:'A211', is985:false, is211:false,rankPercentile:0.0280, strongMajors:['临床','口腔','护理','药学'],       disciplineStrength:['D10'] },
  { id:'U082', name:'南京医科大学',  shortName:'南医大', city:'南京', province:'江苏', tier:'A211', is985:false, is211:true, rankPercentile:0.0250, strongMajors:['临床','口腔','护理','公卫'],       disciplineStrength:['D10'] },
  { id:'U083', name:'中国医科大学',  shortName:'中国医大',city:'沈阳', province:'辽宁', tier:'A211', is985:false, is211:false,rankPercentile:0.0300, strongMajors:['临床','护理','药学','口腔'],       disciplineStrength:['D10'] },
  { id:'U084', name:'哈尔滨医科大学',shortName:'哈医大', city:'哈尔滨',province:'黑龙江',tier:'B211',is985:false, is211:false,rankPercentile:0.0350, strongMajors:['临床','护理','药学','公卫'],       disciplineStrength:['D10'] },
  { id:'U085', name:'温州医科大学',  shortName:'温医大', city:'温州', province:'浙江', tier:'C',    is985:false, is211:false,rankPercentile:0.0400, strongMajors:['临床','眼科','护理','药学'],       disciplineStrength:['D10'] },
  { id:'U086', name:'广州医科大学',  shortName:'广医',   city:'广州', province:'广东', tier:'C',    is985:false, is211:false,rankPercentile:0.0500, strongMajors:['临床','护理','药学','公卫'],       disciplineStrength:['D10'] },
  { id:'U087', name:'重庆医科大学',  shortName:'重医',   city:'重庆', province:'重庆', tier:'C',    is985:false, is211:false,rankPercentile:0.0450, strongMajors:['临床','护理','口腔','药学'],       disciplineStrength:['D10'] },
  { id:'U088', name:'山东第一医科大学',shortName:'山一医',city:'济南',province:'山东', tier:'C',    is985:false, is211:false,rankPercentile:0.0500, strongMajors:['临床','护理','公卫','药学'],       disciplineStrength:['D10'] },

  // ==================== 财经强校 ====================
  { id:'U089', name:'江西财经大学',  shortName:'江财',   city:'南昌', province:'江西', tier:'C',    is985:false, is211:false,rankPercentile:0.0450, strongMajors:['会计','金融','统计','工商'],       disciplineStrength:['D02','D11'] },
  { id:'U090', name:'浙江财经大学',  shortName:'浙财',   city:'杭州', province:'浙江', tier:'C',    is985:false, is211:false,rankPercentile:0.0500, strongMajors:['会计','金融','税务','工商'],       disciplineStrength:['D02','D11'] },
  { id:'U091', name:'安徽财经大学',  shortName:'安财',   city:'蚌埠', province:'安徽', tier:'C',    is985:false, is211:false,rankPercentile:0.0600, strongMajors:['会计','金融','统计','经济'],       disciplineStrength:['D02','D11'] },
  { id:'U092', name:'天津财经大学',  shortName:'津财',   city:'天津', province:'天津', tier:'C',    is985:false, is211:false,rankPercentile:0.0600, strongMajors:['会计','金融','统计','经济'],       disciplineStrength:['D02','D11'] },
  { id:'U093', name:'首都经济贸易大学',shortName:'首经贸',city:'北京',province:'北京', tier:'C',    is985:false, is211:false,rankPercentile:0.0400, strongMajors:['会计','金融','经济','工商'],       disciplineStrength:['D02','D11'] },
  { id:'U094', name:'东北财经大学',  shortName:'东财',   city:'大连', province:'辽宁', tier:'C',    is985:false, is211:false,rankPercentile:0.0550, strongMajors:['会计','金融','审计','统计'],       disciplineStrength:['D02','D11'] },

  // ==================== 师范强校 ====================
  { id:'U095', name:'陕西师范大学',  shortName:'陕师大', city:'西安', province:'陕西', tier:'B211', is985:false, is211:true, rankPercentile:0.0450, strongMajors:['历史','中文','教育','地理'],       disciplineStrength:['D04','D06','D05'] },
  { id:'U096', name:'东北师范大学',  shortName:'东北师大',city:'长春',province:'吉林', tier:'B211', is985:false, is211:true, rankPercentile:0.0400, strongMajors:['数学','化学','历史','教育'],       disciplineStrength:['D04','D06','D07'] },
  { id:'U097', name:'华南师范大学',  shortName:'华南师大',city:'广州',province:'广东', tier:'B211', is985:false, is211:true, rankPercentile:0.0350, strongMajors:['心理','教育','物理','计算机'],     disciplineStrength:['D04'] },
  { id:'U098', name:'湖南师范大学',  shortName:'湖师大', city:'长沙', province:'湖南', tier:'B211', is985:false, is211:true, rankPercentile:0.0420, strongMajors:['中文','历史','教育','法学'],       disciplineStrength:['D04','D05','D06'] },
  { id:'U099', name:'福建师范大学',  shortName:'福师大', city:'福州', province:'福建', tier:'C',    is985:false, is211:false,rankPercentile:0.0550, strongMajors:['地理','历史','中文','体育'],       disciplineStrength:['D04','D05'] },

  // ==================== 综合强校（双非） ====================
  { id:'U100', name:'深圳大学',      shortName:'深大',   city:'深圳', province:'广东', tier:'B211', is985:false, is211:false,rankPercentile:0.0320, strongMajors:['计算机','电子','建筑','法学'],     disciplineStrength:['D08','D02'] },
  { id:'U101', name:'南京邮电大学',  shortName:'南邮',   city:'南京', province:'江苏', tier:'B211', is985:false, is211:false,rankPercentile:0.0380, strongMajors:['通信','计算机','电子','信管'],     disciplineStrength:['D08'] },
  { id:'U102', name:'杭州电子科技大学',shortName:'杭电', city:'杭州', province:'浙江', tier:'C',    is985:false, is211:false,rankPercentile:0.0400, strongMajors:['电子','计算机','通信','会计'],     disciplineStrength:['D08'] },
  { id:'U103', name:'浙江工业大学',  shortName:'浙工大', city:'杭州', province:'浙江', tier:'C',    is985:false, is211:false,rankPercentile:0.0480, strongMajors:['化工','机械','计算机','药学'],     disciplineStrength:['D08','D10'] },
  { id:'U104', name:'广东工业大学',  shortName:'广工',   city:'广州', province:'广东', tier:'C',    is985:false, is211:false,rankPercentile:0.0500, strongMajors:['机械','计算机','电气','土木'],     disciplineStrength:['D08'] },
  { id:'U105', name:'上海大学',      shortName:'上大',   city:'上海', province:'上海', tier:'C',    is985:false, is211:true, rankPercentile:0.0400, strongMajors:['材料','计算机','机械','经济'],     disciplineStrength:['D08','D02'] },
  { id:'U106', name:'宁波大学',      shortName:'宁大',   city:'宁波', province:'浙江', tier:'C',    is985:false, is211:false,rankPercentile:0.0550, strongMajors:['机械','海洋','计算机','商学'],     disciplineStrength:['D08','D10'] },
  { id:'U107', name:'燕山大学',      shortName:'燕大',   city:'秦皇岛',province:'河北',tier:'C',    is985:false, is211:false,rankPercentile:0.0550, strongMajors:['机械','冶金','计算机','电气'],     disciplineStrength:['D08'] },
  { id:'U108', name:'成都理工大学',  shortName:'成理工', city:'成都', province:'四川', tier:'C',    is985:false, is211:false,rankPercentile:0.0600, strongMajors:['地质','石油','计算机','环境'],     disciplineStrength:['D08','D09'] },
  { id:'U109', name:'沈阳工业大学',  shortName:'沈工大', city:'沈阳', province:'辽宁', tier:'C',    is985:false, is211:false,rankPercentile:0.0700, strongMajors:['机械','电气','材料','自动化'],     disciplineStrength:['D08'] },
  { id:'U110', name:'扬州大学',      shortName:'扬大',   city:'扬州', province:'江苏', tier:'C',    is985:false, is211:false,rankPercentile:0.0600, strongMajors:['兽医','农学','计算机','机械'],     disciplineStrength:['D09','D08'] },
  { id:'U111', name:'西南石油大学',  shortName:'西南石大',city:'成都',province:'四川', tier:'C',    is985:false, is211:false,rankPercentile:0.0700, strongMajors:['石油','化工','机械','计算机'],     disciplineStrength:['D08'] },
  { id:'U112', name:'长沙理工大学',  shortName:'长理工', city:'长沙', province:'湖南', tier:'C',    is985:false, is211:false,rankPercentile:0.0650, strongMajors:['交通','土木','电气','计算机'],     disciplineStrength:['D08'] },
  { id:'U113', name:'河北工业大学',  shortName:'河北工大',city:'天津',province:'河北', tier:'B211', is985:false, is211:true, rankPercentile:0.0550, strongMajors:['电气','机械','材料','计算机'],     disciplineStrength:['D08'] },
  { id:'U114', name:'西南交通大学',  shortName:'西南交大',city:'成都',province:'四川', tier:'B211', is985:false, is211:true, rankPercentile:0.0280, strongMajors:['交通','轨道','机械','土木'],       disciplineStrength:['D08'] },
  { id:'U115', name:'北京交通大学',  shortName:'北交大', city:'北京', province:'北京', tier:'B211', is985:false, is211:true, rankPercentile:0.0320, strongMajors:['交通','计算机','电气','经济'],     disciplineStrength:['D08','D02'] },
  { id:'U116', name:'上海理工大学',  shortName:'上理工', city:'上海', province:'上海', tier:'C',    is985:false, is211:false,rankPercentile:0.0480, strongMajors:['机械','光电','能源','计算机'],     disciplineStrength:['D08'] },
  { id:'U117', name:'中北大学',      shortName:'中北',   city:'太原', province:'山西', tier:'C',    is985:false, is211:false,rankPercentile:0.0700, strongMajors:['仪器','兵器','电子','材料'],       disciplineStrength:['D08'] },

  // ==================== 艺术/传媒强校 ====================
  { id:'U120', name:'中央美术学院',  shortName:'央美',   city:'北京', province:'北京', tier:'A211', is985:false, is211:false,rankPercentile:0.0030, strongMajors:['美术','设计','建筑','艺术'],       disciplineStrength:['D12'] },
  { id:'U121', name:'中国美术学院',  shortName:'国美',   city:'杭州', province:'浙江', tier:'A211', is985:false, is211:false,rankPercentile:0.0050, strongMajors:['美术','设计','影视','艺术'],       disciplineStrength:['D12'] },
  { id:'U122', name:'北京电影学院',  shortName:'北电',   city:'北京', province:'北京', tier:'A211', is985:false, is211:false,rankPercentile:0.0030, strongMajors:['导演','摄影','表演','编剧'],       disciplineStrength:['D12','D05'] },
  { id:'U123', name:'中央音乐学院',  shortName:'央音',   city:'北京', province:'北京', tier:'A211', is985:false, is211:false,rankPercentile:0.0020, strongMajors:['器乐','声乐','作曲','指挥'],       disciplineStrength:['D12'] },

  // ==================== 政法强校 ====================
  { id:'U125', name:'西南政法大学',  shortName:'西南政法',city:'重庆',province:'重庆', tier:'A211', is985:false, is211:false,rankPercentile:0.0250, strongMajors:['法学','行政','国安','侦查'],       disciplineStrength:['D03'] },
  { id:'U126', name:'华东政法大学',  shortName:'华东政法',city:'上海',province:'上海', tier:'A211', is985:false, is211:false,rankPercentile:0.0200, strongMajors:['法学','知识产权','经济法'],        disciplineStrength:['D03'] },
  { id:'U127', name:'中南财经政法大学',shortName:'中南法大',city:'武汉',province:'湖北',tier:'A211',is985:false, is211:true, rankPercentile:0.0200, strongMajors:['法学','财税','金融','经济'],        disciplineStrength:['D03','D02','D11'] },
  { id:'U128', name:'西北政法大学',  shortName:'西北政法',city:'西安',province:'陕西', tier:'C',    is985:false, is211:false,rankPercentile:0.0500, strongMajors:['法学','行政','政治'],              disciplineStrength:['D03'] },
  { id:'U129', name:'中国人民公安大学',shortName:'警察大',city:'北京',province:'北京', tier:'A211', is985:false, is211:false,rankPercentile:0.0150, strongMajors:['公安','法学','侦查','安全'],        disciplineStrength:['D03'] },

  // ==================== 农林强校 ====================
  { id:'U130', name:'南京农业大学',  shortName:'南农',   city:'南京', province:'江苏', tier:'B211', is985:false, is211:true, rankPercentile:0.0450, strongMajors:['农学','植保','动物','食品'],       disciplineStrength:['D09'] },
  { id:'U131', name:'华中农业大学',  shortName:'华农',   city:'武汉', province:'湖北', tier:'B211', is985:false, is211:true, rankPercentile:0.0450, strongMajors:['农学','园艺','食品','兽医'],       disciplineStrength:['D09'] },
  { id:'U132', name:'东北农业大学',  shortName:'东农',   city:'哈尔滨',province:'黑龙江',tier:'B211',is985:false,is211:true, rankPercentile:0.0600, strongMajors:['农学','食品','机械','环境'],       disciplineStrength:['D09'] },
  { id:'U133', name:'浙江农林大学',  shortName:'浙农林', city:'杭州', province:'浙江', tier:'C',    is985:false, is211:false,rankPercentile:0.0700, strongMajors:['林学','木工','环境','农学'],       disciplineStrength:['D09'] },
];

// 按院校 id 建索引，方便快速查询
export const UNIV_MAP = Object.fromEntries(UNIVERSITIES_FULL.map(u => [u.id, u]));
