const fs = require('fs');

// 1. İlkin sazlamalar (Default settings)
const initialSettings = {
    theme: "dark",
    language: "az",
    version: 1.0
};

// Məlumatın fayla yazılması funksiyası
function saveConfig(data) {
    fs.writeFileSync('config.json', JSON.stringify(data, null, 4));
    console.log("Sazlamalar config.json faylına uğurla yazıldı.");
}

// Proqram başladığında faylı oxumaq funksiyası
function loadConfig() {
    if (!fs.existsSync('config.json')) {
        saveConfig(initialSettings); // Fayl yoxdursa, ilkin sazlamalarla yarat
    }
    const rawData = fs.readFileSync('config.json');
    const config = JSON.parse(rawData);
    console.log("Proqram başladıldı. Cari sazlamalar:", config);
    return config;
}

// 2. İstifadəçiyə dili və ya mövzunu dəyişmək imkanı verən funksiya
function updateSetting(key, newValue) {
    let config = loadConfig();
    config[key] = newValue; // Dəyişiklik edilir
    saveConfig(config); // Yenidən JSON-a yazılır ki, yadda qalsın
    console.log(`YENİLƏNMƏ: ${key} parametri ${newValue} olaraq dəyişdirildi.`);
}

// TEST İCRA:
console.log("--- JSON ƏMƏLİYYATI BAŞLADI ---");
loadConfig(); // Oxuma və ekrana çıxarma
updateSetting("language", "en"); // Dili dəyişmək
updateSetting("theme", "light"); // Mövzunu dəyişmək