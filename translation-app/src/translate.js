const API_KEY = 'AIzaSyBy-wDY2HGcQUfUCMwXLJpul9uM8xQtfyo'

export async function translateText(text, from, to) {
    const url = `https://translation.googleapis.com/language/translate/v2?key=${API_KEY}&q=${encodeURIComponent(text)}&source=${from}&target=${to}&format=text`
    const res = await fetch(url)
    const data = await res.json()
    return data.data.translations[0].translatedText
}


