import React, { useState } from 'react';
import { useGameStore, Subject } from '../store/gameStore';
import { Link } from 'react-router-dom';

export const StartScreen: React.FC = () => {
  const [name, setName] = useState('');
  const [subject, setSubject] = useState<Subject>('science');
  const startGame = useGameStore(state => state.startGame);

  const handleStart = () => {
    if (name.trim()) {
      startGame(name.trim(), subject);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 flex items-center justify-center p-4">
      <div className="text-center max-w-lg mx-auto">
        <div className="mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-500 mb-4 drop-shadow-lg">
            高考模拟器
          </h1>
          <p className="text-xl text-indigo-200">你的第二次人生，从这里开始</p>
        </div>

        <div className="bg-slate-800/60 backdrop-blur-sm rounded-2xl p-8 shadow-2xl border border-indigo-500/30">
          <div className="space-y-6">
            <div>
              <label className="block text-indigo-200 mb-2 text-sm uppercase tracking-wider">姓名</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="请输入你的名字"
                className="w-full px-4 py-3 bg-slate-700/50 border border-indigo-400/50 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/30 transition-all text-center text-lg"
                onKeyDown={(e) => e.key === 'Enter' && handleStart()}
              />
            </div>

            <div>
              <label className="block text-indigo-200 mb-3 text-sm uppercase tracking-wider">选择科目</label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => setSubject('science')}
                  className={`py-4 px-6 rounded-xl font-medium transition-all duration-300 ${
                    subject === 'science'
                      ? 'bg-gradient-to-br from-blue-500 to-blue-700 text-white shadow-lg shadow-blue-500/30 ring-2 ring-blue-400'
                      : 'bg-slate-700/50 text-slate-300 hover:bg-slate-600/50'
                  }`}
                >
                  <span className="text-2xl mb-1 block">🔬</span>
                  <span className="text-lg">理科</span>
                </button>
                <button
                  onClick={() => setSubject('liberal')}
                  className={`py-4 px-6 rounded-xl font-medium transition-all duration-300 ${
                    subject === 'liberal'
                      ? 'bg-gradient-to-br from-pink-500 to-pink-700 text-white shadow-lg shadow-pink-500/30 ring-2 ring-pink-400'
                      : 'bg-slate-700/50 text-slate-300 hover:bg-slate-600/50'
                  }`}
                >
                  <span className="text-2xl mb-1 block">📚</span>
                  <span className="text-lg">文科</span>
                </button>
              </div>
            </div>

            <button
              onClick={handleStart}
              disabled={!name.trim()}
              className={`w-full py-4 rounded-xl font-bold text-lg transition-all duration-300 mt-6 ${
                name.trim()
                  ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-900 hover:from-amber-400 hover:to-amber-500 shadow-lg shadow-amber-500/30 hover:shadow-amber-400/40 hover:scale-102'
                  : 'bg-slate-600 text-slate-400 cursor-not-allowed'
              }`}
            >
              开始高考之旅
            </button>
          </div>
        </div>

        <p className="text-indigo-400/60 text-sm mt-8">
          提示：你的每一个选择都将影响最终的高考成绩
        </p>

        <div className="mt-6">
          <Link
            to="/admin"
            className="text-indigo-400/60 hover:text-indigo-300 text-sm"
          >
            🏆 排行榜管理后台
          </Link>
        </div>
      </div>
    </div>
  );
};
