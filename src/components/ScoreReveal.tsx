import React, { useState, useEffect } from 'react';
import { useGameStore } from '../store/gameStore';

export const ScoreReveal: React.FC = () => {
  const { scores, totalScore, provinceRank, calculateResults } = useGameStore();
  const [phase, setPhase] = useState<'intro' | 'chinese' | 'math' | 'english' | 'comprehensive' | 'total' | 'rank' | 'done'>('intro');
  const [displayScore, setDisplayScore] = useState(0);

  useEffect(() => {
    const timers: NodeJS.Timeout[] = [];

    timers.push(setTimeout(() => setPhase('chinese'), 500));

    const scoreOrder = [
      { key: 'chinese' as const, label: '语文', delay: 800 },
      { key: 'math' as const, label: '数学', delay: 2300 },
      { key: 'english' as const, label: '英语', delay: 3800 },
      { key: 'comprehensive' as const, label: '综合', delay: 5300 },
      { key: 'total' as const, label: '总分', delay: 6800 },
      { key: 'rank' as const, label: '排名', delay: 8800 },
    ];

    scoreOrder.forEach(item => {
      timers.push(setTimeout(() => {
        setPhase(item.key === 'total' ? 'total' : item.key === 'rank' ? 'rank' : item.key);
      }, item.delay));
    });

    timers.push(setTimeout(() => setPhase('done'), 11000));

    return () => timers.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    let targetScore = 0;
    switch (phase) {
      case 'chinese': targetScore = scores.chinese; break;
      case 'math': targetScore = scores.math; break;
      case 'english': targetScore = scores.english; break;
      case 'comprehensive': targetScore = scores.comprehensive; break;
      case 'total': targetScore = totalScore; break;
    }

    if (targetScore > 0) {
      let current = 0;
      const step = Math.ceil(targetScore / 20);
      const timer = setInterval(() => {
        current += step;
        if (current >= targetScore) {
          current = targetScore;
          clearInterval(timer);
        }
        setDisplayScore(current);
      }, 30);
      return () => clearInterval(timer);
    }
  }, [phase, scores, totalScore]);

  const formatRank = (rank: number) => {
    if (rank <= 100) return `${rank}名`;
    if (rank <= 1000) return `${rank}名`;
    if (rank <= 10000) return `${(rank / 1000).toFixed(1)}千名`;
    return `${(rank / 10000).toFixed(1)}万名`;
  };

  const getLineStatus = (score: number, line: number) => {
    if (score >= line) return 'above';
    if (score >= line - 50) return 'near';
    return 'below';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 flex items-center justify-center p-4">
      <div className="text-center">
        {phase === 'intro' && (
          <div className="animate-fade-in">
            <div className="text-8xl mb-8">📊</div>
            <h2 className="text-4xl font-bold text-white mb-4">高考成绩揭晓</h2>
            <p className="text-indigo-300 text-xl animate-pulse">即将公布你的成绩...</p>
          </div>
        )}

        {phase !== 'intro' && phase !== 'done' && (
          <div className="space-y-8">
            {['chinese', 'math', 'english', 'comprehensive'].map((subject) => {
              const isActive = phase === subject;
              const score = scores[subject as keyof typeof scores];
              return (
                <div
                  key={subject}
                  className={`transition-all duration-500 ${
                    isActive ? 'scale-110 opacity-100' : phase === 'total' || phase === 'rank' ? 'opacity-30 scale-90' : 'opacity-60'
                  }`}
                >
                  <div className="text-slate-400 text-lg mb-2">
                    {subject === 'chinese' ? '📝 语文' :
                     subject === 'math' ? '🔢 数学' :
                     subject === 'english' ? '📖 英语' : '🧪 综合'}
                  </div>
                  <div className={`text-5xl font-bold font-mono ${
                    isActive ? 'text-amber-400 animate-count-up' : 'text-slate-300'
                  }`}>
                    {isActive || phase === 'total' ? displayScore : score}
                    {subject !== 'total' && subject !== 'rank' && <span className="text-2xl">分</span>}
                  </div>
                </div>
              );
            })}

            {phase === 'total' && (
              <div className="animate-slide-up mt-12">
                <div className="text-2xl text-indigo-300 mb-4">你的高考总分</div>
                <div className="text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-300 font-mono">
                  {displayScore}
                </div>
                <div className="text-2xl text-slate-300 mt-4">总分 750</div>

                <div className="flex justify-center gap-8 mt-8">
                  <div className={`px-4 py-2 rounded-lg ${
                    getLineStatus(totalScore, 560) === 'above' ? 'bg-emerald-500/30 text-emerald-400' :
                    getLineStatus(totalScore, 560) === 'near' ? 'bg-amber-500/30 text-amber-400' :
                    'bg-red-500/30 text-red-400'
                  }`}>
                    一本线 560
                  </div>
                  <div className={`px-4 py-2 rounded-lg ${
                    getLineStatus(totalScore, 490) === 'above' ? 'bg-emerald-500/30 text-emerald-400' :
                    'bg-slate-500/30 text-slate-400'
                  }`}>
                    二本线 490
                  </div>
                </div>
              </div>
            )}

            {phase === 'rank' && (
              <div className="animate-slide-up mt-12">
                <div className="text-2xl text-indigo-300 mb-4">你在本省的排名</div>
                <div className="text-7xl font-bold text-white">
                  <span className="animate-pulse">{formatRank(provinceRank)}</span>
                </div>
                <div className="text-lg text-slate-400 mt-4">
                  全省共约 50万 考生
                </div>
              </div>
            )}
          </div>
        )}

        {phase === 'done' && (
          <div className="animate-slide-up">
            <div className="text-8xl mb-8">🎉</div>
            <h2 className="text-4xl font-bold text-white mb-4">成绩公布完毕</h2>
            <p className="text-indigo-300 text-xl mb-8">
              你的成绩：<span className="text-amber-400 font-bold text-3xl">{totalScore}</span> 分
            </p>
            <button
              onClick={calculateResults}
              className="bg-gradient-to-r from-amber-500 to-amber-600 text-slate-900 font-bold py-4 px-12 rounded-xl text-xl hover:from-amber-400 hover:to-amber-500 transition-all shadow-lg shadow-amber-500/30"
            >
              填报志愿
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
