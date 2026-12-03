import {getDataFromPlanJS} from "./api.js";

const plantRegex = {
    name: /^[A-Za-zÀ-ÿ\s'-]{2,40}$/,
    category: /^[A-Za-zÀ-ÿ\s-]{2,30}$/,
    exposition: /^[A-Za-zÀ-ÿ0-9\s,/-]{2,40}$/,
    quantity: /^(0|[1-9][0-9]{0,5})$/,
    price: /^(0|[1-9][0-9]*)(\.[0-9]{1,2})?$/,
    imageUrl: /^(https?:\/\/)[\w.-]+(?:\.[\w\.-]+)+[\w\-._~:/?#[\]@!$&'()*+,;=]*$/i
};
let data;
async function init() {
    const data_from_localeStorage = JSON.parse(localStorage.getItem("plants"));
    if(data_from_localeStorage === null){
        data = await getDataFromPlanJS();
    } else {
        data = data_from_localeStorage
    }
}
init();
const plant_section = document.getElementById('plant_section');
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
                        <button data-id="${element.id}" data-action="edite" type="button" aria-label="Edit Aloe vera" class="hover:text-ink cursor-pointer">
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
const exposition_input = document.getElementById("Exposition");
const quantity_input = document.getElementById("Quantity");
const unit_price_input = document.getElementById("plant_unit_price");
const image_url_input = document.getElementById("channel_stream_url");
const save_btn_popup = document.getElementById("save_btn_popup");


save_btn_popup?.addEventListener("click", () => {
    const name = plant_name_input.value.trim();
    const category = plant_category_input.value.trim();
    const exposition = exposition_input.value.trim();
    const quantity = Number(quantity_input.value);
    const price = Number(unit_price_input.value);
    const image = image_url_input.value.trim() || "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=600&q=80";

    if(!plantRegex.name.test(name.trim())){
        document.getElementById("mame_error").textContent = "Enter a valid plant name (2–40 letters).";
        return
    }
    if(!plantRegex.category.test(category.trim())){
        document.getElementById("category_error").textContent = "Enter a valid category (2–30 letters).";
        return
    }
    if(!plantRegex.exposition.test(exposition.trim())){
        document.getElementById("Exposition_error").textContent = "Enter a valid exposition (2–40 characters).";
        return
    }
    if(!plantRegex.quantity.test(quantity.trim())){
        document.getElementById("Quantity_error").textContent = "Quantity must be a valid non-negative integer.";
        return
    }
    if(!plantRegex.price.test(price.trim())){
        document.getElementById("price_error").textContent = "Price must be a valid positive number (up to 2 decimals).";
        return
    }
    if (image.trim() !== "" && !plantRegex.imageUrl.test(image.trim())) {
        document.getElementById("URL_error").textContent = "Image URL must start with http:// or https://.";
        return
    }

    // if (!name || !category || !exposition || quantity < 0 || price < 0) {
    //     alert("Please fill in all required fields with valid values.");
    //     return;
    // }

    const newPlant = {
        id: Date.now(),
        name,
        category,
        exposition,
        quantity,
        price,
        image
    };

    data.push(newPlant);
    localStorage.setItem("plants", JSON.stringify(data));

    displayPlant(data);
    statique();

    plant_name_input.value = "";
    plant_category_input.value = "";
    exposition_input.value = "";
    quantity_input.value = "";
    unit_price_input.value = "";
    image_url_input.value = "";
    add_popup.classList.add("hidden");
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