const API_KEY = 'AIzaSyBy-wDY2HGcQUfUCMwXLJpul9uM8xQtfyo'

function translateText(text, sourceLang, targetLang) {
    var request = new XMLHttpRequest();
    var url = `https://translation.googleapis.com/language/translate/v2?key=${API_KEY}&q=${encodeURIComponent(text)}&source=${sourceLang}&target=${targetLang}&format=text`;

    request.open("GET", url);

    request.onload = function() {
        var data = JSON.parse(this.response);
        console.log(data);
        var translatedText = data.data.translations[0].translatedText;
        document.getElementById("output").textContent = translatedText;
    };

    request.send();
}


