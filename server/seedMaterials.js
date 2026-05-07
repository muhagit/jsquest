const mongoose = require("mongoose");
const Material = require("./models/Material");
require("dotenv").config();

const materials = [
    {
        title: "Introduction to JavaScript",
        slug: "intro-to-js",
        order: 1,
        content: `### Apa itu JavaScript?
JavaScript adalah bahasa pemrograman yang digunakan untuk membuat website menjadi interaktif. Jika HTML adalah struktur dan CSS adalah gaya, maka **JavaScript adalah otaknya**.

**Mengapa belajar JavaScript?**
1. Digunakan oleh 98% website di dunia.
2. Bisa digunakan untuk Frontend, Backend, hingga Mobile App.
3. Komunitas yang sangat besar.

Contoh kode pertama Anda:
\`\`\`javascript
console.log("Halo, saya sedang belajar di JSQuest!");
\`\`\``,
    },
    {
        title: "Syntax & Rules",
        slug: "syntax-rules",
        order: 2,
        content: `### Aturan Dasar Penulisan
Sebelum mulai coding, kita harus tahu "tata krama" di JavaScript.

**1. Case Sensitive**
\`nama\` dan \`Nama\` adalah dua hal yang berbeda.

**2. Semicolon (Titik Koma)**
Digunakan untuk mengakhiri baris kode. Meskipun opsional di JS modern, sangat disarankan untuk pemula.
\`\`\`javascript
let pesan = "Halo";
\`\`\`

**3. Komentar**
Gunakan \`//\` untuk satu baris atau \`/* */\` untuk banyak baris. Ini tidak akan dieksekusi oleh komputer.`,
    },
    {
        title: "Variables (let, const, var)",
        slug: "variables",
        order: 3,
        content: `### Menyimpan Data dalam Variabel
Variabel adalah wadah untuk menyimpan nilai. Di JavaScript modern, kita menggunakan \`let\` dan \`const\`.

**1. let**
Gunakan jika nilainya akan berubah nantinya.
\`\`\`javascript
let skor = 10;
skor = 20; // Boleh
\`\`\`

**2. const (Constant)**
Gunakan jika nilainya tetap dan tidak akan pernah berubah.
\`\`\`javascript
const pi = 3.14;
\`\`\`

**3. var**
Cara lama (sebaiknya dihindari di JS modern).`,
    },
    {
        title: "Operators",
        slug: "operators",
        order: 4,
        content: `### Bermain dengan Operator
Operator digunakan untuk melakukan perhitungan atau perbandingan.

**Aritmatika:**
- \`+\` (Tambah)
- \`-\` (Kurang)
- \`*\` (Kali)
- \`/\` (Bagi)
- \`%\` (Sisa Bagi/Modulus)

**Perbandingan:**
- \`===\` (Sama dengan - disarankan pakai 3 sama dengan)
- \`!==\` (Tidak sama dengan)
- \`>\` (Lebih besar)
- \`<\` (Lebih kecil)`,
    },
    {
        title: "Logic: If Else",
        slug: "if-else",
        order: 5,
        content: `### Percabangan (Kondisi)
Komputer bisa membuat keputusan menggunakan \`if\` dan \`else\`.

\`\`\`javascript
let nilai = 80;

if (nilai >= 75) {
  console.log("Selamat, kamu lulus!");
} else {
  console.log("Coba lagi ya.");
}
\`\`\``,
    },
];

mongoose
    .connect(process.env.MONGO_URI)
    .then(async () => {
        console.log("Menghubungkan ke DB untuk seeding...");
        await Material.deleteMany(); // Hapus data lama agar tidak duplikat
        await Material.insertMany(materials);
        console.log("Data materi berhasil dimasukkan! 🌱");
        process.exit();
    })
    .catch((err) => console.log(err));
