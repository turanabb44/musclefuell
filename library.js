const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./library.db');

db.serialize(() => {
    // Sütunları protein mehsullarina uygun saxlayiriq: id, mehsul_adi, brend, qiymet
    db.run("CREATE TABLE IF NOT EXISTS products (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, brand TEXT, price REAL)");

    // 2. CREATE (Yaratma) - Yeni mehsul elave etmek
    function addProduct(name, brand, price) {
        db.run("INSERT INTO products (name, brand, price) VALUES (?, ?, ?)", [name, brand, price], () => {
            console.log(`Mehsul elave edildi: ${name}`);
        });
    }

    // 3. READ (Oxuma) - GET Simulyasiyasi
    function getProducts() {
        db.all("SELECT * FROM products", [], (err, rows) => {
            console.log("\n[GET] Magazadaki Proteinlerin Siyahisi:");
            console.table(rows); 
        });
    }

    // 4. UPDATE (Yenilme) - Qiymet deyisikliyi
    function updateProductPrice(id, newPrice) {
        db.run("UPDATE products SET price = ? WHERE id = ?", [newPrice, id], () => {
            console.log(`${id} id-li mehsulun qiymeti yenilendi.`);
        });
    }

    // 5. DELETE (Silme) - Mehsulu bazadan cixarmaq
    function deleteProduct(id) {
        db.run("DELETE FROM products WHERE id = ?", [id], () => {
            console.log(`${id} id-li mehsul stokdan silindi.`);
        });
    }

    // Test ucun mehsullar:
    addProduct("Whey Protein 2kg", "Optimum Nutrition", 120.50);
    addProduct("Creatine Monohydrate", "MuscleTech", 45.00);
    addProduct("BCAA 300g", "Scivation Xtend", 65.00);

    setTimeout(() => {
        updateProductPrice(1, 115.00); // Endirim simulyasiyasi
        deleteProduct(3); // Bitmis mehsulun silinmesi
        getProducts();
    }, 1000);
});