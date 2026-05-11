import React, { useState, useEffect } from 'react';
import { getLeaderboard, exportLeaderboard, importLeaderboard, clearLeaderboard, LeaderboardEntry, getConfig, setConfig } from '../data/leaderboard';
import { Link } from 'react-router-dom';

export const AdminPanel: React.FC = () => {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [importMessage, setImportMessage] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [apiKey, setApiKey] = useState('');
  const [binId, setBinId] = useState('');
  const [showSetup, setShowSetup] = useState(false);

  useEffect(() => {
    const config = getConfig();
    setApiKey(config.apiKey);
    setBinId(config.binId);
    loadData();
  }, []);

  const loadData = async () => {
    setIsLoading(true);
    const data = await getLeaderboard();
    setLeaderboard(data);
    setIsLoading(false);
  };

  const handleSaveConfig = () => {
    if (apiKey.trim() && binId.trim()) {
      setConfig(apiKey.trim(), binId.trim());
      setShowSetup(false);
      loadData();
      setImportMessage('✅ 云同步配置已保存！');
      setTimeout(() => setImportMessage(''), 3000);
    }
  };

  const handleClearConfig = () => {
    setConfig('', '');
    setApiKey('');
    setBinId('');
    setShowSetup(false);
    loadData();
    setImportMessage('✅ 已切换为本地模式');
    setTimeout(() => setImportMessage(''), 3000);
  };

  const handleExport = () => {
    exportLeaderboard();
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    try {
      const data = await importLeaderboard(file);
      setLeaderboard(data);
      setImportMessage(`✅ 成功导入 ${data.length} 条记录`);
    } catch {
      setImportMessage('❌ 导入失败');
    }
  };

  const handleClear = () => {
    if (confirm('确定要清空所有排行榜数据吗？')) {
      clearLeaderboard();
      setLeaderboard([]);
    }
  };

  const config = getConfig();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-300">
              🏆 排行榜管理后台
            </h1>
            <p className="text-indigo-300 mt-2">
              {config.isConfigured ? '☁️ 云同步已开启' : '💾 本地模式'}
            </p>
          </div>
          <Link
            to="/"
            className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg"
          >
            返回游戏
          </Link>
        </div>

        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-white">☁️ 云同步设置</h2>
            <button
              onClick={() => setShowSetup(!showSetup)}
              className="text-amber-400 hover:text-amber-300 text-sm"
            >
              {showSetup ? '收起' : '设置'}
            </button>
          </div>
          
          {showSetup && (
            <div className="bg-white/5 rounded-xl p-4 mb-4 animate-fade-in">
              <p className="text-slate-300 text-sm mb-4">
                使用 JSONBin.io 实现排行榜云同步，无需服务器！
              </p>
              <div className="space-y-4">
                <div>
                  <label className="block text-slate-400 text-sm mb-1">API Key</label>
                  <input
                    type="text"
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    placeholder="请输入 JSONBin API Key"
                    className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2 text-white placeholder-slate-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 text-sm mb-1">Bin ID</label>
                  <input
                    type="text"
                    value={binId}
                    onChange={(e) => setBinId(e.target.value)}
                    placeholder="请输入 JSONBin Bin ID"
                    className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2 text-white placeholder-slate-500"
                  />
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={handleSaveConfig}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-2 rounded-lg"
                  >
                    保存配置
                  </button>
                  <button
                    onClick={handleClearConfig}
                    className="bg-slate-600 hover:bg-slate-500 text-white px-6 py-2 rounded-lg"
                  >
                    清除配置
                  </button>
                </div>
              </div>
              
              <div className="mt-4 p-3 bg-blue-500/10 rounded-lg">
                <p className="text-blue-300 text-sm font-medium mb-2">📖 如何获取？</p>
                <ol className="text-slate-400 text-xs space-y-1 list-decimal list-inside">
                  <li>访问 <a href="https://jsonbin.io" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">jsonbin.io</a> 并注册账号</li>
                  <li>创建一个新的 Bin（选择 Public）</li>
                  <li>复制你的 API Key 和 Bin ID 填入上方</li>
                  <li>把 Bin 设置为 "Public" 让所有人都能写入</li>
                </ol>
              </div>
            </div>
          )}
          
          {!config.isConfigured && !showSetup && (
            <p className="text-slate-400 text-sm">
              当前为本地模式，点击"设置"配置云同步后，所有玩家的成绩将自动同步 ☁️
            </p>
          )}
        </div>

        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-8">
          <h2 className="text-xl font-bold text-white mb-4">📊 数据管理</h2>
          <div className="flex flex-wrap gap-4">
            <button
              onClick={loadData}
              className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 rounded-lg font-medium"
            >
              🔄 刷新数据
            </button>
            <button
              onClick={handleExport}
              className="bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-3 rounded-lg font-medium"
            >
              📤 导出排行榜
            </button>
            <label className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-lg font-medium cursor-pointer">
              📥 导入排行榜
              <input
                type="file"
                accept=".json"
                onChange={handleImport}
                className="hidden"
              />
            </label>
            <button
              onClick={handleClear}
              className="bg-red-600 hover:bg-red-500 text-white px-6 py-3 rounded-lg font-medium"
            >
              🗑️ 清空数据
            </button>
          </div>
          {importMessage && (
            <p className="mt-4 text-amber-400">{importMessage}</p>
          )}
        </div>

        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-white">
              📊 排行榜 ({leaderboard.length} 人)
            </h2>
            <span className="text-indigo-300 text-sm">
              共 {leaderboard.length} 位玩家
            </span>
          </div>

          {isLoading ? (
            <p className="text-slate-400 text-center py-8">加载中...</p>
          ) : leaderboard.length === 0 ? (
            <p className="text-slate-400 text-center py-8">暂无记录</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/20">
                    <th className="text-left py-3 px-2 text-indigo-300">排名</th>
                    <th className="text-left py-3 px-2 text-indigo-300">玩家</th>
                    <th className="text-left py-3 px-2 text-indigo-300">院校</th>
                    <th className="text-left py-3 px-2 text-indigo-300">层次</th>
                    <th className="text-right py-3 px-2 text-indigo-300">分数</th>
                    <th className="text-right py-3 px-2 text-indigo-300">排名</th>
                    <th className="text-right py-3 px-2 text-indigo-300">日期</th>
                  </tr>
                </thead>
                <tbody>
                  {leaderboard.map((entry, index) => (
                    <tr key={entry.id} className="border-b border-white/10 hover:bg-white/5">
                      <td className="py-3 px-2">
                        <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                          index === 0 ? 'bg-yellow-500 text-yellow-900' :
                          index === 1 ? 'bg-gray-400 text-gray-900' :
                          index === 2 ? 'bg-amber-600 text-white' :
                          'bg-slate-600 text-white'
                        }`}>
                          {index + 1}
                        </span>
                      </td>
                      <td className="py-3 px-2 text-white font-medium">{entry.playerName}</td>
                      <td className="py-3 px-2 text-slate-300">{entry.college}</td>
                      <td className="py-3 px-2">
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          entry.level === 'C9' ? 'bg-purple-600 text-white' :
                          entry.level === '985' ? 'bg-blue-600 text-white' :
                          entry.level === '211' ? 'bg-emerald-600 text-white' :
                          entry.level === '一本' ? 'bg-amber-600 text-white' :
                          entry.level === '二本' ? 'bg-orange-600 text-white' :
                          entry.level === '专科' ? 'bg-gray-600 text-white' :
                          'bg-red-600 text-white'
                        }`}>
                          {entry.level}
                        </span>
                      </td>
                      <td className="py-3 px-2 text-right text-amber-400 font-bold">{entry.totalScore}</td>
                      <td className="py-3 px-2 text-right text-slate-300">
                        {entry.provinceRank > 10000 ? `${(entry.provinceRank / 10000).toFixed(1)}万` : entry.provinceRank}
                      </td>
                      <td className="py-3 px-2 text-right text-slate-400 text-sm">{entry.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="mt-8 text-center text-slate-500 text-sm">
          <p>💡 使用说明：</p>
          <p className="mt-2">
            1. 在上方配置 JSONBin 云同步
          </p>
          <p>2. 把游戏链接分享给朋友，他们玩完后成绩会自动同步到这里</p>
          <p>3. 所有人的成绩都会显示在排行榜中！</p>
        </div>
      </div>
    </div>
  );
};
