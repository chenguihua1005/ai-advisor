// 主应用 — 5步向导状态机
import { HOLLAND_QUESTIONS, RIASEC_LABELS } from './data/questions.js';
import { MAJORS } from './data/majors.js';
import { calcRiasecScores } from './modules/personality.js';
import { recommendDisciplines, recommendMajors } from './modules/recommender.js';
import { matchUniversities } from './modules/matcher.js';
import {
  parseImportedCSV, saveImportedRecords,
  clearImportedRecords, getImportSummary,
} from './services/dataService.js';
import { getRelevantTrajectories } from './data/alumni_trajectories.js';
import {
  filterMajorsBySubjects,
  checkDisciplineCompatibility,
  getSubjectAdvice,
  PROVINCE_GAOKAO_SYSTEM,
  SUBJECTS,
} from './modules/subjectFilter.js';

// ============ 状态管理 ============
const state = {
  step: 1,          // 当前步骤 1-5
  answers: {},      // Holland测试答案 { qId: score }
  riasec: null,     // 测试结果
  profile: null,    // 性格分析
  userInfo: {       // 步骤2收集
    goal: '',       // work/postgrad/civil/startup/abroad
    city: '',
    careerField: '',
  },
  disciplines: [],       // 推荐的学科门类
  selectedDisciplines: [], // 用户选择的门类
  majors: [],            // 推荐的专业
  selectedMajors: [],    // 用户选择的专业
  subjectInfo: {         // 新高考选科
    province: '',
    system: '',          // '3+1+2' | '3+3' | '文理' | ''
    first: '',           // 'P' | 'H'
    second: [],          // ['C','B'] 等
  },
  examInfo: {           // 步骤4
    score: 0,
    province: '',
    stream: 'science',
    rankPercentile: null,
  },
  universityResult: null, // 冲稳保结果
  currentQuestionIdx: 0,  // 测试当前题目索引
};

// ============ 步骤渲染器 ============
const steps = {
  1: renderStep1,
  2: renderStep2,
  3: renderStep3,
  4: renderStep4,
  5: renderStep5,
};

function init() {
  renderProgress();
  renderCurrentStep();
}

function renderProgress() {
  const stepNames = ['性格测试', '了解信息', '学科&专业', '选校策略', '综合建议'];
  const container = document.getElementById('progress-bar');
  container.innerHTML = stepNames.map((name, i) => {
    const idx = i + 1;
    const active = idx === state.step ? 'active' : '';
    const done = idx < state.step ? 'done' : '';
    return `<div class="step-item ${active} ${done}">
      <div class="step-num">${done ? '✓' : idx}</div>
      <div class="step-name">${name}</div>
    </div>`;
  }).join('<div class="step-line"></div>');
}

function renderCurrentStep() {
  const container = document.getElementById('main-content');
  container.innerHTML = '';
  steps[state.step](container);
}

// ============ Step 1: Holland 性格测试 ============
// quickMode: false=答题模式，true=快捷选择模式
let step1QuickMode = false;

// 快捷选择时暂存的类型顺序（点击顺序即优先级）
let quickSelected = [];   // e.g. ['I', 'R', 'A']

// RIASEC 各类型的详细说明（用于快捷卡片）
const RIASEC_QUICK_INFO = {
  R: { careers: '工程师 · 技师 · 建筑师 · 程序员', keywords: '动手 · 机械 · 工具 · 户外', color: '#f59e0b' },
  I: { careers: '科学家 · 数据分析师 · 医生 · 研究员', keywords: '分析 · 探究 · 数据 · 实验', color: '#3b82f6' },
  A: { careers: '设计师 · 作家 · 艺术家 · 导演', keywords: '创意 · 表达 · 美感 · 自由', color: '#8b5cf6' },
  S: { careers: '教师 · 心理咨询 · 社工 · 医护', keywords: '助人 · 沟通 · 团队 · 服务', color: '#22c55e' },
  E: { careers: '管理者 · 律师 · 销售 · 创业者', keywords: '领导 · 说服 · 竞争 · 目标', color: '#ef4444' },
  C: { careers: '会计师 · 行政 · 程序员 · 数据员', keywords: '有序 · 细节 · 规则 · 执行', color: '#64748b' },
};

function renderStep1(container) {
  if (step1QuickMode) {
    renderStep1Quick(container);
    return;
  }

  const q = HOLLAND_QUESTIONS[state.currentQuestionIdx];
  const total = HOLLAND_QUESTIONS.length;
  const progress = Math.round((state.currentQuestionIdx / total) * 100);

  container.innerHTML = `
    <div class="step-card">
      <div class="step1-header">
        <div>
          <h2>性格与职业测试</h2>
          <p class="step-desc">基于 Holland RIASEC 模型，帮助了解你的性格偏好。请根据真实感受选择，没有对错之分。</p>
        </div>
        <button class="btn-quick-entry" onclick="switchToQuickMode()">
          ⚡ 已知性格类型？<br><span>直接选择，跳过60题</span>
        </button>
      </div>

      <div class="test-progress">
        <div class="progress-bar-inner">
          <div class="progress-fill" style="width:${progress}%"></div>
        </div>
        <span class="progress-text">${state.currentQuestionIdx + 1} / ${total}</span>
      </div>

      <div class="question-card" id="question-card">
        <div class="question-type-badge">${RIASEC_LABELS[q.type].icon} ${RIASEC_LABELS[q.type].name}</div>
        <p class="question-text">${q.text}</p>

        <div class="likert-scale">
          ${[1,2,3,4,5].map(score => `
            <label class="likert-item ${state.answers[q.id] === score ? 'selected' : ''}">
              <input type="radio" name="q${q.id}" value="${score}"
                ${state.answers[q.id] === score ? 'checked' : ''}
                onchange="selectAnswer(${q.id}, ${score})">
              <span class="likert-dot"></span>
              <span class="likert-label">${getLikertLabel(score)}</span>
            </label>
          `).join('')}
        </div>
      </div>

      <div class="nav-buttons">
        ${state.currentQuestionIdx > 0 ? `<button class="btn-secondary" onclick="prevQuestion()">← 上一题</button>` : '<div></div>'}
        <button class="btn-primary" onclick="nextQuestion()"
          ${state.answers[q.id] == null ? 'disabled' : ''} id="next-btn">
          ${state.currentQuestionIdx < total - 1 ? '下一题 →' : '完成测试 →'}
        </button>
      </div>
    </div>
  `;
}

