const API_KEY = 'AIzaSyBy-wDY2HGcQUfUCMwXLJpul9uM8xQtfyo'

function translateText(text, sourceLang, targetLang) {
    const url = `https://translation.googleapis.com/language/translate/v2?key=${API_KEY}&q=${encodeURIComponent(text)}&source=${sourceLang}&target=${targetLang}`;


    return fetch(url)
        .then(response => response.json())
        .then(data => data.data.translations[0].translatedText);
}


