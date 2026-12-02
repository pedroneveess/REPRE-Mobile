export function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}
export function isDate(value: string, withTime = false) {
  const match = value.match(
    withTime
      ? /^(\d{2})\/(\d{2})\/(\d{4}) (\d{2}):(\d{2})$/
      : /^(\d{2})\/(\d{2})\/(\d{4})$/,
  );
  if (!match) return false;
  const [, day, month, year, hour = '00', minute = '00'] = match;
  const date = new Date(Number(year), Number(month) - 1, Number(day));
  return (
    date.getDate() === Number(day) &&
    date.getMonth() === Number(month) - 1 &&
    Number(hour) < 24 &&
    Number(minute) < 60
  );
}
export function dateValue(value: string) {
  const [date, time] = value.split(' ');
  const [day, month, year] = date.split('/');
  return new Date(year + '-' + month + '-' + day + 'T' + time).getTime();
}
