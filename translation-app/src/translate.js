const API_KEY = 'AIzaSyBy-wDY2HGcQUfUCMwXLJpul9uM8xQtfyo'

export async function translateText(text, from, to) {
    const url = `https://translation.googleapis.com/language/translate/v2?key=${API_KEY}&q=${encodeURIComponent(text)}&source=${from}&target=${to}&format=text`
    const res = await fetch(url)
    const data = await res.json()
    return data.data.translations[0].translatedText
    
}

// for testing the function (run node translate.js in terminal)
translateText('Hello, how are you?', 'en', 'es')
    .then((result) => console.log(result))
    .catch((err) => console.error(err.message));