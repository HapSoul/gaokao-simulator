import React, { useState, useEffect } from 'react';
import { useGameStore } from '../store/gameStore';
import { getQuestionsBySubject, ExamQuestion } from '../data/questions';

const subjectNames: Record<string, string> = {
  chinese: '语文',
  math: '数学',
  english: '英语',
  comprehensive: '综合'
};

const subjectEmojis: Record<string, string> = {
  chinese: '📝',
  math: '🔢',
  english: '📖',
  comprehensive: '🧪'
};

export const ExamRoom: React.FC = () => {
  const { examPhase, setExamPhase, scores, addExamScore, finishExam, ability } = useGameStore();
  const [questions, setQuestions] = useState<ExamQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState(30);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [knowsAnswer, setKnowsAnswer] = useState(true);

  const phases: Array<'chinese' | 'math' | 'english' | 'comprehensive'> = ['chinese', 'math', 'english', 'comprehensive'];
  const currentPhaseIndex = examPhase ? phases.indexOf(examPhase) : 0;

  const getKnowledgeRate = (abilityValue: number): number => {
    if (abilityValue >= 90) return 0.9;
    if (abilityValue >= 80) return 0.8;
    if (abilityValue >= 70) return 0.7;
    if (abilityValue >= 60) return 0.6;
    if (abilityValue >= 50) return 0.5;
    if (abilityValue >= 40) return 0.4;
    if (abilityValue >= 30) return 0.3;
    return 0.2;
  };

  useEffect(() => {
    if (examPhase) {
      const subjectQuestions = getQuestionsBySubject(examPhase);
      const shuffled = [...subjectQuestions].sort(() => Math.random() - 0.5).slice(0, 5);
      setQuestions(shuffled);
      setCurrentQuestionIndex(0);
      setSelectedAnswer(null);
      setTimeLeft(30);
      setKnowsAnswer(Math.random() < getKnowledgeRate(ability));
    }
  }, [examPhase]);

  useEffect(() => {
    if (timeLeft > 0 && currentQuestionIndex < questions.length) {
      const timer = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
      return () => clearInterval(timer);
    } else if (timeLeft === 0 && currentQuestionIndex < questions.length) {
      handleTimeUp();
    }
  }, [timeLeft, currentQuestionIndex, questions.length]);

  const handleTimeUp = () => {
    setIsCorrect(false);
    setShowResult(true);
    setTimeout(() => {
      setShowResult(false);
      moveToNextQuestion();
    }, 1500);
  };

  const handleSelectAnswer = (index: number) => {
    if (selectedAnswer !== null || showResult) return;
    setSelectedAnswer(index);
    const question = questions[currentQuestionIndex];
    const selectedIsCorrect = index === question.correctAnswer;
    
    let resultCorrect: boolean;
    if (knowsAnswer) {
      resultCorrect = selectedIsCorrect;
    } else {
      resultCorrect = Math.random() < 0.25;
    }
    setIsCorrect(resultCorrect);
    
    let score = 0;
    if (resultCorrect) {
      switch (question.difficulty) {
        case 'easy': score = 5; break;
        case 'medium': score = 10; break;
        case 'hard': score = 15; break;
      }
    }
    addExamScore(score);
    
    setShowResult(true);
    setTimeout(() => {
      setShowResult(false);
      moveToNextQuestion();
    }, 1500);
  };

  const moveToNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setTimeLeft(30);
      setKnowsAnswer(Math.random() < getKnowledgeRate(ability));
    } else {
      const nextPhase = phases[currentPhaseIndex + 1];
      if (nextPhase) {
        setExamPhase(nextPhase);
      } else {
        finishExam();
      }
    }
  };

  if (!examPhase) return null;

  const currentQuestion = questions[currentQuestionIndex];
  const totalQuestions = questions.length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-indigo-800 to-indigo-900 p-6 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{subjectEmojis[examPhase]}</span>
                <div>
                  <h2 className="text-2xl font-bold">{subjectNames[examPhase]} 考试</h2>
                  <p className="text-indigo-200 text-sm">高考真题模拟</p>
                </div>
              </div>
              <div className="text-right">
                <div className={`text-3xl font-mono font-bold ${timeLeft <= 10 ? 'text-red-400 animate-pulse' : ''}`}>
                  {timeLeft}s
                </div>
                <div className="text-indigo-200 text-sm">
                  第 {currentQuestionIndex + 1} / {totalQuestions} 题
                </div>
              </div>
            </div>
            <div className="mt-4 bg-indigo-700 rounded-full h-2">
              <div 
                className="bg-amber-400 h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentQuestionIndex + 1) / totalQuestions) * 100}%` }}
              />
            </div>
          </div>

          <div className="p-8">
            {currentQuestion && (
              <div className="animate-fade-in">
                <div className="mb-6">
                  <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                    currentQuestion.difficulty === 'easy' ? 'bg-emerald-100 text-emerald-700' :
                    currentQuestion.difficulty === 'medium' ? 'bg-amber-100 text-amber-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {currentQuestion.difficulty === 'easy' ? '简单' : 
                     currentQuestion.difficulty === 'medium' ? '中等' : '困难'}
                  </span>
                </div>

                {!knowsAnswer && !showResult && (
                  <div className="mb-6 p-4 bg-red-50 border-2 border-red-200 rounded-xl">
                    <div className="flex items-center gap-2 text-red-600">
                      <span className="text-xl">😰</span>
                      <span className="font-bold">高中没学好，这道题不会，只能蒙</span>
                    </div>
                    <p className="text-red-500 text-sm mt-2">
                      你的能力值只有 {ability}，这道题看不懂，只能靠运气了
                    </p>
                  </div>
                )}

                <p className="text-xl text-slate-800 font-medium leading-relaxed mb-8">
                  {currentQuestion.question}
                </p>

                <div className="space-y-4">
                  {currentQuestion.options.map((option, index) => {
                    let optionClass = 'bg-slate-50 hover:bg-indigo-50 border-slate-300';
                    const isHidden = !knowsAnswer && !showResult;
                    
                    if (showResult) {
                      if (index === currentQuestion.correctAnswer) {
                        optionClass = 'bg-emerald-100 border-emerald-500 text-emerald-800';
                      } else if (index === selectedAnswer) {
                        optionClass = 'bg-red-100 border-red-500 text-red-800';
                      }
                    } else if (selectedAnswer === index) {
                      optionClass = 'bg-indigo-100 border-indigo-500 ring-2 ring-indigo-300';
                    }

                    return (
                      <button
                        key={index}
                        onClick={() => handleSelectAnswer(index)}
                        disabled={selectedAnswer !== null || showResult}
                        className={`w-full p-4 rounded-xl text-left border-2 transition-all duration-200 ${optionClass}`}
                      >
                        <div className="flex items-center gap-4">
                          <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                            showResult && index === currentQuestion.correctAnswer
                              ? 'bg-emerald-500 text-white'
                              : showResult && index === selectedAnswer
                              ? 'bg-red-500 text-white'
                              : selectedAnswer === index
                              ? 'bg-indigo-500 text-white'
                              : 'bg-slate-200 text-slate-600'
                          }`}>
                            {String.fromCharCode(65 + index)}
                          </span>
                          <span className={isHidden ? 'text-slate-400 italic' : 'text-slate-700'}>
                            {isHidden ? '（选项内容隐藏）' : option}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {showResult && (
                  <div className={`mt-6 p-4 rounded-xl animate-slide-up ${
                    isCorrect ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'
                  }`}>
                    <p className="font-bold text-lg">
                      {isCorrect ? '✓ 回答正确！' : '✗ 回答错误'}
                      {!knowsAnswer && (
                        <span className="text-sm font-normal ml-2">
                          （瞎蒙{Math.round((!isCorrect ? 0.25 : 0.75) * 100)}%概率）
                        </span>
                      )}
                    </p>
                    {!isCorrect && (
                      <p className="mt-2">
                        正确答案：{String.fromCharCode(65 + currentQuestion.correctAnswer)}. {currentQuestion.options[currentQuestion.correctAnswer]}
                      </p>
                    )}
                    {!knowsAnswer && (
                      <p className="mt-2 text-sm">
                        💡 如果高中好好学习，这道题可能就不会瞎蒙了
                      </p>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="bg-slate-50 px-8 py-4 flex justify-between text-sm text-slate-500">
            <div>本科线参考：560分</div>
            <div>当前得分：{Object.values(scores).reduce((a, b) => a + b, 0)}</div>
          </div>
        </div>
      </div>
    </div>
  );
};
