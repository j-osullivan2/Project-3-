export function listen(lang, onResult) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition

  const rec = new SR()

  rec.lang = lang
  rec.onresult = (e) => onResult(e.results[0][0].transcript)
  rec.start()
}