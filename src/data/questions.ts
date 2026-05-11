export interface ExamQuestion {
  id: string;
  subject: 'chinese' | 'math' | 'english' | 'comprehensive';
  difficulty: 'easy' | 'medium' | 'hard';
  question: string;
  options: string[];
  correctAnswer: number;
}

export const examQuestions: ExamQuestion[] = [
  {
    id: 'c1',
    subject: 'chinese',
    difficulty: 'easy',
    question: '下列词语中，没有错别字的一项是：',
    options: ['A. 变本加厉', 'B. 别出新裁', 'C. 出奇致胜', 'D. 迫不急待'],
    correctAnswer: 0
  },
  {
    id: 'c2',
    subject: 'chinese',
    difficulty: 'easy',
    question: '"落霞与孤鹜齐飞"的下一句是：',
    options: ['A. 秋水共长天一色', 'B. 明月松间照', 'C. 清泉石上流', 'D. 天气晚来秋'],
    correctAnswer: 0
  },
  {
    id: 'c3',
    subject: 'chinese',
    difficulty: 'medium',
    question: '《红楼梦》的作者是：',
    options: ['A. 施耐庵', 'B. 罗贯中', 'C. 曹雪芹', 'D. 吴承恩'],
    correctAnswer: 2
  },
  {
    id: 'c4',
    subject: 'chinese',
    difficulty: 'medium',
    question: '下列句子中，修辞手法与其他三项不同的是：',
    options: ['A. 他的手像鹰的爪子一样有力', 'B. 那声音如同山崩地裂', 'C. 她笑得像花一样灿烂', 'D. 战士们像猛虎一样冲锋'],
    correctAnswer: 1
  },
  {
    id: 'c5',
    subject: 'chinese',
    difficulty: 'hard',
    question: '"苟利国家生死以，岂因祸福避趋之"是谁的诗句？',
    options: ['A. 林则徐', 'B. 龚自珍', 'C. 魏源', 'D. 谭嗣同'],
    correctAnswer: 0
  },
  {
    id: 'm1',
    subject: 'math',
    difficulty: 'easy',
    question: '若x² - 5x + 6 = 0，则x的值为：',
    options: ['A. 1, 6', 'B. 2, 3', 'C. -2, -3', 'D. 1, -6'],
    correctAnswer: 1
  },
  {
    id: 'm2',
    subject: 'math',
    difficulty: 'easy',
    question: '已知函数f(x) = 2x + 1，则f(3)的值为：',
    options: ['A. 5', 'B. 6', 'C. 7', 'D. 8'],
    correctAnswer: 2
  },
  {
    id: 'm3',
    subject: 'math',
    difficulty: 'medium',
    question: '在△ABC中，若∠A = 60°，∠B = 50°，则∠C = ？',
    options: ['A. 60°', 'B. 70°', 'C. 80°', 'D. 90°'],
    correctAnswer: 1
  },
  {
    id: 'm4',
    subject: 'math',
    difficulty: 'medium',
    question: '等差数列2, 5, 8, 11...的第20项是：',
    options: ['A. 59', 'B. 61', 'C. 63', 'D. 65'],
    correctAnswer: 1
  },
  {
    id: 'm5',
    subject: 'math',
    difficulty: 'hard',
    question: '若log₂(x-1) = 3，则x的值为：',
    options: ['A. 7', 'B. 8', 'C. 9', 'D. 10'],
    correctAnswer: 2
  },
  {
    id: 'e1',
    subject: 'english',
    difficulty: 'easy',
    question: 'The word "beautiful" is a(n) ______.',
    options: ['A. noun', 'B. verb', 'C. adjective', 'D. adverb'],
    correctAnswer: 2
  },
  {
    id: 'e2',
    subject: 'english',
    difficulty: 'easy',
    question: '"How are you?" is a question about ______.',
    options: ['A. time', 'B. health', 'C. weather', 'D. food'],
    correctAnswer: 1
  },
  {
    id: 'e3',
    subject: 'english',
    difficulty: 'medium',
    question: 'The past tense of "go" is ______.',
    options: ['A. goed', 'B. going', 'C. went', 'D. goeded'],
    correctAnswer: 2
  },
  {
    id: 'e4',
    subject: 'english',
    difficulty: 'medium',
    question: 'She ______ TV when the phone rang.',
    options: ['A. watched', 'B. was watching', 'C. is watching', 'D. watches'],
    correctAnswer: 1
  },
  {
    id: 'e5',
    subject: 'english',
    difficulty: 'hard',
    question: 'The sentence "Neither the teacher nor the students ______ happy." should use ______.',
    options: ['A. is', 'B. are', 'C. was', 'D. were'],
    correctAnswer: 1
  },
  {
    id: 's1',
    subject: 'comprehensive',
    difficulty: 'easy',
    question: '中国最大的淡水湖是：',
    options: ['A. 洞庭湖', 'B. 鄱阳湖', 'C. 太湖', 'D. 西湖'],
    correctAnswer: 1
  },
  {
    id: 's2',
    subject: 'comprehensive',
    difficulty: 'easy',
    question: '地球自转一周的时间约为：',
    options: ['A. 24小时', 'B. 365天', 'C. 12小时', 'D. 30天'],
    correctAnswer: 0
  },
  {
    id: 's3',
    subject: 'comprehensive',
    difficulty: 'medium',
    question: '第一次鸦片战争发生在哪一年？',
    options: ['A. 1839年', 'B. 1840年', 'C. 1842年', 'D. 1856年'],
    correctAnswer: 1
  },
  {
    id: 's4',
    subject: 'comprehensive',
    difficulty: 'medium',
    question: 'DNA的中文名称是：',
    options: ['A. 核糖核酸', 'B. 脱氧核糖核酸', 'C. 蛋白质', 'D. 氨基酸'],
    correctAnswer: 1
  },
  {
    id: 's5',
    subject: 'comprehensive',
    difficulty: 'hard',
    question: '量子力学中，不确定性原理是由哪位科学家提出的？',
    options: ['A. 爱因斯坦', 'B. 玻尔', 'C. 海森堡', 'D. 薛定谔'],
    correctAnswer: 2
  }
];

export const getQuestionsBySubject = (subject: string): ExamQuestion[] => {
  return examQuestions.filter(q => q.subject === subject);
};
