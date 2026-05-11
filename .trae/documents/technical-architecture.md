# 高考模拟器 - 技术架构文档

## 1. 架构设计

```
┌─────────────────────────────────────────────────┐
│                   前端层 (UI)                    │
│  ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌───────┐ │
│  │开始界面  │ │场景页面  │ │答题页面  │ │结果页 │ │
│  └────┬────┘ └────┬────┘ └────┬────┘ └───┬───┘ │
└───────┼──────────┼──────────┼──────────┼──────┘
        │          │          │          │
┌───────▼──────────▼──────────▼──────────▼───────┐
│                 状态管理层                       │
│  ┌─────────────────────────────────────────┐    │
│  │           React Context (GameState)      │    │
│  │  - 玩家信息 / 能力值 / 选择历史           │    │
│  │  - 当前场景 / 分数 / 志愿选择             │    │
│  └─────────────────────────────────────────┘    │
└──────────────────────┬──────────────────────────┘
                       │
┌──────────────────────▼──────────────────────────┐
│                 游戏数据层                        │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐        │
│  │题目数据   │ │场景数据   │ │院校数据   │        │
│  │(静态JSON)│ │(静态JSON)│ │(静态JSON)│        │
│  └──────────┘ └──────────┘ └──────────┘        │
└─────────────────────────────────────────────────┘
```

## 2. 技术选型

- **前端框架**：React 18 + Vite
- **样式方案**：Tailwind CSS 3
- **状态管理**：React Context API
- **动画库**：CSS动画 + 少量React状态动画
- **构建工具**：Vite
- **后端服务**：无（纯前端单页应用）

## 3. 路由定义

由于是单页应用，使用前端路由模拟页面切换：

| 路由/场景 | 用途 | 组件 |
|-----------|------|------|
| start | 开始界面 | `<StartScreen />` |
| highschool | 高中三年 | `<HighschoolScene />` |
| exam | 高考答题 | `<ExamRoom />` |
| score | 成绩揭晓 | `<ScoreReveal />` |
|志愿 | 志愿填报 | `<CollegeChoice />` |
| result | 录取结果 | `<ResultScreen />` |

## 4. 数据模型

### 4.1 游戏状态数据

```typescript
interface GameState {
  playerName: string;
  subject: 'science' | 'liberal';  // 理科/文科
  ability: number;                  // 学习能力值 0-100
  choices: Choice[];                // 已做选择记录
  scores: SubjectScores;            // 各科分数
  totalScore: number;               // 总分
  provinceRank: number;             // 省内排名
 志愿:志愿Choice[];                 // 填报的志愿
  college: College | null;          // 最终录取院校
}

interface Choice {
  scene: string;
  description: string;
  abilityChange: number;
}

interface SubjectScores {
  chinese: number;
  math: number;
  english: number;
  comprehensive: number;
}
```

### 4.2 题目数据结构

```typescript
interface ExamQuestion {
  id: string;
  subject: 'chinese' | 'math' | 'english' | 'comprehensive';
  difficulty: 'easy' | 'medium' | 'hard';
  question: string;
  options: string[];
  correctAnswer: number;  // 0-3
  explanation?: string;
}
```

### 4.3 院校数据

```typescript
interface College {
  name: string;
  level: 'C9' | '985' | '211' | '一本' | '二本' | '专科';
  minScore: number;       // 历年最低分
  major: string[];        // 可选专业
}
```

### 4.4 场景数据

```typescript
interface Scene {
  id: string;
  year: number;            // 高几
  title: string;
  description: string;
  choices: SceneChoice[];
}

interface SceneChoice {
  text: string;
  abilityChange: number;
  description: string;    // 选择后的剧情描述
}
```

## 5. 核心算法

### 5.1 分数计算

```
最终分数 = 基础能力分 + 题目得分 × 运气系数

运气系数 = 0.9 + Math.random() × 0.2  // 0.9-1.1之间
```

### 5.2 排名计算

```javascript
// 根据分数估算省内排名（简化模型）
const rank = Math.floor((1 - normalizedScore) * 100000);
// 分数越高，排名越前
```

### 5.3 录取判定

```javascript
// 按志愿顺序录取
for (const choice of 填报的志愿) {
  if (总分 >= choice.college.minScore) {
    return choice.college;
  }
}
// 未能被志愿录取，滑到下一批次
```

## 6. 组件结构

```
src/
├── App.tsx                    # 主应用入口
├── context/
│   └── GameContext.tsx        # 游戏状态管理
├── components/
│   ├── StartScreen.tsx        # 开始界面
│   ├── HighschoolScene.tsx    # 高中场景
│   ├── ExamRoom.tsx           # 答题界面
│   ├── ScoreReveal.tsx        # 成绩揭晓
│   ├── CollegeChoice.tsx      # 志愿填报
│   └── ResultScreen.tsx       # 结果展示
├── data/
│   ├── questions.ts           # 题目数据
│   ├── scenes.ts              # 场景数据
│   └── colleges.ts            # 院校数据
└── utils/
    └── gameLogic.ts           # 游戏逻辑函数
```

## 7. 性能优化

- 题目数据使用懒加载，仅在进入考场时加载
- 使用 React.memo 缓存场景组件
- CSS动画优先于JavaScript动画
- 图片使用 SVG 或 CSS 绘制，避免外部依赖
