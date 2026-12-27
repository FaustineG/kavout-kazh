export const formatDateForDisplay = (timestamp: string) => {
  const d = new Date(timestamp)
  return d.toLocaleDateString('fr-FR', { day: "2-digit", month: "2-digit", weekday: "short" }) + ' ' + d.toLocaleTimeString('fr-FR', { hour: "2-digit", minute: "2-digit" })
}

export const formatToAPITimestamp = (date: string, time: string) => {

  return new Date(date + ' ' + time).toISOString()
}

const addZero = (n: number) => {
  if (n < 10) {
    return '0' + n
  } else {
    return n.toString()
  }
}

export const formatDateForDatepicker = (timestamp: string) => {
  const d = new Date(timestamp)
  return d.getFullYear() + '-' + addZero(d.getMonth() + 1) + '-' + addZero(d.getDate())
}

export const formatTimeForTimepicker = (timestamp: string) => {
  const d = new Date(timestamp)
  return addZero(d.getHours()) + ':' + addZero(d.getMinutes()) + ':' + addZero(d.getSeconds())
}

export const formatRelativeDate = (timestamp: string) => {
  const now = new Date()
  return dateDifference(timestamp, now.toISOString())
}

export const dateDifference = (oldDate: string, recentDate: string) => {
  const old = new Date(oldDate) as unknown as number
  const recent = new Date(recentDate) as unknown as number
  const diffInSeconds = Math.floor((recent - old) / 1000)

  const seconds = diffInSeconds % 60
  const minutes = Math.floor(diffInSeconds / 60) % 60
  const hours = Math.floor(diffInSeconds / 3600) % 24
  const days = Math.floor(diffInSeconds / 86400)

  if (days > 0) {
    return `${days} jour${days > 1 ? 's' : ''}`
  } else if (hours > 0) {
    return `${hours}h${addZero(minutes)}`
  } else if (minutes > 0) {
    return `${minutes} minute${minutes > 1 ? 's' : ''}`
  } else if (seconds > 0) {
    return `${seconds} seconde${seconds > 1 ? 's' : ''}`
  } else {
    return 'just now'
  }
}

export const formatMinutetoHoursAndMin = (time: number | null) => {
  const h = Math.floor(((time ?? 0) / (60)));
  const min = Math.floor(((time ?? 0) - (h * 60)));
  return `${addZero(h)}h${addZero(min)}`
}
