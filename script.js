const equipment = [
    { name: "Видеокамера", code: "V-31", category: "Видео", available: true, description: "Записывает видео на карту памяти." },
    { name: "Штатив", code: "V-42", category: "Видео", available: true, description: "Подставка для видеокамеры." },
    { name: "Рекордер", code: "A-24", category: "Звук", available: false, description: "Записывает звук на карту памяти." },
    { name: "Микрофон", code: "A-15", category: "Звук", available: true, description: "Записывает звук." },
    { name: "Осветитель", code: "L-10", category: "Свет", available: false, description: "Используется для освещения." }
];

const category = document.getElementById('category');
const available = document.getElementById('available');
const catalog = document.getElementById('catalog');
const names = document.getElementById('names');
const code = document.getElementById('code');
const result = document.getElementById('result');

let functionEquipment = equipment;

function showCatalog() {
    filteredEquipment = equipment.filter((item) => {
        const matchesCategory = category.value === 'Все категории' || item.category === category.value;
        const hasAvailable = !available.checked || item.available;
        return matchesCategory && hasAvailable;
    });
    catalog.innerHTML = '';
    if (filteredEquipment.length === 0) {
        catalog.textContent = 'Оборудование не найдено';
        return;
    }
    filteredEquipment.forEach((item) => {
        const div = document.createElement('div');
        div.className = 'item';
        const title = document.createElement('b');
        title.textContent = item.name;
        const info = document.createElement('p');
        info.textContent = item.code + ' — ' + item.category;
        const status = document.createElement('p');
        if (item.available) {
            status.textContent = 'В наличии';
            status.className = 'status';
        } else {
            status.textContent = 'Выдано';
            status.className = 'given';
        }
        div.appendChild(title);
        div.appendChild(info);
        div.appendChild(status);
        catalog.appendChild(div);
    });
    names.textContent = '';
}
function showNames() {
    const list = filteredEquipment.map((item) => item.name);
    if (list.length === 0) {
        names.textContent = 'Оборудование не найдено';
    } else {
        names.textContent = list.join(', ');
    }
}
function searchItem() {
    const searchCode = code.value;
    const item = equipment.find((item) => {
        return item.code.toLowerCase() === searchCode.toLowerCase();
    });
    if (item) {
        result.textContent = item.name + ' — ' + item.description;
    } else {
        result.textContent = 'Предмет с таким кодом не найден';
    }
}

category.addEventListener('change', showCatalog);
available.addEventListener('change', showCatalog);
document.getElementById('show-names').addEventListener('click', showNames);
document.getElementById('search').addEventListener('click', searchItem);
showCatalog();