// 快捷选择面板
function renderStep1Quick(container) {
  const types = ['R', 'I', 'A', 'S', 'E', 'C'];

  container.innerHTML = `
    <div class="step-card">
      <div class="step1-header">
        <div>
          <h2>⚡ 快速选择性格类型</h2>
          <p class="step-desc">按优先级点选 1-3 个最符合你的类型（<strong>先点的权重更高</strong>），完成后直接进入专业推荐。</p>
        </div>
        <button class="btn-quick-entry btn-back-full" onclick="switchToFullMode()">
          📝 切换完整测试<br><span>60题，结果更准确</span>
        </button>
      </div>

      <div class="quick-type-grid">
        ${types.map(t => {
          const info = RIASEC_QUICK_INFO[t];
          const label = RIASEC_LABELS[t];
          const selIdx = quickSelected.indexOf(t);
          const selClass = selIdx >= 0 ? 'quick-card-selected' : '';
          const rankBadge = selIdx >= 0
            ? `<span class="quick-rank-badge" style="background:${info.color}">${['主','次','辅'][selIdx] || selIdx+1}</span>`
            : '';
          return `
          <div class="quick-type-card ${selClass}" onclick="toggleQuickType('${t}')"
               style="${selIdx >= 0 ? `border-color:${info.color};box-shadow:0 0 0 3px ${info.color}22` : ''}">
            ${rankBadge}
            <div class="qtc-icon">${label.icon}</div>
            <div class="qtc-name">${label.name}</div>
            <div class="qtc-desc">${label.desc}</div>
            <div class="qtc-keywords">${info.keywords}</div>
            <div class="qtc-careers">代表职业：${info.careers}</div>
          </div>`;
        }).join('')}
      </div>

      <div class="quick-selected-bar ${quickSelected.length === 0 ? 'hidden' : ''}">
        已选：${quickSelected.map((t, i) => `
          <span class="quick-sel-chip" style="background:${RIASEC_QUICK_INFO[t].color}">
            ${['主','次','辅'][i]} ${RIASEC_LABELS[t].icon} ${RIASEC_LABELS[t].name}
          </span>`).join(' → ')}
        <span class="quick-sel-hint">（点击卡片可取消/重新排序）</span>
      </div>

      <div class="nav-buttons">
        <div></div>
        <button class="btn-primary" onclick="confirmQuickSelect()"
          id="quick-confirm-btn" ${quickSelected.length === 0 ? 'disabled' : ''}>
          确认，进入下一步 →
        </button>
      </div>
    </div>
  `;
}

window.switchToQuickMode = function() {
  step1QuickMode = true;
  quickSelected = [];
  renderCurrentStep();
};

window.switchToFullMode = function() {
  step1QuickMode = false;
  renderCurrentStep();
};

window.toggleQuickType = function(type) {
  const idx = quickSelected.indexOf(type);
  if (idx >= 0) {
    quickSelected.splice(idx, 1);
  } else if (quickSelected.length < 3) {
    quickSelected.push(type);
  } else {
    // 已选3个，替换最后一个
    quickSelected[2] = type;
  }
  renderCurrentStep();  // 重绘快捷面板
};

// 根据用户选择的1-3个类型合成RIASEC分数，然后直接跳到Step2
window.confirmQuickSelect = function() {
  if (quickSelected.length === 0) return;

  // 按优先级分配分数：主=88，次=72，辅=55，其余=20
  const scoreMap = { 0: 88, 1: 72, 2: 55 };
  const scores = { R: 20, I: 20, A: 20, S: 20, E: 20, C: 20 };
  quickSelected.forEach((t, i) => { scores[t] = scoreMap[i]; });

  // 凑出完整的 topThree（若只选了1-2个，从其余中取高RIASEC邻接类型补全）
  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  const topThree = sorted.slice(0, 3).map(([t]) => t);
  const topCode  = topThree.join('');

  const primaryType = topThree[0];
  const secondaryType = topThree[1];

  const profile = {
    summary: `你是 ${RIASEC_LABELS[primaryType].name}（${primaryType}）主导型，辅以${RIASEC_LABELS[secondaryType].name}（${secondaryType}）特质`,
    strengths: [RIASEC_LABELS[primaryType].desc, RIASEC_LABELS[secondaryType].desc],
    suitableWork: [`${RIASEC_LABELS[primaryType].name}相关工作`, `${RIASEC_LABELS[secondaryType].name}相关工作`],
    suitableEnv: [`适合${RIASEC_LABELS[primaryType].name}的工作环境`],
    warning: `基于快速选择生成的性格画像，完整60题测试结果更准确`,
    topThree,
  };

  state.riasec = scores;
  state.profile = profile;
  state.riasecTopCode = topCode;

  goToStep(2);
};

