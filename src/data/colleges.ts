export type CollegeLevel = 'C9' | '985' | '211' | '一本' | '二本' | '专科' | '打螺丝';

export interface College {
  id: string;
  name: string;
  level: CollegeLevel;
  minScore: number;
  maxScore: number;
  majors: string[];
}

export const colleges: College[] = [
  {
    id: 'c9-1',
    name: '顶尖学府',
    level: 'C9',
    minScore: 680,
    maxScore: 750,
    majors: ['计算机科学与技术', '人工智能', '临床医学', '金融学', '法学']
  },
  {
    id: 'c9-2',
    name: '顶级名校',
    level: 'C9',
    minScore: 670,
    maxScore: 720,
    majors: ['电子工程', '自动化', '建筑学', '经济学', '数学']
  },
  {
    id: '985-1',
    name: '工科强校',
    level: '985',
    minScore: 660,
    maxScore: 680,
    majors: ['机械工程', '材料科学', '航空航天', '软件工程', '电气工程']
  },
  {
    id: '985-2',
    name: '综合名校',
    level: '985',
    minScore: 650,
    maxScore: 670,
    majors: ['生物医学工程', '化学工程', '物理学', '新闻传播学', '管理学']
  },
  {
    id: '211-1',
    name: '重点211',
    level: '211',
    minScore: 630,
    maxScore: 650,
    majors: ['通信工程', '网络工程', '信息安全', '统计学', '市场营销']
  },
  {
    id: '211-2',
    name: '211院校',
    level: '211',
    minScore: 620,
    maxScore: 635,
    majors: ['会计学', '人力资源管理', '物流管理', '英语', '化学']
  },
  {
    id: 'yiben-1',
    name: '一本院校',
    level: '一本',
    minScore: 580,
    maxScore: 620,
    majors: ['计算机应用', '机械设计', '土木工程', '护理学', '学前教育']
  },
  {
    id: 'yiben-2',
    name: '普通一本',
    level: '一本',
    minScore: 560,
    maxScore: 585,
    majors: ['电子商务', '旅游管理', '食品科学', '环境工程', '社会工作']
  },
  {
    id: 'erben-1',
    name: '本科院校',
    level: '二本',
    minScore: 520,
    maxScore: 560,
    majors: ['机电一体化', '会计电算化', '工程造价', '康复治疗', '酒店管理']
  },
  {
    id: 'erben-2',
    name: '普通本科',
    level: '二本',
    minScore: 490,
    maxScore: 525,
    majors: ['汽车检测', '市场营销', '文秘', '物流信息技术', '应用化工']
  },
  {
    id: 'zhuanke-1',
    name: '专科院校',
    level: '专科',
    minScore: 380,
    maxScore: 490,
    majors: ['计算机应用技术', '数控技术', '会计', '护理', '烹饪工艺']
  },
  {
    id: 'zhuanke-2',
    name: '高职院校',
    level: '专科',
    minScore: 200,
    maxScore: 385,
    majors: ['机电一体化', '电子商务', '物流管理', '学前教育', '汽车维修']
  },
  {
    id: 'factory-1',
    name: '富士康科技园',
    level: '打螺丝',
    minScore: 0,
    maxScore: 200,
    majors: ['流水线操作员', '质检员', '物料搬运工', '宿舍管理员', '食堂打饭员']
  }
];

export const getCollegesByLevel = (level: CollegeLevel): College[] => {
  return colleges.filter(c => c.level === level);
};

export const getCollegesByScore = (score: number): College[] => {
  return colleges.filter(c => score >= c.minScore && score <= c.maxScore);
};

export const getLevelColor = (level: CollegeLevel): string => {
  const colors: Record<CollegeLevel, string> = {
    'C9': 'from-purple-600 to-purple-900',
    '985': 'from-blue-600 to-blue-900',
    '211': 'from-emerald-600 to-emerald-800',
    '一本': 'from-amber-500 to-amber-700',
    '二本': 'from-orange-500 to-orange-700',
    '专科': 'from-gray-500 to-gray-700',
    '打螺丝': 'from-red-600 to-red-800'
  };
  return colors[level];
};

export const getLevelTitle = (level: CollegeLevel): string => {
  const titles: Record<CollegeLevel, string> = {
    'C9': '顶尖名校录取',
    '985': '重点大学录取',
    '211': '优秀院校录取',
    '一本': '一本院校录取',
    '二本': '本科院校录取',
    '专科': '专科院校录取',
    '打螺丝': '恭喜获得offer'
  };
  return titles[level];
};
