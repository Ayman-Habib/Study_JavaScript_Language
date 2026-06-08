function countLeapYears(date) {
  const year = date.getFullYear() - 1;

  if (year < 1) return 0;

  const leaps = Math.floor(year / 4)
              - Math.floor(year / 100)
              + Math.floor(year / 400);

  return leaps;
}