function getLikertLabel(score) {
  return ['', '完全不符合', '不太符合', '一般', '比较符合', '非常符合'][score];
}

window.selectAnswer = function(qId, score) {
  state.answers[qId] = score;
  document.getElementById('next-btn').disabled = false;
  // 高亮选中
  document.querySelectorAll('.likert-item').forEach((el, i) => {
    el.classList.toggle('selected', i + 1 === score);
  });
};

window.nextQuestion = function() {
  const q = HOLLAND_QUESTIONS[state.currentQuestionIdx];
  if (state.answers[q.id] == null) return;

  if (state.currentQuestionIdx < HOLLAND_QUESTIONS.length - 1) {
    state.currentQuestionIdx++;
    renderCurrentStep();
  } else {
    // 测试完成 → 计算结果
    const result = calcRiasecScores(state.answers);
    state.riasec = result.scores;
    state.profile = { ...result.profile, topThree: result.topThree };
    state.riasecTopCode = result.topCode;
    goToStep(2);
  }
};

window.prevQuestion = function() {
  if (state.currentQuestionIdx > 0) {
    state.currentQuestionIdx--;
    renderCurrentStep();
  }
};

// ============ Step 2: 基本信息收集 ============
function renderStep2(container) {
  const { scores, topCode, profile } = {
    scores: state.riasec,
    topCode: state.riasecTopCode,
    profile: state.profile,
  };

  const sortedScores = Object.entries(scores).sort((a, b) => b[1] - a[1]);

  container.innerHTML = `
    <div class="step-card">
      <h2>测试结果 & 补充信息</h2>

      <!-- 测试结果展示 -->
      <div class="result-section">
        <h3>你的性格类型：${topCode} 型</h3>
        <p class="profile-summary">${profile.summary}</p>

        <div class="riasec-chart">
          ${sortedScores.map(([type, score]) => `
            <div class="riasec-bar-row">
              <span class="type-label">${RIASEC_LABELS[type].icon} ${RIASEC_LABELS[type].name}</span>
              <div class="bar-wrap">
                <div class="bar-fill" style="width:${score}%" data-score="${score}"></div>
              </div>
              <span class="score-num">${score}</span>
            </div>
          `).join('')}
        </div>

        <div class="profile-tags">
          <div class="tag-group">
            <span class="tag-label">性格优势：</span>
            ${profile.strengths.map(s => `<span class="tag">${s}</span>`).join('')}
          </div>
          <div class="tag-group">
            <span class="tag-label">适合环境：</span>
            ${profile.suitableEnv.map(s => `<span class="tag">${s}</span>`).join('')}
          </div>
        </div>
      </div>

      <!-- 补充信息收集 -->
      <div class="form-section">
        <h3>填写更多信息，让推荐更精准</h3>

        <div class="form-group">
          <label>毕业后的主要目标是？</label>
          <div class="radio-cards">
            ${[
              { val: 'work', label: '直接就业', desc: '毕业找工作，越快越好' },
              { val: 'postgrad', label: '国内考研', desc: '本科毕业后继续深造' },
              { val: 'civil', label: '考公/考编', desc: '进体制，稳定第一' },
              { val: 'startup', label: '创业/自媒体', desc: '想自己做事' },
              { val: 'abroad', label: '出国留学', desc: '申请海外研究生' },
            ].map(opt => `
              <label class="radio-card ${state.userInfo.goal === opt.val ? 'selected' : ''}">
                <input type="radio" name="goal" value="${opt.val}"
                  onchange="updateInfo('goal', '${opt.val}')">
                <span class="rc-title">${opt.label}</span>
                <span class="rc-desc">${opt.desc}</span>
              </label>
            `).join('')}
          </div>
        </div>

        <div class="form-group">
          <label>未来希望在哪个城市工作？</label>
          <select id="city-select" onchange="updateInfo('city', this.value)">
            <option value="">请选择...</option>
            ${['北京','上海','深圳','杭州','广州','成都','武汉','南京','西安','其他城市']
              .map(c => `<option value="${c}" ${state.userInfo.city === c ? 'selected' : ''}>${c}</option>`)
              .join('')}
          </select>
        </div>

        <div class="form-group">
          <label>对哪个行业最感兴趣？（可不填）</label>
          <select id="field-select" onchange="updateInfo('careerField', this.value)">
            <option value="">不确定 / 随便</option>
            ${['互联网/科技','金融/投资','医疗/健康','教育','制造业/新能源','政府/公务员','媒体/文化创意','其他']
              .map(f => `<option value="${f}" ${state.userInfo.careerField === f ? 'selected' : ''}>${f}</option>`)
              .join('')}
          </select>
        </div>
      </div>

      <div class="nav-buttons">
        <button class="btn-secondary" onclick="goToStep(1)">← 重新测试</button>
        <button class="btn-primary" onclick="goToStep(3)"
          id="step2-next"
          ${!state.userInfo.goal || !state.userInfo.city ? 'disabled' : ''}>
          查看推荐专业 →
        </button>
      </div>
    </div>
  `;
}

