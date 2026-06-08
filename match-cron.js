function matchCron(cron, date) {
  const parts = cron.trim().split(/\s+/);
  if (parts.length !== 5) throw new Error("Invalid cron pattern (must have 5 fields)");

  const minute = date.getMinutes();   
  const hour = date.getHours();       
  const dayOfMonth = date.getDate(); 
  const month = date.getMonth() + 1;       
  const jsDow = date.getDay();
  const dayOfWeek = jsDow === 0 ? 7 : jsDow; 

  const values = [minute, hour, dayOfMonth, month, dayOfWeek];

  for (let i = 0; i < 5; i++) {
    const token = parts[i];
    if (token === '*') continue;
    if (!/^\d+$/.test(token)) return false;
    const num = Number(token);
    if (num !== values[i]) return false;
  }

  return true;
}