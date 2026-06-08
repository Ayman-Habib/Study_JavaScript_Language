function dayOfTheYear(date) {
  if (!(date instanceof Date) || isNaN(date.getTime())) {
    throw new TypeError("Expected a valid Date");
  }

  const year = date.getUTCFullYear();
  const startUTC = Date.UTC(year, 0, 1); 
  const currentUTC = Date.UTC(
    date.getUTCFullYear(),
    date.getUTCMonth(),
    date.getUTCDate()
  );

  const oneDay = 24 * 60 * 60 * 1000; 
  return Math.floor((currentUTC - startUTC) / oneDay) + 1;
}