// 1. Создаем форматтер и определяем город один раз при загрузке скрипта
const dateFormatter = new Intl.DateTimeFormat('ru-RU', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit'
});

const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
const clientCity = timeZone ? timeZone.split('/').pop().replace(/_/g, ' ') : 'UTC';

// 2. Легкая и быстрая функция для форматирования любых таймстемпов
function formatClientDate(timeStamp) {
    // 1795421580000 временная метка в миллисекундах на момент написания кода
    timeStamp = timeStamp < 1795421580000 ? timeStamp * 1000 : timeStamp
  const formatted = dateFormatter
    .format(new Date(timeStamp))
    .replace(/\./g, ' ')
    .replace(',', '');

  return `${formatted} (${clientCity})`;
}

// Пример использования:
// formatClientDate(1795074900000) -> "19 11 2026 10:55:00 (Moscow)"
export default  formatClientDate