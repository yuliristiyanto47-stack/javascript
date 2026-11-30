// Mengambil elemen dari HTML berdasarkan ID
const btnSapa = document.getElementById("btnSapa");
const btnUbahTeks = document.getElementById("btnUbahTeks");
const btnTema = document.getElementById("btnTema");
const deskripsi = document.getElementById("deskripsi");
const pesanOutput = document.getElementById("pesanOutput");

// 1. Fungsi Interaksi Input & Output (Menyapa Pengguna)
btnSapa.addEventListener("click", function () {
    const namaPengunjung = prompt("Halo! Siapa nama Anda?");
    if (namaPengunjung) {
        pesanOutput.textContent = `Selamat datang, ${namaPengunjung}! Salam kenal dari Bapak Yuli Ristiyanto.`;
    }
});

// 2. Fungsi Manipulasi Teks HTML (Toggle Deskripsi Singkat & Detail)
let isDetail = false;
btnUbahTeks.addEventListener("click", function () {
    if (!isDetail) {
        deskripsi.textContent = "Mengajar di jurusan Pengembangan Perangkat Lunak dan Gim (PPLG) SMK Negeri 1 Bulukerto. Membimbing siswa dalam HTML, CSS, JavaScript, PHP, Java, serta jaringan komputer.";
        btnUbahTeks.textContent = "Tampilkan Ringkas";
        isDetail = true;
    } else {
        deskripsi.textContent = "Saya adalah tenaga pendidik di bidang Informatika dan Rekayasa Perangkat Lunak yang berfokus pada pembelajaran pemrograman dasar dan pengembangan web.";
        btnUbahTeks.textContent = "Tampilkan Info Detail";
        isDetail = false;
    }
});

// 3. Fungsi Manipulasi Kelas CSS (Dark Mode / Light Mode)
btnTema.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");
    
    if (document.body.classList.contains("dark-mode")) {
        btnTema.textContent = "Mode Terang";
    } else {
        btnTema.textContent = "Mode Gelap";
    }
});