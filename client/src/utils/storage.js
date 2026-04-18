export const getData = (key) => {
  try {
    const item = localStorage.getItem("dt_" + key);
    return item ? JSON.parse(item) : null;
  } catch {
    return null;
  }
};

export const setData = (key, value) => {
  localStorage.setItem("dt_" + key, JSON.stringify(value));
};

export const today = () => new Date().toDateString();

export const formatSecs = (secs) => {
  const h = Math.floor(secs / 3600);
  const m = Math.floor((secs % 3600) / 60);
  return h ? `${h}h ${m}m` : `${m}m`;
};