window.updateInfo = function(field, value) {
  state.userInfo[field] = value;
  const btn = document.getElementById('step2-next');
  if (btn) btn.disabled = !state.userInfo.goal || !state.userInfo.city;
  // 更新选中状态
  document.querySelectorAll(`[name="${field}"]`).forEach(el => {
    el.closest('.radio-card')?.classList.toggle('selected', el.value === value);
  });
};

// ============ Step 3: 学科门类 + 专业推荐 ============
function renderStep3(container) {
  // 计算推荐
  const discResults = recommendDisciplines(state.riasec, state.userInfo.city, state.userInfo.goal);
  state.disciplines = discResults.slice(0, 6);

  // 如果已有选择，用已选的门类推专业；否则用Top3
  const discIds = state.selectedDisciplines.length > 0
    ? state.selectedDisciplines
    : discResults.slice(0, 3).map(d => d.id);

  const majorResults = recommendMajors({
    riasecScores: state.riasec,
    selectedDisciplines: discIds,
    careerGoal: state.userInfo.goal,
    targetCity: state.userInfo.city,
    careerField: state.userInfo.careerField,
  });
  state.majors = majorResults;

  // 选科建议横幅（有选科数据时显示）
  const subjectAdvices = state.subjectInfo.first
    ? getSubjectAdvice(state.subjectInfo, state.disciplines)
    : [];

  container.innerHTML = `
    <div class="step-card">
      <h2>学科门类 & 专业推荐</h2>
      ${subjectAdvices.map(a => `
        <div class="advice-banner advice-${a.level}">${a.msg}</div>
      `).join('')}

      <!-- 学科门类 -->
      <div class="section">
        <h3>推荐学科门类（选1-3个你感兴趣的）</h3>
        ${state.subjectInfo.first ? `
          <div class="subject-hint-bar">
            已填选科：首选<strong>${SUBJECTS[state.subjectInfo.first]?.name}</strong>，
            再选<strong>${(state.subjectInfo.second || []).map(s => SUBJECTS[s]?.name).join('、') || '未填'}</strong>
            — 不兼容的专业已标注
          </div>` : ''}
        <div class="disc-grid">
          ${state.disciplines.map(disc => {
            const compat = checkDisciplineCompatibility(state.subjectInfo, disc.id);
            return `
            <div class="disc-card ${state.selectedDisciplines.includes(disc.id) ? 'selected' : ''} ${compat.level === 'warn' ? 'disc-warn' : ''}"
              onclick="toggleDiscipline('${disc.id}')">
              <div class="disc-icon">${disc.icon}</div>
              <div class="disc-name">${disc.name}</div>
              <div class="disc-score">匹配度 ${Math.round(disc.similarity * 100)}%</div>
              ${compat.note ? `<div class="disc-compat-note">${compat.note}</div>` : ''}
              <div class="disc-note">${disc.zhangNote}</div>
            </div>`;
          }).join('')}
        </div>
      </div>

      <!-- 专业推荐 -->
      <div class="section">
        <h3>推荐具体专业</h3>
        <div class="majors-list">
          ${filterMajorsBySubjects(state.majors, state.subjectInfo).map((major, i) => {
            const blocked = major.subjectCompat?.level === 'block';
            return `
            <div class="major-item ${state.selectedMajors.includes(major.id) ? 'selected' : ''} ${blocked ? 'major-blocked' : ''}"
              onclick="${blocked ? `showToast('${major.subjectCompat.reason}')` : `toggleMajor('${major.id}')`}">
              <div class="major-rank">${i + 1}</div>
              <div class="major-info">
                <div class="major-name">${major.name}
                  <span class="ai-risk ai-${major.aiRisk}">AI风险${major.aiRisk === 'low' ? '低' : major.aiRisk === 'medium' ? '中' : '高'}</span>
                  ${blocked ? `<span class="subject-block-badge">选科不符</span>` : ''}
                </div>
                <div class="major-meta">
                  应届薪资中位数 ${major.salaryMedian}万/年 · 就业率${(major.employmentRate * 100).toFixed(0)}%
                </div>
                ${blocked ? `<div class="subject-block-reason">⚠️ ${major.subjectCompat.reason}</div>` : `
                <div class="major-reasons">
                  ${major.matchReasons.slice(0, 3).map(r => `<span class="reason-tag">✓ ${r}</span>`).join('')}
                </div>`}
                <div class="zhang-note">💬 ${major.zhangNote}</div>
              </div>
              <div class="major-select-hint">${blocked ? '不可选' : state.selectedMajors.includes(major.id) ? '已选 ✓' : '点击选择'}</div>
            </div>`;
          }).join('')}
        </div>
      </div>

      <div class="nav-buttons">
        <button class="btn-secondary" onclick="goToStep(2)">← 上一步</button>
        <button class="btn-primary" onclick="goToStep(4)">填写分数 →</button>
      </div>
    </div>
  `;
}

window.toggleDiscipline = function(discId) {
  const idx = state.selectedDisciplines.indexOf(discId);
  if (idx >= 0) {
    state.selectedDisciplines.splice(idx, 1);
  } else {
    if (state.selectedDisciplines.length < 3) {
      state.selectedDisciplines.push(discId);
    } else {
      showToast('最多选3个学科门类');
      return;
    }
  }
  renderCurrentStep();
};

window.toggleMajor = function(majorId) {
  const idx = state.selectedMajors.indexOf(majorId);
  if (idx >= 0) {
    state.selectedMajors.splice(idx, 1);
  } else {
    if (state.selectedMajors.length < 5) {
      state.selectedMajors.push(majorId);
    } else {
      showToast('最多选5个专业');
      return;
    }
  }
  renderCurrentStep();
};

