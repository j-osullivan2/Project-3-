const API_KEY = 'AIzaSyC8dJt56QMJ4KxXSeUAxAAhcI5HKc7-8I4'


export async function speak(text, languageCode = voiceCodes) {
  const response = await fetch(
    'https://texttospeech.googleapis.com/v1/text:synthesize?key=' + API_KEY,
    
    {
        
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        input: { text: text },
        voice: { languageCode: languageCode },
        audioConfig: { audioEncoding: 'MP3' },
      }),
    }
  )

  const data = await response.json()

  if (!data.audioContent) {
    console.error('TTS error:', data)
    return
  }

  new Audio('data:audio/mp3;base64,' + data.audioContent).play()
}