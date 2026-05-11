import React, { useEffect, useState } from 'react';
import { useGameStore } from '../store/gameStore';
import { getLevelColor, getLevelTitle } from '../data/colleges';
import { getLeaderboard, addToLeaderboard, LeaderboardEntry } from '../data/leaderboard';
import { Link } from 'react-router-dom';

export const ResultScreen: React.FC = () => {
  const { playerName, totalScore, provinceRank, college, major, choices, ability, resetGame } = useGameStore();
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      if (college && !justAdded) {
        await addToLeaderboard({
          playerName,
          totalScore,
          college: college.name,
          level: college.level,
          ability,
          provinceRank
        });
        setJustAdded(true);
      }
      const data = await getLeaderboard();
      setLeaderboard(data);
      setIsLoading(false);
    };
    loadData();
  }, []);

  const getAchievementBadges = () => {
    const badges = [];
    if (totalScore >= 680) badges.push({ icon: '👑', text: '学霸认证', color: 'from-yellow-400 to-amber-500' });
    if (totalScore >= 650) badges.push({ icon: '🎓', text: '名校录取', color: 'from-purple-500 to-purple-700' });
    if (choices.length >= 5) badges.push({ icon: '📚', text: '资深学子', color: 'from-blue-500 to-blue-700' });
    if (ability >= 85) badges.push({ icon: '⭐', text: '能力超群', color: 'from-emerald-500 to-emerald-700' });
    if (college?.level === '打螺丝') badges.push({ icon: '🔩', text: '打工人', color: 'from-red-500 to-red-700' });
    return badges;
  };

  const getLevelColorStyle = () => {
    if (!college) return 'from-gray-500 to-gray-700';
    return getLevelColor(college.level);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <div className="text-6xl mb-4 animate-bounce">🎊</div>
          <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-300">
            {college ? getLevelTitle(college.level) : '恭喜录取'}
          </h1>
        </div>

        <div className={`bg-gradient-to-br ${getLevelColorStyle()} rounded-3xl shadow-2xl overflow-hidden mb-8 relative`}>
          <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400" />
          
          <div className="p-8 text-center text-white">
            <div className="mb-6">
              <div className="text-5xl mb-2">🎓</div>
              <div className="text-3xl font-bold mb-4">高等院校录取通知书</div>
              <div className="w-24 h-0.5 bg-amber-400 mx-auto mb-6" />
            </div>

            <div className="text-lg mb-8 space-y-2">
              <p>同学：<span className="font-bold text-2xl text-amber-300">{playerName}</span></p>
              <p>经审核，你已被</p>
              <p className="text-3xl font-bold text-amber-300 my-4">
                {college?.name || '某院校'}
              </p>
              <p>录取为全日制新生</p>
              <p>专业：<span className="font-bold text-xl text-amber-300">{major}</span></p>
            </div>

            <div className="bg-white/10 rounded-xl p-6 mb-6">
              <div className="grid grid-cols-2 gap-6 text-center">
                <div>
                  <div className="text-amber-300 text-sm mb-1">高考成绩</div>
                  <div className="text-4xl font-bold">{totalScore}</div>
                  <div className="text-sm opacity-70">总分 750</div>
                </div>
                <div>
                  <div className="text-amber-300 text-sm mb-1">省内排名</div>
                  <div className="text-4xl font-bold">{provinceRank > 10000 ? `${(provinceRank / 10000).toFixed(1)}万` : provinceRank}</div>
                  <div className="text-sm opacity-70">全省约50万考生</div>
                </div>
              </div>
            </div>

            <div className="text-sm opacity-70">
              特此通知
            </div>
            <div className="text-xl font-serif mt-4">{new Date().getFullYear()}年</div>
          </div>

          <div className="absolute bottom-4 right-4">
            <div className="w-20 h-20 border-4 border-amber-400 rounded-full flex items-center justify-center opacity-50">
              <span className="text-amber-400 text-xs">盖章</span>
            </div>
          </div>
        </div>

        {getAchievementBadges().length > 0 && (
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-8">
            <h4 className="text-sm text-slate-400 mb-3">🏆 成就徽章</h4>
            <div className="flex flex-wrap gap-2">
              {getAchievementBadges().map((badge, index) => (
                <span
                  key={index}
                  className={`px-4 py-2 rounded-full bg-gradient-to-r ${badge.color} text-white text-sm font-medium`}
                >
                  {badge.icon} {badge.text}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-white">📖 高中三年回顾</h3>
            <button
              onClick={async () => {
                const data = await getLeaderboard();
                setLeaderboard(data);
                setShowLeaderboard(!showLeaderboard);
              }}
              className="text-amber-400 hover:text-amber-300 text-sm font-medium"
            >
              {showLeaderboard ? '收起排行榜' : '🏅 查看排行榜'}
            </button>
          </div>
          
          {showLeaderboard && (
            <div className="mb-6 animate-fade-in">
              <div className="bg-white/5 rounded-xl p-4">
                <h4 className="text-amber-400 font-bold mb-3">🏆 排行榜 TOP 10</h4>
                {isLoading ? (
                  <p className="text-slate-400 text-center py-4">加载中...</p>
                ) : leaderboard.length === 0 ? (
                  <p className="text-slate-400 text-center py-4">暂无记录</p>
                ) : (
                  <div className="space-y-2">
                    {leaderboard.slice(0, 10).map((entry, index) => (
                      <div
                        key={entry.id}
                        className={`flex items-center gap-3 p-2 rounded-lg ${
                          entry.playerName === playerName && entry.totalScore === totalScore
                            ? 'bg-amber-500/20 border border-amber-500/50'
                            : 'bg-white/5'
                        }`}
                      >
                        <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                          index === 0 ? 'bg-yellow-500 text-yellow-900' :
                          index === 1 ? 'bg-gray-400 text-gray-900' :
                          index === 2 ? 'bg-amber-600 text-white' :
                          'bg-slate-600 text-white'
                        }`}>
                          {index + 1}
                        </span>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-white font-medium">{entry.playerName}</span>
                            {index < 3 && <span className="text-xs">👑</span>}
                          </div>
                          <div className="text-xs text-slate-400">{entry.college}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-amber-400 font-bold">{entry.totalScore}</div>
                          <div className="text-xs text-slate-400">{entry.provinceRank > 10000 ? `${(entry.provinceRank / 10000).toFixed(1)}万` : entry.provinceRank}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
          
          <div className="space-y-4">
            {choices.map((choice, index) => (
              <div key={index} className="bg-white/5 rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xs flex-shrink-0 mt-0.5">
                    {index + 1}
                  </span>
                  <div className="flex-1">
                    <div className="font-medium text-white">{choice.sceneTitle}</div>
                    <div className="text-sm text-slate-300">{choice.choiceText}</div>
                    <div className="mt-2 flex items-center gap-2 flex-wrap">
                      <span className={`text-sm font-medium ${
                        choice.totalChange >= 0 ? 'text-emerald-400' : 'text-red-400'
                      }`}>
                        能力值 {choice.totalChange >= 0 ? '+' : ''}{choice.totalChange}
                      </span>
                    </div>
                    {choice.randomEventText && (
                      <div className="mt-2 text-xs text-slate-400 bg-amber-500/10 px-2 py-1 rounded inline-block">
                        🎲 {choice.randomEventText}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={resetGame}
          className="w-full bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 text-white font-bold py-4 rounded-xl text-lg transition-all shadow-lg"
        >
          🔄 重新开始
        </button>

        <div className="mt-4 text-center">
          <Link
            to="/admin"
            className="text-indigo-400/60 hover:text-indigo-300 text-sm"
          >
            🏆 进入排行榜管理后台
          </Link>
        </div>

        <p className="text-center text-slate-500 text-sm mt-6">
          感谢游玩高考模拟器 · 愿你的人生同样精彩
        </p>
      </div>
    </div>
  );
};
