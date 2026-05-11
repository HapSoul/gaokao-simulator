import React, { useState } from 'react';
import { useGameStore } from '../store/gameStore';
import { scenes, SceneChoice, triggerRandomEvent, calculateChange } from '../data/scenes';

export const HighschoolScene: React.FC = () => {
  const { playerName, currentSceneIndex, makeChoice, nextScene, ability } = useGameStore();
  const [showEventModal, setShowEventModal] = useState(false);
  const [currentEvent, setCurrentEvent] = useState<{text: string; bonus: number} | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);
  
  if (currentSceneIndex >= scenes.length) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 flex items-center justify-center p-4">
        <div className="text-center">
          <div className="text-6xl mb-4">🎓</div>
          <h2 className="text-3xl font-bold text-amber-400 mb-4">高中三年结束</h2>
          <p className="text-xl text-indigo-200 mb-8">你已经完成了高中的所有重要抉择</p>
          <p className="text-lg text-indigo-300 mb-4">最终能力值：{ability}</p>
          <button
            onClick={() => useGameStore.getState().setExamPhase('chinese')}
            className="bg-gradient-to-r from-amber-500 to-amber-600 text-slate-900 font-bold py-4 px-12 rounded-xl text-xl hover:from-amber-400 hover:to-amber-500 transition-all shadow-lg shadow-amber-500/30"
          >
            进入高考考场
          </button>
        </div>
      </div>
    );
  }

  const scene = scenes[currentSceneIndex];

  const handleChoice = (choice: SceneChoice, index: number) => {
    if (isAnimating) return;
    setIsAnimating(true);
    
    const baseChange = calculateChange(choice.minChange, choice.maxChange);
    const randomEvent = triggerRandomEvent(choice.randomEvents);
    const bonus = randomEvent ? calculateChange(randomEvent.minBonus, randomEvent.maxBonus) : 0;
    const totalChange = baseChange + bonus;
    
    makeChoice(scene, choice, randomEvent?.text || null, totalChange);
    
    if (randomEvent) {
      setCurrentEvent({ text: randomEvent.text, bonus });
      setShowEventModal(true);
      setTimeout(() => {
        setShowEventModal(false);
        setCurrentEvent(null);
        setIsAnimating(false);
        nextScene();
      }, 2000);
    } else {
      setIsAnimating(false);
      nextScene();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-100 via-amber-50 to-stone-100 py-8 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-block bg-amber-500 text-slate-900 px-4 py-1 rounded-full text-sm font-bold mb-2">
            {scene.semester}
          </div>
          <h2 className="text-3xl font-bold text-slate-800">{scene.title}</h2>
          <div className="flex items-center justify-center gap-4 mt-4 text-sm text-slate-600">
            <span>🎮 {playerName}</span>
            <span className="text-amber-600 font-semibold">能力值: {ability}</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6 border-l-4 border-amber-500">
          <div className="flex items-start gap-3 text-lg text-slate-700 leading-relaxed">
            <span className="text-2xl">📖</span>
            <p>{scene.description}</p>
          </div>
        </div>

        <div className="space-y-4">
          {scene.choices.map((choice, index) => (
            <button
              key={index}
              onClick={() => handleChoice(choice, index)}
              disabled={isAnimating}
              className={`w-full bg-white hover:bg-amber-50 rounded-xl p-6 text-left shadow-md hover:shadow-xl transition-all duration-300 border border-slate-200 hover:border-amber-400 group ${
                isAnimating ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              <div className="flex items-center gap-4">
                <span className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-lg group-hover:bg-amber-500 group-hover:text-slate-900 transition-all">
                  {String.fromCharCode(65 + index)}
                </span>
                <span className="text-lg text-slate-700 group-hover:text-slate-900">{choice.text}</span>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-8">
          <h3 className="text-sm uppercase tracking-wider text-slate-500 mb-3">已做出的选择</h3>
          <div className="flex flex-wrap gap-2">
            {scenes.slice(0, currentSceneIndex).map((s, i) => (
              <span key={i} className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm">
                ✓ {s.title}
              </span>
            ))}
            <span className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-sm animate-pulse">
              {scene.title}...
            </span>
          </div>
        </div>
      </div>

      {showEventModal && currentEvent && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full animate-slide-up">
            <div className="text-center">
              <div className="text-5xl mb-4">🎲</div>
              <h3 className="text-xl font-bold text-slate-800 mb-4">随机事件触发！</h3>
              <div className="bg-amber-50 rounded-xl p-4 mb-4">
                <p className="text-lg text-slate-700 mb-2">{currentEvent.text}</p>
                <div className={`text-2xl font-bold ${currentEvent.bonus >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                  {currentEvent.bonus >= 0 ? '+' : ''}{currentEvent.bonus} 能力值
                </div>
              </div>
              <p className="text-sm text-slate-500 animate-pulse">即将进入下一个场景...</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
