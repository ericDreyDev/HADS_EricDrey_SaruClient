const restaurantClock = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'America/Sao_Paulo',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
})

export function nextMeal(now = new Date()) {
  const parts = Object.fromEntries(restaurantClock.formatToParts(now).map(({ type, value }) => [type, value]))
  const day = new Date(`${parts.year}-${parts.month}-${parts.day}T00:00:00Z`)
  const minutes = Number(parts.hour) * 60 + Number(parts.minute)
  const weekday = day.getUTCDay()
  const lunchEnds = 13 * 60 + 30
  const dinnerEnds = 20 * 60

  if (weekday === 0 || weekday === 6 || minutes >= dinnerEnds) {
    do { day.setUTCDate(day.getUTCDate() + 1) }
    while (day.getUTCDay() === 0 || day.getUTCDay() === 6)
    return { date: day.toISOString().slice(0, 10), mealType: 'Lunch' }
  }

  return { date: day.toISOString().slice(0, 10), mealType: minutes < lunchEnds ? 'Lunch' : 'Dinner' }
}
