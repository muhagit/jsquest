const mongoose = require("mongoose");
const Challenge = require("./models/Challenge");
require("dotenv").config();

const challenges = [
    {
        title: "Variabel Pertama",
        description: "Buatlah variabel bernama 'nama' dan isi dengan nilai 'Muhammad'. Kemudian cetak nama tersebut dengan console.log(nama).",
        defaultCode: "// Tulis kode di bawah ini\n",
        expectedOutput: "Muhammad",
        xp: 100,
        category: "Variables",
        difficulty: "Easy",
        completedBy: []
    },
    {
        title: "Deklarasi Variabel",
        description: "Buatlah variabel bernama 'kota' dan isi dengan nilai 'Yogyakarta'. Kemudian cetak menggunakan console.log(kota).",
        defaultCode: "// Buat variabel kota di bawah ini\n",
        expectedOutput: "Yogyakarta",
        xp: 100,
        category: "Variables",
        difficulty: "Easy",
        completedBy: []
    },
    {
        title: "Penjumlahan Sederhana",
        description: "Deklarasikan variabel 'a' bernilai 15 dan 'b' bernilai 25. Buatlah variabel 'hasil' yang menyimpan penjumlahan a + b, kemudian cetak hasil menggunakan console.log(hasil).",
        defaultCode: "let a = 15;\nlet b = 25;\n// Jumlahkan a dan b, simpan di variabel hasil, lalu cetak hasil\n",
        expectedOutput: "40",
        xp: 100,
        category: "Variables",
        difficulty: "Easy",
        completedBy: []
    },
    {
        title: "Ganjil Genap",
        description: "Diberikan angka num = 14. Buatlah struktur percabangan (if-else) untuk memeriksa angka tersebut. Jika genap, cetak 'Genap'. Jika ganjil, cetak 'Ganjil' menggunakan console.log.",
        defaultCode: "const num = 14;\n// Tulis logika percabangan di bawah ini\n",
        expectedOutput: "Genap",
        xp: 150,
        category: "Logic",
        difficulty: "Medium",
        completedBy: []
    },
    {
        title: "Konversi Nilai",
        description: "Diberikan skor ujian nilai = 82. Buatlah logika jika nilai >= 80 cetak 'A', jika nilai >= 70 dan kurang dari 80 cetak 'B', jika kurang dari 70 cetak 'C' menggunakan console.log.",
        defaultCode: "const nilai = 82;\n// Tulis logika Anda di bawah ini\n",
        expectedOutput: "A",
        xp: 150,
        category: "Logic",
        difficulty: "Medium",
        completedBy: []
    },
    {
        title: "Angka Satu Sampai Lima",
        description: "Gunakan perulangan for atau while untuk mencetak angka dari 1 sampai 5 (masing-masing angka di baris baru) menggunakan console.log.",
        defaultCode: "// Tulis perulangan Anda di bawah ini\n",
        expectedOutput: "1\n2\n3\n4\n5",
        xp: 100,
        category: "Loops",
        difficulty: "Easy",
        completedBy: []
    },
    {
        title: "Hitung Mundur",
        description: "Gunakan perulangan untuk mencetak angka mundur dari 5 sampai 1 menggunakan console.log.",
        defaultCode: "// Tulis perulangan mundur di bawah ini\n",
        expectedOutput: "5\n4\n3\n2\n1",
        xp: 150,
        category: "Loops",
        difficulty: "Medium",
        completedBy: []
    },
    {
        title: "Jumlahkan Angka dalam Array",
        description: "Diberikan array angka = [2, 4, 6, 8]. Hitunglah jumlah total seluruh elemen dalam array tersebut dan cetak hasilnya dengan console.log.",
        defaultCode: "const angka = [2, 4, 6, 8];\nlet total = 0;\n// Hitung total nilai di bawah ini\n",
        expectedOutput: "20",
        xp: 150,
        category: "Array",
        difficulty: "Medium",
        completedBy: []
    },
    {
        title: "Filter Array Genap",
        description: "Diberikan array data = [3, 7, 8, 12, 15, 18]. Buatlah array baru yang hanya berisi angka genap dari data tersebut, kemudian cetak array baru itu menggunakan console.log(hasil).",
        defaultCode: "const data = [3, 7, 8, 12, 15, 18];\n// Filter angka genap, simpan di variabel hasil, lalu cetak hasil\n",
        expectedOutput: "[8,12,18]",
        xp: 200,
        category: "Array",
        difficulty: "Hard",
        completedBy: []
    },
    {
        title: "Akses Properti Objek",
        description: "Diberikan objek mahasiswa = { nama: 'Budi', umur: 21, jurusan: 'Informatika' }. Cetaklah kalimat 'Budi kuliah di Informatika' menggunakan properti dari objek tersebut dengan console.log.",
        defaultCode: "const mahasiswa = { nama: 'Budi', umur: 21, jurusan: 'Informatika' };\n// Cetak kalimat sesuai instruksi menggunakan properti objek mahasiswa\n",
        expectedOutput: "Budi kuliah di Informatika",
        xp: 150,
        category: "Object",
        difficulty: "Medium",
        completedBy: []
    },
    {
        title: "Fungsi Kuadrat",
        description: "Buatlah sebuah fungsi bernama kuadrat yang menerima satu parameter angka dan mengembalikan nilai kuadrat dari angka tersebut. Panggil fungsi tersebut dengan argumen 9 dan cetak hasilnya dengan console.log.",
        defaultCode: "// Definisikan fungsi kuadrat di bawah ini\n",
        expectedOutput: "81",
        xp: 150,
        category: "Function",
        difficulty: "Medium",
        completedBy: []
    },
    {
        title: "Fungsi Faktorial",
        description: "Buatlah fungsi faktorial untuk menghitung nilai faktorial dari parameter yang diberikan. Panggil fungsi tersebut dengan nilai 5 dan cetak hasilnya dengan console.log.",
        defaultCode: "// Buat fungsi faktorial di bawah ini\n",
        expectedOutput: "120",
        xp: 200,
        category: "Function",
        difficulty: "Hard",
        completedBy: []
    }
];

mongoose
    .connect(process.env.MONGO_URI)
    .then(async () => {
        console.log("Menghubungkan ke DB untuk seeding tantangan...");
        await Challenge.deleteMany(); // Bersihkan database
        await Challenge.insertMany(challenges);
        console.log("Tantangan/Quest berhasil dimasukkan! 🎮");
        process.exit(0);
    })
    .catch((err) => {
        console.error("Error:", err);
        process.exit(1);
    });
