export interface LeaderboardEntry {
  id: string;
  playerName: string;
  totalScore: number;
  college: string;
  level: string;
  ability: number;
  provinceRank: number;
  date: string;
}

let config = {
  apiKey: localStorage.getItem('gaokao_api_key') || '',
  binId: localStorage.getItem('gaokao_bin_id') || ''
};

export const setConfig = (apiKey: string, binId: string) => {
  config.apiKey = apiKey;
  config.binId = binId;
  localStorage.setItem('gaokao_api_key', apiKey);
  localStorage.setItem('gaokao_bin_id', binId);
};

export const getConfig = () => {
  return {
    apiKey: config.apiKey,
    binId: config.binId,
    isConfigured: !!(config.apiKey && config.binId)
  };
};

export const getLeaderboard = async (): Promise<LeaderboardEntry[]> => {
  if (!config.apiKey || !config.binId) {
    const local = getLocalLeaderboard();
    return local;
  }
  
  try {
    const response = await fetch(`https://api.jsonbin.io/v3/b/${config.binId}/latest`, {
      headers: {
        'X-Master-Key': config.apiKey
      }
    });
    if (!response.ok) throw new Error('Network response was not ok');
    const data = await response.json();
    return data.record || [];
  } catch (error) {
    console.log('Using local data');
    return getLocalLeaderboard();
  }
};

export const addToLeaderboard = async (entry: Omit<LeaderboardEntry, 'id' | 'date'>): Promise<boolean> => {
  const newEntry: LeaderboardEntry = {
    ...entry,
    id: Date.now().toString(),
    date: new Date().toLocaleDateString('zh-CN')
  };
  
  addToLocalLeaderboard(newEntry);
  
  if (!config.apiKey || !config.binId) {
    return true;
  }
  
  try {
    const currentData = await getLeaderboard();
    currentData.unshift(newEntry);
    currentData.sort((a, b) => b.totalScore - a.totalScore);
    const top50 = currentData.slice(0, 50);
    
    await fetch(`https://api.jsonbin.io/v3/b/${config.binId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'X-Master-Key': config.apiKey
      },
      body: JSON.stringify(top50)
    });
    return true;
  } catch (error) {
    return true;
  }
};

const getLocalLeaderboard = (): LeaderboardEntry[] => {
  const data = localStorage.getItem('gaokao_leaderboard');
  if (!data) return [];
  try {
    return JSON.parse(data);
  } catch {
    return [];
  }
};

const addToLocalLeaderboard = (entry: LeaderboardEntry) => {
  const leaderboard = getLocalLeaderboard();
  leaderboard.unshift(entry);
  leaderboard.sort((a, b) => b.totalScore - a.totalScore);
  const top50 = leaderboard.slice(0, 50);
  localStorage.setItem('gaokao_leaderboard', JSON.stringify(top50));
};

export const exportLeaderboard = (): void => {
  const data = getLocalLeaderboard();
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `高考排行榜_${new Date().toLocaleDateString('zh-CN')}.json`;
  a.click();
  URL.revokeObjectURL(url);
};

export const importLeaderboard = (file: File): Promise<LeaderboardEntry[]> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target?.result as string);
        if (Array.isArray(data)) {
          const merged = [...getLocalLeaderboard(), ...data];
          merged.sort((a, b) => b.totalScore - a.totalScore);
          const unique = merged.filter((item, index, self) => 
            index === self.findIndex(t => t.playerName === item.playerName && t.totalScore === item.totalScore)
          );
          const top50 = unique.slice(0, 50);
          localStorage.setItem('gaokao_leaderboard', JSON.stringify(top50));
          resolve(top50);
        } else {
          reject(new Error('Invalid format'));
        }
      } catch {
        reject(new Error('Parse error'));
      }
    };
    reader.onerror = () => reject(new Error('Read error'));
    reader.readAsText(file);
  });
};

export const clearLeaderboard = (): void => {
  localStorage.removeItem('gaokao_leaderboard');
};
