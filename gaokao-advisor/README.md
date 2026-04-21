# 高考志愿智能规划

基于 Holland 职业性格理论的高考志愿填报辅助工具，帮助考生找到适合自己的专业方向和院校。

## 功能介绍

五步向导式流程：

1. **性格测试** — Holland RIASEC 量表，分析考生性格类型
2. **了解信息** — 收集目标城市、就业方向、职业目标
3. **学科 & 专业** — 结合性格、选科、城市偏好，推荐学科门类和具体专业
4. **选校策略** — 根据分数和省份，生成冲、稳、保三档院校方案
5. **综合建议** — 汇总个性化填报建议及校友发展轨迹参考

## 技术栈

- 纯原生 HTML + CSS + JavaScript（ES Modules）
- 无需构建工具，无后端依赖
- 支持导入省控线 CSV 数据，本地 localStorage 缓存

## 本地运行

```bash
cd gaokao-advisor
python3 -m http.server 8080
```

浏览器访问 `http://localhost:8080`

> 必须通过 HTTP 服务器访问，不能直接双击打开 index.html（ES Module 限制）

## 项目结构

```
gaokao-advisor/
├── index.html
├── app.js                  # 主应用状态机
├── styles.css
├── data/
│   ├── questions.js        # Holland 测试题目
│   ├── disciplines.js      # 学科门类数据
│   ├── majors.js           # 专业数据
│   ├── universities.js     # 院校数据
│   ├── universities_full.js
│   ├── subject_requirements.js  # 新高考选科要求
│   └── alumni_trajectories.js   # 校友发展轨迹
├── modules/
│   ├── personality.js      # RIASEC 评分计算
│   ├── recommender.js      # 专业推荐引擎
│   ├── matcher.js          # 院校匹配（冲稳保）
│   └── subjectFilter.js    # 新高考选科过滤
└── services/
    └── dataService.js      # CSV 导入 & 本地存储
```

## 部署

静态文件，可直接托管到任意平台：

- Vercel：设置 Root Directory 为 `gaokao-advisor`
- 阿里云 / 腾讯云 OSS：上传 `gaokao-advisor/` 目录，开启静态网站托管
