import React, { useState } from 'react';
import { useGameStore } from '../store/gameStore';
import { colleges, College, getLevelColor } from '../data/colleges';

export const CollegeChoice: React.FC = () => {
  const { totalScore, current志愿Index, set志愿, next志愿, calculateAdmission } = useGameStore();
  const [selectedCollege, setSelectedCollege] = useState<College | null>(null);
  const [selectedMajor, setSelectedMajor] = useState<string>('');
  const [showCollegeList, setShowCollegeList] = useState(true);

  const availableColleges = colleges;

  const handleConfirmCollege = () => {
    if (selectedCollege && selectedMajor) {
      set志愿(selectedCollege, selectedMajor);
      setSelectedCollege(null);
      setSelectedMajor('');
      setShowCollegeList(true);
      if (current志愿Index >= 2) {
        setTimeout(() => calculateAdmission(), 500);
      } else {
        next志愿();
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-100 via-amber-50 to-stone-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-slate-800 mb-2">🎓 高考志愿填报</h1>
          <p className="text-slate-600">根据你的成绩 {totalScore} 分，选择你心仪的院校</p>
        </div>

        <div className="flex gap-4 mb-6">
          {[0, 1, 2].map(index => {
            const submittedChoices = useGameStore.getState().志愿;
            const isActive = current志愿Index === index;
            const isCompleted = index < submittedChoices.length;
            return (
              <div
                key={index}
                className={`flex-1 p-4 rounded-xl text-center transition-all ${
                  isActive ? 'bg-indigo-600 text-white shadow-lg' :
                  isCompleted ? 'bg-emerald-500 text-white' :
                  'bg-white text-slate-400'
                }`}
              >
                <div className="text-sm mb-1">{isCompleted ? '✓ 已选择' : isActive ? '当前' : '待填报'}</div>
                <div className="font-bold">第{index + 1}志愿</div>
                {isCompleted && submittedChoices[index] && (
                  <div className="text-sm mt-1 opacity-80">{submittedChoices[index].college.name}</div>
                )}
              </div>
            );
          })}
        </div>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-indigo-800 to-indigo-900 p-4 text-white">
            <h2 className="text-xl font-bold">
              选择第 {current志愿Index + 1} 志愿院校
              {current志愿Index === 0 && <span className="text-amber-400 ml-2">(最重要)</span>}
            </h2>
          </div>

          <div className="p-6">
            {showCollegeList ? (
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-slate-700 mb-4">可选院校（按录取分数线排序）</h3>
                {availableColleges.map(college => {
                  const canApply = totalScore >= college.minScore;
                  return (
                    <button
                      key={college.id}
                      onClick={() => {
                        setSelectedCollege(college);
                        setShowCollegeList(false);
                      }}
                      disabled={!canApply}
                      className={`w-full p-4 rounded-xl text-left transition-all ${
                        canApply
                          ? 'bg-slate-50 hover:bg-indigo-50 border-2 border-slate-200 hover:border-indigo-400'
                          : 'bg-slate-100 border-2 border-slate-200 opacity-50 cursor-not-allowed'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${getLevelColor(college.level)} flex items-center justify-center text-white font-bold text-sm`}>
                            {college.level}
                          </div>
                          <div>
                            <div className="font-bold text-slate-800">{college.name}</div>
                            <div className="text-sm text-slate-500">
                              {college.minScore} - {college.maxScore} 分
                            </div>
                          </div>
                        </div>
                        {!canApply && (
                          <span className="text-red-500 text-sm">分数不足</span>
                        )}
                        {canApply && (
                          <span className="text-indigo-600">选择 →</span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="animate-fade-in">
                <button
                  onClick={() => setShowCollegeList(true)}
                  className="mb-6 text-indigo-600 hover:text-indigo-800 flex items-center gap-2"
                >
                  ← 返回院校列表
                </button>

                {selectedCollege && (
                  <div>
                    <div className="bg-gradient-to-r from-indigo-100 to-amber-50 rounded-xl p-6 mb-6">
                      <div className="flex items-center gap-4 mb-4">
                        <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${getLevelColor(selectedCollege.level)} flex items-center justify-center text-white font-bold`}>
                          {selectedCollege.level}
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold text-slate-800">{selectedCollege.name}</h3>
                          <p className="text-slate-600">历年录取分数线：{selectedCollege.minScore} - {selectedCollege.maxScore}</p>
                        </div>
                      </div>
                      <div className={`text-center py-2 px-4 rounded-lg inline-block ${
                        totalScore >= selectedCollege.minScore
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-red-100 text-red-700'
                      }`}>
                        {totalScore >= selectedCollege.minScore ? '✓ 你的分数可以报考' : '✗ 你的分数可能不够'}
                      </div>
                    </div>

                    <h4 className="text-lg font-semibold text-slate-700 mb-3">选择专业</h4>
                    <div className="grid grid-cols-2 gap-3 mb-6">
                      {selectedCollege.majors.map((major, index) => (
                        <button
                          key={index}
                          onClick={() => setSelectedMajor(major)}
                          className={`p-3 rounded-lg text-left transition-all ${
                            selectedMajor === major
                              ? 'bg-indigo-600 text-white'
                              : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                          }`}
                        >
                          {major}
                        </button>
                      ))}
                    </div>

                    <button
                      onClick={handleConfirmCollege}
                      disabled={!selectedMajor}
                      className={`w-full py-4 rounded-xl font-bold text-lg transition-all ${
                        selectedMajor
                          ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-900 hover:from-amber-400 hover:to-amber-500 shadow-lg'
                          : 'bg-slate-300 text-slate-500 cursor-not-allowed'
                      }`}
                    >
                      {current志愿Index >= 2 ? '确认并提交志愿' : '确认并选择下一志愿'}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
