let gameOfThronesCharacters = [];

async function initializeAsync() {
    gameOfThronesCharacters = await tryGetResponseJsonAsync("https://thronesapi.com/api/v2/Characters");
    await renderGameOfThronesCharactersAsync();
}

async function renderGameOfThronesCharactersAsync() {
    const charactersWrapper = document.getElementById("charactersWrapper");
    charactersWrapper.innerHTML = "";

    for (const character of gameOfThronesCharacters) {
        charactersWrapper.innerHTML += getCharacterTemplate(character.imageUrl, character.fullName, character.title);
    }
}

async function tryGetResponseJsonAsync(url) {
    try {
        const response = await fetch(url);
        const json = await response.json();
        return json;
    } catch (error) {
        console.log(error);
        return undefined;
    }
}

function getCharacterTemplate(imgSrc, fullName, title) {
    return `
        <div class="got_character">
            <img src="${imgSrc}">
            <p>${fullName}</p>
            <p>${title}</p>
        </div>
    `;
}