// ============ Step 4: 考试信息 + 选校 ============
function renderStep4(container) {
  container.innerHTML = `
    <div class="step-card">
      <h2>填写考试信息</h2>
      <p class="step-desc">根据你的高考分数和省份，为你制定冲稳保选校方案。</p>

      <div class="form-section">
        <div class="form-row">
          <div class="form-group">
            <label>高考分数</label>
            <input type="number" id="score-input" placeholder="如：580"
              min="200" max="750" value="${state.examInfo.score || ''}"
              oninput="updateExamInfo('score', parseInt(this.value))">
          </div>
          <div class="form-group">
            <label>所在省份</label>
            <select id="province-select" onchange="updateExamInfo('province', this.value)">
              <option value="">请选择...</option>
              ${['河南','广东','山东','四川','河北','湖南','江苏','安徽','湖北','广西',
                 '云南','贵州','江西','山西','陕西','辽宁','黑龙江','吉林','福建','浙江',
                 '北京','上海','天津','重庆','内蒙古','新疆','甘肃','宁夏','青海','西藏','海南']
                .map(p => `<option value="${p}" ${state.examInfo.province === p ? 'selected' : ''}>${p}</option>`)
                .join('')}
            </select>
          </div>
        </div>

        <div class="form-group" id="stream-group">
          ${renderSubjectSelector(state.examInfo.province)}
        </div>

        <div class="form-group optional">
          <label>已知全省排名（选填，更精准）</label>
          <input type="number" id="rank-input" placeholder="如：5000"
            min="1"
            oninput="updateRankManual(this.value)">
        </div>
      </div>

      <!-- CSV 数据导入 -->
      <div class="import-section">
        <div class="import-header" onclick="toggleImportPanel()">
          📥 导入省招办历年分数线数据
          ${(() => { const s = getImportSummary(); return s ? `<span class="import-badge">${s.total}条已导入</span>` : '<span class="import-tip">可选，提升准确度</span>'; })()}
          <span class="import-toggle" id="import-toggle">▼</span>
        </div>
        <div id="import-panel" class="import-panel hidden">
          <p class="import-desc">
            从阳光高考网/省招办官网下载历年录取分数CSV，粘贴到下方。<br>
            <strong>表头格式：</strong>学校名称, 专业组, 最低分, 最低位次, 省份, 年份, 科类
          </p>
          <textarea id="csv-input" rows="5"
            placeholder="学校名称,专业组,最低分,最低位次,省份,年份,科类&#10;清华大学,计算机类,677,312,广东,2024,物理&#10;北京大学,理科试验班,672,398,广东,2024,物理"></textarea>
          <div class="import-actions">
            <button class="btn-secondary btn-sm" onclick="handleCSVImport()">解析并导入</button>
            <button class="btn-secondary btn-sm btn-danger" onclick="handleClearImport()">清除已导入数据</button>
          </div>
          <div id="import-result"></div>
        </div>
      </div>

      <div id="university-result" class="university-result hidden"></div>

      <div class="nav-buttons">
        <button class="btn-secondary" onclick="goToStep(3)">← 上一步</button>
        <button class="btn-primary" onclick="calcUniversities()" id="calc-btn"
          ${!state.examInfo.score || !state.examInfo.province ? 'disabled' : ''}>
          生成志愿方案 →
        </button>
      </div>
    </div>
  `;
}

// 根据省份渲染选科组件（传统文理 / 3+1+2 / 3+3）
function renderSubjectSelector(province) {
  const system = PROVINCE_GAOKAO_SYSTEM[province] || '';
  const si = state.subjectInfo;

  if (!province) {
    return `<label>文理科 / 新高考选科</label>
      <p class="form-hint">请先选择省份，将自动显示对应的选科方式</p>`;
  }

  if (system === '文理') {
    return `<label>考试类型</label>
      <div class="radio-inline">
        <label><input type="radio" name="stream" value="science"
          ${state.examInfo.stream === 'science' ? 'checked' : ''}
          onchange="setTraditionalStream('science')"> 理科</label>
        <label><input type="radio" name="stream" value="liberal"
          ${state.examInfo.stream === 'liberal' ? 'checked' : ''}
          onchange="setTraditionalStream('liberal')"> 文科</label>
      </div>`;
  }

  const secondOptions = ['C', 'B', 'Po', 'G'];
  return `<label>${province} · ${system} 新高考选科</label>
    <div class="subject-selector">
      <div class="subject-group">
        <span class="subject-group-label">首选（必选1门）</span>
        <div class="subject-chips">
          ${['P', 'H'].map(s => `
            <button type="button" class="subject-chip ${si.first === s ? 'active' : ''}"
              onclick="setFirstSubject('${s}')">
              ${SUBJECTS[s].icon} ${SUBJECTS[s].name}
            </button>`).join('')}
        </div>
      </div>
      <div class="subject-group">
        <span class="subject-group-label">再选（选2门）</span>
        <div class="subject-chips">
          ${secondOptions.map(s => `
            <button type="button"
              class="subject-chip ${(si.second || []).includes(s) ? 'active' : ''}"
              onclick="toggleSecondSubject('${s}')">
              ${SUBJECTS[s].icon} ${SUBJECTS[s].name}
            </button>`).join('')}
        </div>
        <span class="subject-count-hint">已选 ${(si.second || []).length}/2</span>
      </div>
    </div>`;
}

