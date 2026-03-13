let produkToko = [
    { id: 1, nama: "Laptop", harga: 7000000, stok: 5 },
    { id: 2, nama: "Mouse", harga: 200000, stok: 10 },
    { id: 3, nama: "Keyboard", harga: 350000, stok: 7 }
];

function tambahProduk(nama, harga, stok) {
    let idBaru = produkToko.length + 1;

    let produkBaru = {
        id: idBaru,
        nama: nama,
        harga: harga,
        stok: stok
    };

    produkToko.push(produkBaru);
    
    console.log(`\n[INFO] Produk "${nama}" berhasil ditambahkan dengan ID ${idBaru}.`);
}

function hapusProduk(id) {
    let indexProduk = produkToko.findIndex(p => p.id === id);

    if (indexProduk !== -1) {
        produkToko.splice(indexProduk, 1);
        console.log(`[INFO] Produk dengan ID ${id} berhasil dihapus.`);
    } else {
        console.log(`[ERROR] Produk dengan ID ${id} tidak ditemukan.`);
    }
}

function tampilkanProduk() {
    console.log("\n========================================");
    console.log("       DAFTAR PRODUK TOKO ONLINE        ");
    console.log("========================================");
    
    if (produkToko.length === 0) {
        console.log("Stok produk kosong.");
    } else {
        produkToko.forEach((produk, index) => {
            console.log(`${index + 1}. ID: ${produk.id} | Nama: ${produk.nama} | Harga: Rp ${produk.harga.toLocaleString()} | Stok: ${produk.stok}`);
        });
    }
    console.log("========================================\n");
}


tampilkanProduk();

tambahProduk("Monitor", 1500000, 8);

tampilkanProduk();

hapusProduk(2);

tampilkanProduk();