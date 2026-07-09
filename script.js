const dataKamar = {
  standar: {
    gambar: "https://images.tokopedia.net/blog-tokopedia-com/uploads/2020/02/feature-image-sumber-gambar-Pixabay-13.jpg",
    judul: "Kamar Standar",
    deskripsi: "Kamar nyaman dengan fasilitas dasar: tempat tidur single/double, AC, TV, dan kamar mandi dalam. Cocok untuk perjalanan singkat dengan harga terjangkau."
  },
  deluxe: {
    gambar: "https://backend.parador-hotels.com/wp-content/uploads/2023/04/Deluxe-Room-Artinya-Apa.jpg",
    judul: "Kamar Deluxe",
    deskripsi: "Kamar luas dengan desain modern: tempat tidur king size, sofa, meja kerja, minibar, dan pemandangan kota. Pengalaman menginap yang lebih mewah."
  },
  exclusive: {
    gambar: "https://images.trvl-media.com/lodging/21000000/20360000/20357000/20356957/808a8b98.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill",
    judul: "Kamar Exclusive",
    deskripsi: "Suite eksklusif dengan ruang tamu terpisah, jacuzzi pribadi, layanan butler 24 jam, dan pemandangan panorama. Kemewahan terbaik untuk tamu istimewa."
  }
};

// Gambar & teks default (sebelum memilih kamar)
const defaultData = {
  gambar: "https://images.tokopedia.net/blog-tokopedia-com/uploads/2020/02/feature-image-sumber-gambar-Pixabay-13.jpg",
  judul: "Pilih kamar terlebih dahulu",
  deskripsi: "Setelah Anda memilih jenis kamar, gambar dan deskripsi kamar akan tampil di sini."
};

const selectKamar = document.getElementById("room");
const imgKamar    = document.getElementById("roomImage");
const judulKamar  = document.getElementById("roomTitle");
const descKamar   = document.getElementById("roomDesc");

function updatePreviewKamar() {
  const pilihan = selectKamar.value;

  if (pilihan && dataKamar[pilihan]) {
    const kamar = dataKamar[pilihan];
    imgKamar.src        = kamar.gambar;
    imgKamar.alt        = kamar.judul;
    judulKamar.textContent = kamar.judul;
    descKamar.textContent  = kamar.deskripsi;
  } else 
    imgKamar.src        = defaultData.gambar;
    imgKamar.alt        = "Preview Kamar";
    judulKamar.textContent = defaultData.judul;
    descKamar.textContent  = defaultData.deskripsi;
}

selectKamar.addEventListener("change", updatePreviewKamar);
// ============================
// DATA LOGIN
// ============================

const akun = [
    {
        username: "admin",
        password: "admin123",
        role: "admin"
    },
    {
        username: "pengguna",
        password: "user123",
        role: "pengguna"
    },
    {
        username: "internal",
        password: "internal123",
        role: "internal"
    }
];

// ============================
// LOGIN
// ============================

const form = document.getElementById("loginForm");

if(form){

    form.addEventListener("submit", function(e){

        e.preventDefault();

        const username = document.getElementById("username").value.trim();
        const password = document.getElementById("password").value.trim();

        const user = akun.find(function(data){

            return data.username === username &&
                   data.password === password;

        });

        if(user){

            localStorage.setItem("login","true");
            localStorage.setItem("role",user.role);
            localStorage.setItem("username",user.username);

            alert("Login berhasil sebagai " + user.role);

            window.location.href="index.html";

        }else{

            alert("Username atau Password salah!");

        }

    });

}