window.setFirstSubject = function(subj) {
  state.subjectInfo.first = subj;
  state.subjectInfo.province = state.examInfo.province;
  state.subjectInfo.system = PROVINCE_GAOKAO_SYSTEM[state.examInfo.province] || '';
  state.examInfo.stream = subj === 'P' ? 'science' : 'liberal';
  document.getElementById('stream-group').innerHTML = renderSubjectSelector(state.examInfo.province);
};

window.toggleSecondSubject = function(subj) {
  const arr = state.subjectInfo.second || [];
  const idx = arr.indexOf(subj);
  if (idx >= 0) {
    arr.splice(idx, 1);
  } else if (arr.length < 2) {
    arr.push(subj);
  } else {
    showToast('再选科目最多2门');
    return;
  }
  state.subjectInfo.second = arr;
  document.getElementById('stream-group').innerHTML = renderSubjectSelector(state.examInfo.province);
};

window.setTraditionalStream = function(stream) {
  state.examInfo.stream = stream;
  state.subjectInfo.first = stream === 'science' ? 'P' : 'H';
  state.subjectInfo.second = [];
  state.subjectInfo.province = state.examInfo.province;
};

// ---- CSV 导入 handlers ----
window.toggleImportPanel = function() {
  const panel  = document.getElementById('import-panel');
  const toggle = document.getElementById('import-toggle');
  const hidden = panel.classList.toggle('hidden');
  toggle.textContent = hidden ? '▼' : '▲';
};

window.handleCSVImport = function() {
  const text   = document.getElementById('csv-input')?.value?.trim();
  const result = document.getElementById('import-result');
  if (!text) { result.innerHTML = '<p class="import-error">请先粘贴 CSV 内容</p>'; return; }

  const { records, errors } = parseImportedCSV(text);
  if (records.length === 0) {
    result.innerHTML = `<p class="import-error">未解析到有效记录。${errors[0] || '请检查格式'}</p>`;
    return;
  }
  const { added } = saveImportedRecords(records);
  const summary   = getImportSummary();
  result.innerHTML = `
    <p class="import-success">✓ 成功导入 ${records.length} 条，新增 ${added} 条
      （累计 ${summary?.total || 0} 条，覆盖 ${summary?.schools || 0} 所院校）</p>
    ${errors.length ? `<p class="import-error">跳过 ${errors.length} 行：${errors[0]}</p>` : ''}`;
  document.getElementById('csv-input').value = '';
};

window.handleClearImport = function() {
  clearImportedRecords();
  const result = document.getElementById('import-result');
  if (result) result.innerHTML = '<p class="import-success">已清除所有导入数据</p>';
  // 更新 badge
  const header = document.querySelector('.import-header');
  if (header) {
    const badge = header.querySelector('.import-badge');
    if (badge) badge.outerHTML = '<span class="import-tip">可选，提升准确度</span>';
  }
};

window.updateExamInfo = function(field, value) {
  state.examInfo[field] = value;
  // 省份变更时同步选科面板和 subjectInfo
  if (field === 'province') {
    state.subjectInfo.province = value;
    state.subjectInfo.system = PROVINCE_GAOKAO_SYSTEM[value] || '';
    state.subjectInfo.first = '';
    state.subjectInfo.second = [];
    const group = document.getElementById('stream-group');
    if (group) group.innerHTML = renderSubjectSelector(value);
  }
  const btn = document.getElementById('calc-btn');
  if (btn) btn.disabled = !state.examInfo.score || !state.examInfo.province;
};

window.updateRankManual = function(val) {
  const pop = state.examInfo.province
    ? (window.PROVINCE_GAOKAO_POPULATION?.[state.examInfo.province] || 50) * 10000
    : 500000;
  state.examInfo.rankPercentile = val ? parseInt(val) / pop : null;
};

window.calcUniversities = function() {
  const result = matchUniversities({
    score: state.examInfo.score,
    province: state.examInfo.province,
    stream: state.examInfo.stream,
    selectedMajors: state.selectedMajors,
    manualRankPercentile: state.examInfo.rankPercentile,
    topN: 4,
  });

  state.universityResult = result;

  const container = document.getElementById('university-result');
  container.classList.remove('hidden');
  container.innerHTML = renderUniversityResult(result);
};

function renderUniversityResult(result) {
  const tiers = [
    { key: 'reach', label: '🚀 冲一冲', desc: '有一定难度，但努力可能录取', color: '#e74c3c' },
    { key: 'match', label: '🎯 稳一稳', desc: '历史录取分与你分数相近', color: '#3498db' },
    { key: 'safety', label: '🛡️ 保一保', desc: '录取概率高，保底选择', color: '#27ae60' },
  ];

  return `
    <h3>志愿方案（位次百分比：前 ${(result.userPercentile * 100).toFixed(2)}%）</h3>
    ${tiers.map(tier => `
      <div class="tier-section" style="border-color:${tier.color}">
        <h4 style="color:${tier.color}">${tier.label} <small>${tier.desc}</small></h4>
        <div class="uni-list">
          ${result[tier.key].length > 0
            ? result[tier.key].map(u => `
              <div class="uni-item">
                <div class="uni-header">
                  <span class="uni-name">${u.name}</span>
                  <span class="uni-tier-badge tier-${u.tier}">${u.tier.replace('985', '985').replace('211', '211')}</span>
                  <span class="uni-city">📍${u.city}</span>
                </div>
                <div class="uni-meta">
                  ${u.admissionChance} · ${u.diffNote}
                </div>
                <div class="uni-majors">
                  强势专业：${u.strongMajors.slice(0, 4).join('、')}
                </div>
              </div>
            `).join('')
            : '<p class="no-result">该档次暂无匹配院校，建议调整分数或省份</p>'
          }
        </div>
      </div>
    `).join('')}
    <button class="btn-primary mt-16" onclick="goToStep(5)">查看综合建议 →</button>
  `;
}

