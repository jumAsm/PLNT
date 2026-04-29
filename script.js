const searchBtn = document.getElementById('search-btn');
const randomBtn = document.getElementById('random-btn');
const backBtn = document.getElementById('back-btn');
const page1 = document.getElementById('page1');
const page2 = document.getElementById('page2');
const searchInput = document.getElementById('search-input');
const resultsList = document.getElementById('results-list');

const apiKey = 'sk-XlRl69ebebedb2e1916725';

function showPlantPage() {
    page1.style.display = 'none';
    page2.style.display = 'block';
}

backBtn.addEventListener('click', () => {
    page2.style.display = 'none';
    page1.style.display = 'flex';
    resultsList.style.display = 'none';
    searchInput.value = '';
});


async function getPlantData(query, isRandom = false) { 
    const url = `https://perenual.com/api/species-list?key=${apiKey}&q=${query}`;
    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.data && data.data.length > 0) {
            if (isRandom) {
                updatePage(data.data[0]);
                showPlantPage();
                resultsList.style.display = 'none'; 
            } else {
                const topThree = data.data.slice(0, 3);
                displayPlantInfo(topThree);
            }
        } else {
            alert("No Plants Found! Try searching something else");
            resultsList.style.display = 'none';
        }
    } catch (error) {
        console.error("Error:", error);
    }
}

function displayPlantInfo(plants) {
    resultsList.innerHTML = '';
    resultsList.style.display = 'block';

    plants.forEach(plant => {
        const item = document.createElement('div');
        item.className = 'result-item';

        const sciName = plant.scientific_name ? plant.scientific_name[0] : "N/A";

        item.innerHTML = `${plant.common_name || "Unknown"} <span>${sciName}</span>`;

        item.addEventListener('click', () => {
            updatePage(plant);
            showPlantPage();
            resultsList.style.display = 'none'; 
        });
        resultsList.appendChild(item);
    });
}

function updatePage(plant) {
    const pName = plant.common_name || "Unknown";
    const sName = plant.scientific_name ? plant.scientific_name.join(', ') : "None";
    const oNames = (plant.other_name && plant.other_name.length > 0) ? plant.other_name.join(', ') : "None";

    document.getElementById('plant-name').innerText = pName
    document.getElementById('sci-name').innerText = sName;
    document.getElementById('other-names').innerText = oNames;

    const indoorElem = document.getElementById('indoor');
    indoorElem.innerText = plant.indoor ? "Indoor" : "Outdoor";

    const plantImg = document.querySelector('.img-side img');
    if (plant.default_image && plant.default_image.regular_url) {
        plantImg.src = plant.default_image.regular_url;
    } else {
        plantImg.src = 'plnt.png';
    }
}

searchBtn.addEventListener('click', () => {
    const query = searchInput.value.trim();
    if (query !== "") getPlantData(query);
});

searchInput.addEventListener('keyup', (event) => {
    if (event.key === 'Enter') searchBtn.click();
});


const randomPlants =["Monstera", "Snake Plant", "Peace Lily", "Lavender", "Aloe Vera", "Spider Plant",
     "Jade Plant", "Cactus", "Rose", "Sunflower", "Orchid", "Fern", "Pothos", "Bonsai"];

randomBtn.addEventListener('click', () => {
    const randomIndex = Math.floor(Math.random() * randomPlants.length);
    const selectedPlant = randomPlants[randomIndex];
    getPlantData(selectedPlant, true); 
});

const colorButtons = [searchBtn, randomBtn];
colorButtons.forEach(btn => {
    btn.addEventListener('mouseover', () => btn.classList.add('js-mouseOver'));
    btn.addEventListener('mouseout', () => btn.classList.remove('js-mouseOver'));
});


backBtn.addEventListener('mouseover', () => {
    backBtn.classList.add('back');
});

backBtn.addEventListener('mouseout', () => {
    backBtn.classList.remove('back');
});