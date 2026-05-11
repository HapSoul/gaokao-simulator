import { create } from 'zustand';
import { College, colleges } from '../data/colleges';
import { Scene, SceneChoice, triggerRandomEvent, calculateChange } from '../data/scenes';

export type Subject = 'science' | 'liberal';
export type GamePhase = 'start' | 'highschool' | 'exam' | 'score' | '志愿' | 'result';

export interface ChoiceRecord {
  sceneId: string;
  sceneTitle: string;
  choiceText: string;
  baseChange: number;
  bonusChange: number;
  randomEventText: string | null;
  totalChange: number;
}

export interface SubjectScores {
  chinese: number;
  math: number;
  english: number;
  comprehensive: number;
}

export interface College志愿Choice {
  college: College;
  major: string;
}

export interface GameState {
  playerName: string;
  subject: Subject;
  ability: number;
  choices: ChoiceRecord[];
  currentSceneIndex: number;
  scores: SubjectScores;
  totalScore: number;
  provinceRank: number;
  examPhase: 'chinese' | 'math' | 'english' | 'comprehensive' | null;
  examScore: number;
  志愿: College志愿Choice[];
  current志愿Index: number;
  college: College | null;
  major: string;
  phase: GamePhase;
  startGame: (name: string, subject: Subject) => void;
  makeChoice: (scene: Scene, choice: SceneChoice, randomEventText: string | null, totalChange: number) => void;
  nextScene: () => void;
  setExamPhase: (phase: 'chinese' | 'math' | 'english' | 'comprehensive') => void;
  addExamScore: (score: number) => void;
  finishExam: () => void;
  calculateResults: () => void;
  set志愿: (college: College, major: string) => void;
  next志愿: () => void;
  calculateAdmission: () => void;
  resetGame: () => void;
}

const initialScores: SubjectScores = {
  chinese: 0,
  math: 0,
  english: 0,
  comprehensive: 0
};

export const useGameStore = create<GameState>((set, get) => ({
  playerName: '',
  subject: 'science',
  ability: 70,
  choices: [],
  currentSceneIndex: 0,
  scores: { ...initialScores },
  totalScore: 0,
  provinceRank: 0,
  examPhase: null,
  examScore: 0,
  志愿: [],
  current志愿Index: 0,
  college: null,
  major: '',
  phase: 'start',

  startGame: (name, subject) => set({
    playerName: name,
    subject,
    phase: 'highschool',
    currentSceneIndex: 0,
    choices: [],
    ability: 70,
    scores: { ...initialScores },
    examPhase: null,
    examScore: 0,
    志愿: [],
    current志愿Index: 0,
    college: null,
    major: ''
  }),

  makeChoice: (scene, choice, randomEventText, totalChange) => {
    set(state => ({
      ability: Math.max(0, Math.min(100, state.ability + totalChange)),
      choices: [...state.choices, {
        sceneId: scene.id,
        sceneTitle: scene.title,
        choiceText: choice.text,
        baseChange: calculateChange(choice.minChange, choice.maxChange),
        bonusChange: randomEventText ? calculateChange(
          choice.randomEvents.find(e => e.text === randomEventText)?.minBonus || 0,
          choice.randomEvents.find(e => e.text === randomEventText)?.maxBonus || 0
        ) : 0,
        randomEventText,
        totalChange
      }]
    }));
  },

  nextScene: () => set(state => ({
    currentSceneIndex: state.currentSceneIndex + 1
  })),

  setExamPhase: (phase) => set({
    examPhase: phase,
    examScore: 0,
    phase: 'exam'
  }),

  addExamScore: (score) => set(state => {
    if (!state.examPhase) return state;
    return {
      examScore: state.examScore + score,
      scores: {
        ...state.scores,
        [state.examPhase]: state.examScore + score
      }
    };
  }),

  finishExam: () => {
    const state = get();
    let total = state.scores.chinese + state.scores.math + 
                state.scores.english + state.scores.comprehensive;
    
    const luckFactor = 0.9 + Math.random() * 0.2;
    total = Math.round(total * luckFactor);
    
    const normalizedScore = total / 750;
    const rank = Math.max(1, Math.floor((1 - normalizedScore) * 500000 + Math.random() * 10000));
    
    set({
      totalScore: total,
      provinceRank: rank,
      phase: 'score'
    });
  },

  calculateResults: () => {
    set({ phase: '志愿' });
  },

  set志愿: (college, major) => set(state => ({
    志愿: [...state.志愿.slice(0, state.current志愿Index), { college, major }]
  })),

  next志愿: () => set(state => ({
    current志愿Index: state.current志愿Index + 1
  })),

  calculateAdmission: () => {
    const state = get();
    let admittedCollege: College | null = null;
    let admittedMajor = '';
    
    for (const choice of state.志愿) {
      if (state.totalScore >= choice.college.minScore) {
        admittedCollege = choice.college;
        admittedMajor = choice.major;
        break;
      }
    }
    
    if (!admittedCollege) {
      const fallbackColleges = colleges.filter(c => 
        state.totalScore >= c.minScore
      ).sort((a, b) => b.minScore - a.minScore);
      
      if (fallbackColleges.length > 0) {
        admittedCollege = fallbackColleges[0];
        admittedMajor = admittedCollege.majors[0];
      } else {
        admittedCollege = colleges[colleges.length - 1];
        admittedMajor = admittedCollege.majors[Math.floor(Math.random() * admittedCollege.majors.length)];
      }
    }
    
    set({
      college: admittedCollege,
      major: admittedMajor,
      phase: 'result'
    });
  },

  resetGame: () => set({
    playerName: '',
    subject: 'science',
    ability: 70,
    choices: [],
    currentSceneIndex: 0,
    scores: { ...initialScores },
    totalScore: 0,
    provinceRank: 0,
    examPhase: null,
    examScore: 0,
    志愿: [],
    current志愿Index: 0,
    college: null,
    major: '',
    phase: 'start'
  })
}));