// ============ Step 5: 综合建议 ============
function renderStep5(container) {
  const advice = generateAdvice();

  container.innerHTML = `
    <div class="step-card">
      <h2>综合志愿建议</h2>

      <div class="advice-hero">
        <div class="advice-type">${state.riasecTopCode} 型 · ${state.profile.summary}</div>
        <div class="advice-tagline">${advice.headline}</div>
      </div>

      <div class="advice-sections">
        ${advice.sections.map(sec => `
          <div class="advice-section">
            <h4>${sec.icon} ${sec.title}</h4>
            <ul>${sec.points.map(p => `<li>${p}</li>`).join('')}</ul>
          </div>
        `).join('')}
      </div>

      <!-- 同类考生去向 -->
      ${renderAlumniSection()}

      <div class="advice-warning">
        <h4>⚠️ 特别提醒</h4>
        <ul>${advice.warnings.map(w => `<li>${w}</li>`).join('')}</ul>
      </div>

      <div class="nav-buttons">
        <button class="btn-secondary" onclick="goToStep(4)">← 修改分数</button>
        <button class="btn-primary" onclick="exportReport()">📄 导出报告</button>
      </div>
    </div>
  `;
}

function renderAlumniSection() {
  const trajectories = getRelevantTrajectories(
    state.profile?.topThree || [state.riasecTopCode?.[0], state.riasecTopCode?.[1]],
    state.examInfo.score,
  );
  if (trajectories.length === 0) return '';

  return `
    <div class="alumni-section">
      <h4>👥 与你性格相似的同学去向</h4>
      <p class="alumni-subtitle">以下案例来自相同 RIASEC 类型的往届考生（数据脱敏）</p>
      <div class="alumni-list">
        ${trajectories.map(t => `
          <div class="alumni-card">
            <div class="alumni-profile">${t.profile}</div>
            <div class="alumni-path">
              <span class="alumni-school">${t.school}</span>
              <span class="alumni-arrow">→</span>
              <span class="alumni-major">${t.major}</span>
              <span class="alumni-arrow">→</span>
              <span class="alumni-outcome">${t.outcome}</span>
              ${t.salary ? `<span class="alumni-salary">¥${t.salary}万/年</span>` : ''}
            </div>
            <div class="alumni-advice">💬 "${t.advice}"</div>
          </div>
        `).join('')}
      </div>
    </div>`;
}

function generateAdvice() {
  const { riasecTopCode, userInfo, selectedMajors, universityResult, examInfo } = state;

  const topMajors = MAJORS.filter(m => selectedMajors.includes(m.id)).slice(0, 3);
  const primaryType = riasecTopCode?.[0];

  const headlines = {
    R: '你是天生的「创造者」，选好技术赛道，手里有活不怕失业',
    I: '你是「探究者」，顶校强专业是你最好的跳板',
    A: '你是「创作者」，在创意和技术的交叉点找到你的位置',
    S: '你是「助人者」，选对平台和城市，服务他人也能高薪',
    E: '你是「领导者」，商科+顶校的组合才能发挥你的潜力',
    C: '你是「执行者」，稳中求进，专业资格证是你的护城河',
  };

  const sections = [
    {
      icon: '🎯',
      title: '专业选择建议',
      points: topMajors.length > 0
        ? topMajors.map(m => `${m.name}：${m.zhangNote}`)
        : ['请返回上一步选择2-3个感兴趣的专业'],
    },
    {
      icon: '🏛️',
      title: '院校策略建议',
      points: universityResult
        ? [
            `冲一冲：优先考虑 ${universityResult.reach.slice(0, 2).map(u => u.name).join('、') || '暂无匹配'}`,
            `稳一稳：主要目标锁定 ${universityResult.match.slice(0, 2).map(u => u.name).join('、') || '暂无匹配'}`,
            `保一保：底线保住 ${universityResult.safety.slice(0, 2).map(u => u.name).join('、') || '暂无匹配'}`,
            '志愿顺序建议：2-3个冲，3-4个稳，2-3个保，比例约3:4:3',
          ]
        : ['请返回上一步填写考试信息'],
    },
    {
      icon: '📈',
      title: `${userInfo.goal === 'postgrad' ? '考研规划' : userInfo.goal === 'civil' ? '考公规划' : '就业规划'}建议`,
      points: getGoalAdvice(userInfo.goal, topMajors, userInfo.city),
    },
  ];

  const warnings = getWarnings(topMajors, examInfo, userInfo);

  return {
    headline: headlines[primaryType] || '选对方向，比努力更重要',
    sections,
    warnings,
  };
}

