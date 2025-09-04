const text = {
    de: {
        texts: [
            {text:"Hallo Welt", location:".header h1"},
            {text: "Hallo", location:".footer"},
        ]
    },
    da: {
        texts: [
            {text:"Hej Welt", location:".header h1"},
            {text: "Hej", location:".footer"},
        ]
    }
}

const locale = "da"

function updateTexts(locale) {
    document.documentElement.lang = locale
}

const switcher = document.querySelector(".language-switcher")

switcher.addEventListener("change", (event) => {
    const selectedLocale = event.target.value

    console.log("Selected language:", selectedLocale)
    updateTexts(selectedLocale)

    text[selectedLocale].texts.forEach(item => { 
        const element = document.querySelector(item.location)
        if (element) {
            element.textContent = item.text
        }
    })
})

