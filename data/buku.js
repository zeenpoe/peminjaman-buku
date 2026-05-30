
export let buku = [
    {
        id: 1,
        judul: "Javascript",
        penulis: "Zeen poe",
        terbit: "27-5-2026",
        jenis: "non-fiksi",
        cover: "asset/buku-js.png",
        dipinjam: false
    },
    {
        id: 2,
        judul: "Hujan",
        penulis: "Tere Liye",
        terbit: "April 2024",
        jenis: "fiksi",
        cover: "asset/hujan.png",
        dipinjam: false
    },
    {
        id: 3,
        judul: "Sendiri",
        penulis: "Tere Liye",
        terbit: "September 2024",
        jenis: "fiksi",
        cover: "asset/sendiri.png",
        dipinjam: false
    },
    {
        id: 4,
        judul: "Madilog",
        penulis: "Tan Malaka",
        terbit: "September 2025",
        jenis: "non-fiksi",
        cover: "asset/madilog.png",
        dipinjam: false
    }
];

export function saveDataListBuku(){
    localStorage.setItem("daftarBuku", JSON.stringify(buku));
}

export function setDataBuku(dataJson){
    buku = dataJson;
}

export function ubahStatusBukuDanAmbilKode(judul){
    buku.forEach(data => {
        if(data.judul == judul){
            data.dipinjam = false;
            return data.id;
        }
    });
}