let berita = [
{judul:"Sayur Sehat", kategori:"Makanan", gambar:"sayur.jpg"},
{judul:"Sarapan Bergizi", kategori:"Makanan", gambar:"sarapan.jpg"},
{judul:"Street Food Viral", kategori:"Makanan", gambar:"foods.jpg"},
{judul:"Dessert Kekinian", kategori:"Makanan", gambar:"dessert.jpg"},

{judul:"OOTD Fashion", kategori:"Fashion", gambar:"ootd.jpg"},
{judul:"Trend Hijab", kategori:"Fashion", gambar:"hijab.jpg"},
{judul:"Style Anak Muda", kategori:"Fashion", gambar:"style.jpg"},
{judul:"Mix Outfit", kategori:"Fashion", gambar:"mix.jpg"},

{judul:"Wisata Bali", kategori:"Traveling", gambar:"bali.jpg"},
{judul:"Gunung Indah", kategori:"Traveling", gambar:"gunung.jpg"},
{judul:"Pantai Eksotis", kategori:"Traveling", gambar:"pantai.jpg"},
{judul:"Liburan Hemat", kategori:"Traveling", gambar:"hemat.jpg"},

{judul:"Musik Pop", kategori:"Musik", gambar:"pop.jpg"},
{judul:"Band Indie", kategori:"Musik", gambar:"indie.jpg"},
{judul:"Lagu Trending", kategori:"Musik", gambar:"hindia.jpg"},
{judul:"Album Baru", kategori:"Musik", gambar:"album.jpg"},

{judul:"Konser Dunia", kategori:"Konser", gambar:"konser.jpg"},
{judul:"Festival Musik", kategori:"Konser", gambar:"festival.jpg"},
{judul:"Live Event", kategori:"Konser", gambar:"live.jpg"},
{judul:"Konser Artis", kategori:"Konser", gambar:"artis.jpg"}
];

function tampilBerita(data = berita) {
    let container = document.getElementById("newsContainer");
    let list = document.getElementById("newsList");

    container.innerHTML = "";
    list.innerHTML = "";

    data.forEach((item, index) => {
        container.innerHTML += `
        <div class="card">
            <div class="card-inner">
                <img src="${item.gambar}">
                <div class="content">
                    <h3>${item.judul}</h3>
                    <p>${item.kategori}</p>
                </div>
            </div>
        </div>
        `;

        list.innerHTML += `
        <li>${item.judul} 
        <button onclick="hapusBerita(${index})">Hapus</button></li>`;
    });
}

/* FILTER */
function filterBerita(kategori) {
    if (kategori === "Semua") {
        tampilBerita();
    } else {
        let hasil = berita.filter(b => b.kategori === kategori);
        tampilBerita(hasil);
    }
}

/* TAMBAH */
document.getElementById("formBerita").addEventListener("submit", function(e){
    e.preventDefault();

    let judul = document.getElementById("judul").value;
    let kategori = document.getElementById("kategori").value;
    let gambar = document.getElementById("gambar").value;

    if(judul === "" || kategori === "" || gambar === ""){
        document.getElementById("error").innerText = "Harus diisi semua!";
        return;
    }

    berita.push({judul, kategori, gambar});
    document.getElementById("formBerita").reset();
    tampilBerita();
});

/* HAPUS */
function hapusBerita(index){
    berita.splice(index,1);
    tampilBerita();
}

tampilBerita();