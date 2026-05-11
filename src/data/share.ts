export interface SharedResult {
  n: string;  // name
  s: number;  // score
  c: string;  // college
  l: string;  // level
  a: number;  // ability
  r: number;  // rank
  d: string;  // date
}

export const encodeShareData = (data: Omit<SharedResult, 'd'>): string => {
  const result: SharedResult = {
    ...data,
    d: new Date().toLocaleDateString('zh-CN')
  };
  return btoa(JSON.stringify(result));
};

export const decodeShareData = (encoded: string): SharedResult | null => {
  try {
    return JSON.parse(atob(encoded));
  } catch {
    return null;
  }
};

export const generateShareUrl = (data: Omit<SharedResult, 'd'>): string => {
  const encoded = encodeShareData(data);
  const baseUrl = window.location.origin + window.location.pathname;
  return `${baseUrl}?result=${encoded}`;
};

export const getShareDataFromUrl = (): SharedResult | null => {
  const params = new URLSearchParams(window.location.search);
  const result = params.get('result');
  if (result) {
    return decodeShareData(result);
  }
  return null;
};
