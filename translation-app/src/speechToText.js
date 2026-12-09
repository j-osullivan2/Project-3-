export function listen(lang, onResult, onError) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition

  if (!SR) {
    onError('Speech recognition not supported. Use Chrome or Edge.')
    return
  }

  const rec = new SR()
  rec.lang = lang
  rec.onresult = (e) => onResult(e.results[0][0].transcript)
  rec.onerror = (e) => onError(e.error)
  rec.start()

  return rec
}