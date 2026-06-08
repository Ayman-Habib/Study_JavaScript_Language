function toTime(value) {
  if (value instanceof Date) {
    return value.getTime();
  }
  if (typeof value === 'number') {
    if (!isFinite(value)) return NaN;
    return new Date(value).getTime();
  }
  return NaN;
}

function isValid(value) {
  const t = toTime(value);
  return !isNaN(t);
}

function isAfter(dateLeft, dateRight) {
  if (!isValid(dateLeft) || !isValid(dateRight)) return false;
  return toTime(dateLeft) > toTime(dateRight);
}

function isBefore(dateLeft, dateRight) {
  if (!isValid(dateLeft) || !isValid(dateRight)) return false;
  return toTime(dateLeft) < toTime(dateRight);
}

function isFuture(date) {
  if (!isValid(date)) return false;
  return toTime(date) > Date.now();
}

function isPast(date) {
  if (!isValid(date)) return false;
  return toTime(date) < Date.now();
}