function getGoalAdvice(goal, majors, city) {
  const cityNote = city ? `在${city}，` : '';
  const majorNames = majors.length > 0
    ? majors.slice(0, 2).map(m => m.name).join('、')
    : '你选择的专业';

  if (goal === 'postgrad') {
    return [
      `${majorNames} 的考研率相对较高，本科阶段优先选双一流院校，考研通道更顺畅`,
      '入学第一天就要规划考研，目标院校推免比例高意味着统考名额少，要提前确认',
      '研究生方向尽量和本科专业对口，跨专业考研难度倍增',
    ];
  }
  if (goal === 'civil') {
    return [
      '公务员考试看学历门槛，非985/211也能考，但竞争激烈',
      `${cityNote}选择本地高校有一定优势（地方公务员招聘倾向本地生源）`,
      `${majorNames} 中，行政管理、法学类更契合公务员岗位要求`,
    ];
  }
  if (goal === 'startup') {
    return [
      `${majorNames} 的技术壁垒是创业的核心护城河，先在大厂积累3-5年再创业成功率更高`,
      `${cityNote}创业生态成熟，天使投资和孵化器资源丰富`,
      '创业失败率超90%，保留技术能力才有反弹资本',
    ];
  }
  return [
    `${majorNames} 的就业市场需求稳定，${cityNote}互联网/制造业岗位充足`,
    '第一份工作选平台比选岗位更重要，大厂背书值几年工资',
    '入校后主动找实习，简历上的实习经历比GPA更值钱',
  ];
}

function getWarnings(majors, examInfo, userInfo) {
  const warnings = [];

  // AI风险警告
  const highRisk = majors.filter(m => m.aiRisk === 'high');
  if (highRisk.length > 0) {
    warnings.push(`⚡ ${highRisk.map(m => m.name).join('、')} 受AI冲击较大，建议同时培养编程/数据分析能力作为第二技能`);
  }

  // 分数线警告
  if (examInfo.score && examInfo.score < 450) {
    warnings.push('分数在450分以下，建议优先选「就业率高」的实用性专业，降低择校风险');
  }

  // 文科/历史首选警告
  if (examInfo.stream === 'liberal') {
    warnings.push('文科（历史首选）注意：工学、理学大部分专业要求物理首选，填报前务必确认专业的选科要求');
  }

  // 城市与专业适配警告
  if (userInfo.city && userInfo.city !== '其他城市') {
    const citySpecificMajors = majors.filter(m => m.hotCities?.includes(userInfo.city));
    if (citySpecificMajors.length < 2) {
      warnings.push(`你选择的部分专业在${userInfo.city}岗位相对有限，建议关注该城市主导产业对应的专业方向`);
    }
  }

  // 考研意向与本科院校层次提醒
  if (userInfo.goal === 'postgrad' && examInfo.score && examInfo.score < 500) {
    warnings.push('有考研计划但分数偏低时，本科院校层次更重要——双一流学校的推免名额和保研机会差距很大');
  }

  warnings.push('以上推荐基于模型估算，实际录取分数每年波动，请务必参考目标院校近3年在本省的录取数据');
  warnings.push('本工具不构成最终志愿填报建议，重大决策请咨询专业志愿规划师');

  return warnings;
}

window.exportReport = function() {
  // 生成可打印的HTML报告
  const reportHtml = generateReportHtml();
  const blob = new Blob([reportHtml], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `高考志愿规划报告_${new Date().toLocaleDateString('zh-CN').replace(/\//g, '-')}.html`;
  a.click();
  URL.revokeObjectURL(url);
};

function generateReportHtml() {
  const topMajors = MAJORS.filter(m => state.selectedMajors.includes(m.id));
  const advice = generateAdvice();

  return `<!DOCTYPE html>
<html lang="zh-CN">
<head><meta charset="UTF-8"><title>高考志愿规划报告</title>
<style>
  body { font-family: "PingFang SC", sans-serif; max-width: 800px; margin: 0 auto; padding: 20px; color: #333; }
  h1 { color: #2c3e50; border-bottom: 3px solid #3498db; padding-bottom: 10px; }
  h2 { color: #3498db; margin-top: 30px; }
  .section { background: #f8f9fa; padding: 16px; border-radius: 8px; margin: 16px 0; }
  .tag { background: #3498db; color: white; padding: 2px 8px; border-radius: 4px; margin: 2px; font-size: 12px; }
  ul { line-height: 2; }
  .warning { background: #fff3cd; border-left: 4px solid #ffc107; padding: 12px; margin: 16px 0; }
</style>
</head>
<body>
  <h1>高考志愿规划报告</h1>
  <p>生成时间：${new Date().toLocaleString('zh-CN')}</p>

  <h2>性格类型：${state.riasecTopCode} 型</h2>
  <div class="section"><p>${state.profile?.summary}</p></div>

  <h2>推荐专业</h2>
  <div class="section">
    <ul>${topMajors.map(m => `<li><strong>${m.name}</strong>：${m.zhangNote}</li>`).join('')}</ul>
  </div>

  ${advice.sections.map(sec => `
    <h2>${sec.icon} ${sec.title}</h2>
    <div class="section"><ul>${sec.points.map(p => `<li>${p}</li>`).join('')}</ul></div>
  `).join('')}

  <h2>⚠️ 特别提醒</h2>
  <div class="warning"><ul>${advice.warnings.map(w => `<li>${w}</li>`).join('')}</ul></div>
</body></html>`;
}

// ============ 工具函数 ============
window.goToStep = function(step) {
  state.step = step;
  renderProgress();
  renderCurrentStep();
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

function showToast(msg) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = msg;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 2500);
}

// 启动
document.addEventListener('DOMContentLoaded', init);
