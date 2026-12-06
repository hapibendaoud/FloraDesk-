import {getDataFromPlanJS, getWeather} from "./api.js";
// import { showSkeleton } from "./loading.js";

const plantRegex = {
    name: /^[A-Za-zÀ-ÿ\s'-]{2,40}$/,
    category: /^[A-Za-zÀ-ÿ\s-]{2,30}$/,
    quantity: /^(0|[1-9][0-9]{0,5})$/,
    price: /^(0|[1-9][0-9]*)(\.[0-9]{1,2})?$/,
    imageUrl: /^(https?:\/\/)[\w.-]+(?:\.[\w\.-]+)+[\w\-._~:/?#[\]@!$&'()*+,;=]*$/i
};
let data;
updateHeaderDate();
async function init() {
    // showSkeleton(8);
    const data_from_localeStorage = JSON.parse(localStorage.getItem("plants"));
    if(data_from_localeStorage === null){
        data = await getDataFromPlanJS();
    } else {
        data = data_from_localeStorage
    }
}
init();
export const plant_section = document.getElementById('plant_section');
const plant_references = document.getElementById('plant_references');
const Units_in_stock = document.getElementById('Units_in_stock');
const Inventory_value = document.getElementById('Inventory_value');
const low_stock = document.getElementById('low_stock');
const plant_inventory = document.getElementById('plant_inventory');
function statique(){
    const units_in_plants = data.reduce((total, plant)=> total + plant.quantity, 0);
    Units_in_stock.textContent = units_in_plants;
    const Inventory_value_in_stock = data.reduce((total, plant)=> total + plant.quantity*plant.price, 0);
    Inventory_value.textContent = Inventory_value_in_stock;
    let low_stok_num = data.filter(item=> item.quantity<=5);
    low_stock.textContent = low_stok_num.length;
    plant_inventory.textContent = data.length;
    plant_references.textContent = data.length;
}
statique()

displayPlant(data);
function displayPlant(plant){
    plant_section.innerHTML = '';
    plant.forEach(element => {
        const articale = document.createElement("article");
        articale.classList = "card bg-white rounded-2xl overflow-hidden flex flex-col";
        articale.dataset.id = element.id;
        articale.innerHTML = `
            <div class="relative h-48 bg-[#e6ebe8]">
                <img src="${element.image}" alt="Aloe vera" class="w-full h-full object-cover">
            </div>
            <div class="p-5 flex-1 flex flex-col">
                <div class="flex items-start justify-between gap-2">
                    <div>
                        <h3 class="font-semibold text-base leading-snug">${element.name}</h3>
                        <p class="muted italic text-xs mt-0.5">${element.category}</p>
                    </div>
                    <span class="inline-flex items-center gap-1.5 text-xs font-semibold mt-0.5 ${element.quantity<=5?`text-[#e0502a]`:``}">
                    <span class="w-1.5 h-1.5 rounded-full ${element.quantity<=5?`bg-[#e0502a]`:``}" ></span>${element.quantity}</span>
                </div>
                <div class="border-t border-(--line) my-4"></div>
                <div class="flex items-center justify-between text-xs">
                    <span class="muted">${element.exposition}</span>
                    <span><strong class="font-semibold text-sm">${element.price} DH</strong><span class="muted">/ unit</span></span>
                </div>
                <div class="flex items-center justify-between mt-4 pt-1">
                    <span class="text-sm font-medium ${element.quantity<=5?`text-[#e0502a]`:``}">${element.quantity<=5?`Restock soon`:`in stock`}</span>
                    <div class="flex items-center gap-2.5 muted">
                        <button data-id="${element.id}" data-action="edite" type="button" aria-label="Edit Aloe vera" class="hover:text-[#ff0000] cursor-pointer">
                            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
                                stroke-linecap="round" stroke-linejoin="round">
                                <path d="M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
                            </svg>
                        </button>
                        <button data-id="${element.id}" data-action="remove" type="button" aria-label="Delete Aloe vera" class="hover:text-[#e0502a] cursor-pointer">
                            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
                                stroke-linecap="round" stroke-linejoin="round">
                                <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>`
        plant_section.append(articale);
    });
}
const edite_plant_name = document.getElementById("edite_plant_name");
const edite_plant_category = document.getElementById("edite_plant_category");
const edite_plant_Exposition = document.getElementById("edite_plant_Exposition");
const edite_plant_quantity = document.getElementById("edite_plant_quantity");
const edite_plant_price = document.getElementById("edite_plant_price");
const edite_plant_image_URL = document.getElementById("edite_plant_image_URL");
const save_edite_popup = document.getElementById("save_edite_popup");

let editingPlantId = null;
// open popup
const add_btn = document.getElementById("add_btn");
const close_popup_of_add = document.querySelectorAll(".close_popup_of_add");
add_btn.addEventListener("click", ()=>{
    document.getElementById("popup").classList.remove("hidden");
})
// close popup
close_popup_of_add?.forEach(item=>{
    item.addEventListener("click", ()=>{
        document.getElementById("popup").classList.add("hidden");
    })
})
const plant_name_input = document.getElementById("plant_name");
const plant_category_input = document.getElementById("plant_category");
const exposition_input = document.getElementById("plant_exposition");
const quantity_input = document.getElementById("Quantity");
const unit_price_input = document.getElementById("plant_unit_price");
const image_url_input = document.getElementById("plant_image_URL");
const save_btn_popup = document.getElementById("save_btn_popup");


save_btn_popup?.addEventListener("click", () => {
    const name = plant_name_input.value.trim();
    const category = plant_category_input.value.trim();
    const exposition = exposition_input.value.trim();
    const rawQuantity = quantity_input.value.trim();
    const rawPrice = unit_price_input.value.trim();
    const rawImage = image_url_input.value.trim();

    const nameError = document.getElementById("name_error");
    const categoryError = document.getElementById("category_error");
    const expositionError = document.getElementById("Exposition_error");
    const quantityError = document.getElementById("Quantity_error");
    const priceError = document.getElementById("price_error");
    const urlError = document.getElementById("URL_error");

    nameError.textContent = "";
    categoryError.textContent = "";
    expositionError.textContent = "";
    quantityError.textContent = "";
    priceError.textContent = "";
    urlError.textContent = "";

    let isValid = true;

    if (!plantRegex.name.test(name)) {
        nameError.textContent = "Enter a valid plant name (2–40 letters).";
        isValid = false;
    }

    if (!plantRegex.category.test(category)) {
        categoryError.textContent = "Enter a valid category (2–30 letters).";
        isValid = false;
    }

    if (exposition === "") {
        if (expositionError) {
            expositionError.textContent = "Please select an exposition.";
        }
        isValid = false;
    }

    if (!plantRegex.quantity.test(rawQuantity)) {
        quantityError.textContent = "Quantity must be a valid non-negative integer.";
        isValid = false;
    }

    if (!plantRegex.price.test(rawPrice)) {
        priceError.textContent = "Price must be a valid positive number (up to 2 decimals).";
        isValid = false;
    }

    if (rawImage !== "" && !plantRegex.imageUrl.test(rawImage)) {
        urlError.textContent = "Image URL must start with http:// or https://.";
        isValid = false;
    }

    if (!isValid) return;

    const newPlant = {
        id: Date.now(),
        name,
        category,
        exposition,
        quantity: Number(rawQuantity),
        price: Number(rawPrice),
        image: rawImage || "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=600&q=80"
    };

    data.unshift(newPlant);
    localStorage.setItem("plants", JSON.stringify(data));

    displayPlant(data);
    statique();

    plant_name_input.value = "";
    plant_category_input.value = "";
    exposition_input.value = "";
    quantity_input.value = "";
    unit_price_input.value = "";
    image_url_input.value = "";
    document.getElementById("popup").classList.add("hidden");
});
plant_section.addEventListener("click", (e) => {
    const button = e.target.closest('button');

    if (!button) {
        return;
    }

    if (button.dataset.action === "edite") {
        const card_id = button.dataset.id;
        const finded = data.find(item => String(item.id) === String(card_id));

        if (!finded) return;

        editingPlantId = card_id;
        document.getElementById("edite_popup").classList.remove("hidden");
        edite_plant_name.value = finded.name ?? "";
        edite_plant_category.value = finded.category ?? "";
        edite_plant_Exposition.value = finded.exposition ?? "";
        edite_plant_quantity.value = finded.quantity ?? "";
        edite_plant_price.value = finded.price ?? "";
        edite_plant_image_URL.value = finded.image ?? "";
    }

    if (button.dataset.action === "remove") {
        if (confirm("Are you sure you wanna Delete the Plant?")) {
            const card_id = button.dataset.id;
            const finded = data.find(item => String(item.id) === String(card_id));
            const index = data.findIndex(item => item === finded);
            if (index !== -1) {
                data.splice(index, 1);
                localStorage.setItem("plants", JSON.stringify(data));
                displayPlant(data);
                statique();
            }
        }
    }
});

save_edite_popup?.addEventListener("click", () => {
    if (!editingPlantId) return;

    const index = data.findIndex(item => String(item.id) === String(editingPlantId));
    if (index === -1) return;

    data[index].name = edite_plant_name.value;
    data[index].category = edite_plant_category.value;
    data[index].exposition = edite_plant_Exposition.value;
    data[index].quantity = Number(edite_plant_quantity.value);
    data[index].price = Number(edite_plant_price.value);
    data[index].image = edite_plant_image_URL.value;

    localStorage.setItem("plants", JSON.stringify(data));
    displayPlant(data);
    statique();
    document.getElementById("edite_popup").classList.add("hidden");
    editingPlantId = null;
});
document.querySelectorAll(".close_edite_popup")?.forEach(item=>{
    item.addEventListener("click", (e)=>{
        document.getElementById("edite_popup").classList.add("hidden");
    })
})

const weatherForm = document.getElementById("Weather_form");
const weatherCity = document.getElementById("Weather_city");
const weatherInput = document.getElementById("Weather_input");
const temperatureEl = document.getElementById("temperature_2m");
const windSpeedEl = document.getElementById("wind_speed_10m");
const precipitationEl = document.getElementById("precipitation");
const Weather_icon = document.getElementById("Weather_icon");
displayWeather();

weatherForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const searchedCity = weatherInput.value.trim();
    if (!searchedCity) return;

    await displayWeather(searchedCity);
});

async function displayWeather(searchedCity = null) {
    let cityName;
    const savedCity = JSON.parse(localStorage.getItem("lastCity"));

    if (searchedCity) {
        cityName = searchedCity;
    } else if (savedCity) {
        cityName = savedCity;
        weatherInput.value = savedCity;
    } else {
        cityName = weatherInput.value.trim();
    }

    if (!cityName) return;

    try {
        const weather = await getWeather(cityName);
        // console.log(weather);

        localStorage.setItem("lastCity", JSON.stringify(cityName));

        weatherCity.textContent = weather.city;
        temperatureEl.textContent = `${Math.round(weather.current.temperature_2m)}°`;
        windSpeedEl.textContent = weather.current.wind_speed_10m;
        precipitationEl.textContent = weather.current.precipitation;

        const weather_code = weather.current.weather_code;
        let the_weather_is;

        if (weather_code === 0) {
            the_weather_is = "Clear skies | | Sunny";
            Weather_icon.innerHTML = `
            <svg class="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                stroke-width="1.5" stroke-linecap="round">
                <circle cx="12" cy="12" r="4" />
                <path
                    d="M12 2v2.500M12 19.500V22M4.900 4.900l1.800 1.800M17.300 17.300l1.800 1.800M2 12h2.500M19.500 12H22M4.900 19.100l1.800-1.800M17.300 6.700l1.800-1.800" />
            </svg>`;
        } else if (weather_code === 1 || weather_code === 2) {
            the_weather_is = "Partly cloudy";
            Weather_icon.innerHTML = `
            <svg class="w-10 h-10" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><!-- Uploaded to: SVG Repo, www.svgrepo.com, Generator: SVG Repo Mixer Tools --> <path d="M22 16.3529C22 19.4717 19.4416 22 16.2857 22H11M14.381 11.0272C14.9767 10.8191 15.6178 10.7059 16.2857 10.7059C16.9404 10.7059 17.5693 10.8147 18.1551 11.015M7.11616 13.6089C6.8475 13.5567 6.56983 13.5294 6.28571 13.5294C3.91878 13.5294 2 15.4256 2 17.7647C2 20.1038 3.91878 22 6.28571 22H7M7.11616 13.6089C6.88706 12.9978 6.7619 12.3369 6.7619 11.6471C6.7619 8.52827 9.32028 6 12.4762 6C15.4159 6 17.8371 8.19371 18.1551 11.015M7.11616 13.6089C7.68059 13.7184 8.20528 13.9374 8.66667 14.2426M18.1551 11.015C18.8381 11.2485 19.4623 11.6065 20 12.0614" stroke="#1C274C" stroke-width="1.5" stroke-linecap="round"></path> <path d="M8 4.5C6.067 4.5 4.5 6.067 4.5 8C4.5 9.3962 5.31753 10.6015 6.5 11.1632M8 4.5C8.74362 4.5 9.43308 4.73191 10 5.12734M8 4.5C7.25638 4.5 6.56692 4.73191 6 5.12734M8 4.5C8.95365 4.5 9.81822 4.88141 10.4495 5.5M8 4.5C7.04635 4.5 6.18178 4.88141 5.55051 5.5M8 4.5C9.27316 4.5 10.3876 5.17979 11 6.19621" stroke="#1C274C" stroke-width="1.5"></path> <path d="M7.5 2V2.5" stroke="#1C274C" stroke-width="1.5" stroke-linecap="round"></path> <path d="M2.5 7.5L2 7.5" stroke="#1C274C" stroke-width="1.5" stroke-linecap="round"></path> <path d="M11.3887 3.61133L11.1726 3.82739" stroke="#1C274C" stroke-width="1.5" stroke-linecap="round"></path> <path d="M3.82715 11.1729L3.61109 11.3889" stroke="#1C274C" stroke-width="1.5" stroke-linecap="round"></path> <path d="M3.82715 3.82715L3.61109 3.61109" stroke="#1C274C" stroke-width="1.5" stroke-linecap="round"></path> </g></svg>`;
        } else if (weather_code === 3) {
            the_weather_is = "Cloudy";
            Weather_icon.innerHTML = `
            <svg class="w-10 h-10" viewBox="-0.72 -0.72 25.44 25.44" fill="none" xmlns="http://www.w3.org/2000/svg">
                <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                <g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g>
                <g id="SVGRepo_iconCarrier">
                    <!-- Uploaded to: SVG Repo, www.svgrepo.com, Generator: SVG Repo Mixer Tools -->
                    <path
                        d="M22 13.3529C22 16.0599 20.0726 18.3221 17.5 18.8722M6.28571 19C3.91878 19 2 17.1038 2 14.7647C2 12.4256 3.91878 10.5294 6.28571 10.5294C6.56983 10.5294 6.8475 10.5567 7.11616 10.6089M14.381 8.02721C14.9767 7.81911 15.6178 7.70588 16.2857 7.70588C16.9404 7.70588 17.5693 7.81468 18.1551 8.01498M7.11616 10.6089C6.88706 9.9978 6.7619 9.33687 6.7619 8.64706C6.7619 5.52827 9.32028 3 12.4762 3C15.4159 3 17.8371 5.19371 18.1551 8.01498M7.11616 10.6089C7.68059 10.7184 8.20528 10.9374 8.66667 11.2426M18.1551 8.01498C18.8381 8.24853 19.4623 8.60648 20 9.06141"
                        stroke="#1C274C" stroke-width="1.5" stroke-linecap="round"></path>
                    <path d="M14 19H12L10 19" stroke="#1C274C" stroke-width="1.5"
                        stroke-linecap="round"></path>
                </g>
            </svg>`;
        } else if (weather_code === 45 || weather_code === 48) {
            the_weather_is = "Fog";
            Weather_icon.innerHTML = `<svg class="w-10 h-10" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><!-- Uploaded to: SVG Repo, www.svgrepo.com, Generator: SVG Repo Mixer Tools --> <path d="M15 19.0837C15 20.6946 13.6569 22.0004 12 22.0004C10.3431 22.0004 9 20.6946 9 19.0837C9 18.1718 9.96143 16.9838 10.7958 16.1245C11.4626 15.4377 12.5374 15.4377 13.2042 16.1245C14.0386 16.9838 15 18.1718 15 19.0837Z" stroke="#1C274C" stroke-width="1.5"></path> <path d="M22 13.3529C22 15.6958 20.5562 17.7055 18.5 18.5604M14.381 8.02721C14.9767 7.81911 15.6178 7.70588 16.2857 7.70588C16.9404 7.70588 17.5693 7.81468 18.1551 8.01498M7.11616 10.6089C6.8475 10.5567 6.56983 10.5294 6.28571 10.5294C3.91878 10.5294 2 12.4256 2 14.7647C2 16.6611 3.26124 18.2664 5 18.8061M7.11616 10.6089C6.88706 9.9978 6.7619 9.33687 6.7619 8.64706C6.7619 5.52827 9.32028 3 12.4762 3C15.4159 3 17.8371 5.19371 18.1551 8.01498M7.11616 10.6089C7.68059 10.7184 8.20528 10.9374 8.66667 11.2426M18.1551 8.01498C19.0446 8.31916 19.8345 8.83436 20.4633 9.5" stroke="#1C274C" stroke-width="1.5" stroke-linecap="round"></path> </g></svg>`;
        } else if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(weather_code)) {
            the_weather_is = "Rainy";
            Weather_icon.innerHTML = `<svg class="w-10 h-10" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><!-- Uploaded to: SVG Repo, www.svgrepo.com, Generator: SVG Repo Mixer Tools --> <path d="M22 13.3529C22 15.6958 20.5562 17.7055 18.5 18.5604M14.381 8.02721C14.9767 7.81911 15.6178 7.70588 16.2857 7.70588C16.9404 7.70588 17.5693 7.81468 18.1551 8.01498M7.11616 10.6089C6.8475 10.5567 6.56983 10.5294 6.28571 10.5294C3.91878 10.5294 2 12.4256 2 14.7647C2 16.6611 3.26124 18.2664 5 18.8061M7.11616 10.6089C6.88706 9.9978 6.7619 9.33687 6.7619 8.64706C6.7619 5.52827 9.32028 3 12.4762 3C15.4159 3 17.8371 5.19371 18.1551 8.01498M7.11616 10.6089C7.68059 10.7184 8.20528 10.9374 8.66667 11.2426M18.1551 8.01498C19.0446 8.31916 19.8345 8.83436 20.4633 9.5" stroke="#1C274C" stroke-width="1.5" stroke-linecap="round"></path> <path d="M11 20.3336C11 21.2541 10.3284 22.0002 9.5 22.0002C8.67157 22.0002 8 21.2541 8 20.3336C8 19.8287 8.45122 19.1758 8.85871 18.689C9.19832 18.2833 9.80168 18.2833 10.1413 18.689C10.5488 19.1758 11 19.8287 11 20.3336Z" stroke="#1C274C" stroke-width="1.5"></path> <path d="M16 20.3336C16 21.2541 15.3284 22.0002 14.5 22.0002C13.6716 22.0002 13 21.2541 13 20.3336C13 19.8287 13.4512 19.1758 13.8587 18.689C14.1983 18.2833 14.8017 18.2833 15.1413 18.689C15.5488 19.1758 16 19.8287 16 20.3336Z" stroke="#1C274C" stroke-width="1.5"></path> <path d="M13.5 15.3336C13.5 16.2541 12.8284 17.0002 12 17.0002C11.1716 17.0002 10.5 16.2541 10.5 15.3336C10.5 14.8287 10.9512 14.1758 11.3587 13.689C11.6983 13.2833 12.3017 13.2833 12.6413 13.689C13.0488 14.1758 13.5 14.8287 13.5 15.3336Z" stroke="#1C274C" stroke-width="1.5"></path> </g></svg>`;
        } else if ([95, 96, 99].includes(weather_code)) {
            the_weather_is = "Thunderstorm";
            Weather_icon.innerHTML = `<svg class="w-10 h-10" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><!-- Uploaded to: SVG Repo, www.svgrepo.com, Generator: SVG Repo Mixer Tools --> <path d="M22 13.3529C22 15.2939 21.0091 17.0061 19.5 18.0226M14.381 8.02721C14.9767 7.81911 15.6178 7.70588 16.2857 7.70588C16.9404 7.70588 17.5693 7.81468 18.1551 8.01498M7.11616 10.6089C6.8475 10.5567 6.56983 10.5294 6.28571 10.5294C3.91878 10.5294 2 12.4256 2 14.7647C2 16.0746 2.60178 17.2457 3.54704 18.0226M7.11616 10.6089C6.88706 9.9978 6.7619 9.33687 6.7619 8.64706C6.7619 5.52827 9.32028 3 12.4762 3C15.4159 3 17.8371 5.19371 18.1551 8.01498M7.11616 10.6089C7.68059 10.7184 8.20528 10.9374 8.66667 11.2426M18.1551 8.01498C19.0446 8.31916 19.8345 8.83436 20 9.06141" stroke="#1C274C" stroke-width="1.5" stroke-linecap="round"></path> <path d="M17 19L15 21" stroke="#1C274C" stroke-width="1.5" stroke-linecap="round"></path> <path d="M15 15.5L13 17.5" stroke="#1C274C" stroke-width="1.5" stroke-linecap="round"></path> <path d="M13 20L11 22" stroke="#1C274C" stroke-width="1.5" stroke-linecap="round"></path> <path d="M6 22.3849L10.2857 18.6926H6L10.2857 15" stroke="#1C274C" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path> </g></svg>`;
        } else {
            the_weather_is = "Mild conditions";
        }

        document.getElementById("weather_condition").textContent = the_weather_is;
    } catch (error) {
        console.error(error);
        weatherCity.textContent = "City not found";
    }
}
const search_input_plant = document.getElementById("search_input_plant");
const category_filter = document.getElementById("category-filter");
let currentFilter = '';
let categoryFilter = "";

search_input_plant.addEventListener("input", (e)=>{
    currentFilter = e.target.value.toLowerCase();
    // console.log(currentFilter);
    filter()
})
function filter(){
    const filtered = data.filter(item =>{
        return item.name.toLowerCase().includes(currentFilter);
    })
    plant_section.innerHTML = "";
    if (filtered.length === 0) {
        plant_section.textContent = "The Plants Not Found!! 404.";
    } else {
        displayPlant(filtered);
    }
}
function filterByCategory(){
    const filtered = data.filter(item =>{
        return item.category.toLowerCase().includes(categoryFilter);
    })
    plant_section.innerHTML = "";
    displayPlant(filtered);
}
category_filter.addEventListener("change", (e)=>{
    
    const category = e.target.value.toLowerCase();
    if(category === "all"){
        displayPlant(data);
    } else {
        categoryFilter = category;
        filterByCategory()
    }
})

const sort_by = document.getElementById("sort-by");
let sorted_data;

sort_by.addEventListener("change", (e)=>{

    const sort = e.target.value;

    if (sort === "name-AZ") {
        sorted_data = data.toSorted((a, b) => a.name.localeCompare(b.name));;
        displayPlant(sorted_data);
    } else if(sort === "name-ZA"){
        sorted_data = data.toSorted((a, b) => b.name.localeCompare(a.name));
        displayPlant(sorted_data);
    } else {
        displayPlant(data);
    }
})
function updateHeaderDate() {
    const now = new Date();
    
    const dayEl = document.getElementById("current_day");
    const dateEl = document.getElementById("current_date");

    const dayName = now.toLocaleDateString("en-US", { weekday: "short" }).toUpperCase();

    const monthAndDay = now.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric"
    });

    if (dayEl) dayEl.textContent = dayName;
    if (dateEl) dateEl.textContent = monthAndDay;
}

const low_stock_btn = document.getElementById("low_stock_btn")
low_stock_btn.addEventListener("click", (e)=>{
    const button = e.currentTarget;
    if(!button) return;
    
    const low_stock_filtered = data.filter(item => item.quantity <= 5);
    displayPlant(low_stock_filtered);
})