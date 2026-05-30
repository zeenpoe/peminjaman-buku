import * as data from '../data/buku.js';
import * as dataPeminjam from '../data/peminjam.js';
import * as render from './rendering.js';
import * as popup from './popup.js';
import * as control from './alert.js';
import * as waktu from './time.js';
import * as alat from './tool.js';


const nav = document.querySelector('nav');
const main = document.querySelector('main');
const body = document.querySelector('body');
const kumpulanTombolMenu = nav.querySelectorAll('.menu');
const layerPinjaman = document.querySelector('.layer.pinjam');
const btnPengajuanPinjam = layerPinjaman.querySelector('.btn-pengajuan-pinjaman');
const btnLihatBuku = document.querySelector('#lihat-buku');
const btnDalamPinjaman = document.querySelector('#dalam-pinjaman');



// localStorage.removeItem("daftarBuku");
// localStorage.removeItem("dataPeminjam");
// auto ambil data sebelumnya, atau ambil savedata
let dataDaftarBuku = JSON.parse(localStorage.getItem("daftarBuku"));
let dataDaftarPeminjam = JSON.parse(localStorage.getItem("dataPeminjam"));

if(dataDaftarBuku){
    data.setDataBuku(dataDaftarBuku);
}

if(dataDaftarPeminjam){
    dataPeminjam.setDataPeminjaman(dataDaftarPeminjam);
}


// otomatis render lihat buku & set navigasi lihat buku aktif
render.daftarBuku();
kumpulanTombolMenu.forEach(
    (elemen)=>{
        if(elemen.textContent == "Lihat buku"){
            elemen.classList.add('active');
        }
    }
);



// kode untuk menghandle semua interaksi
nav.addEventListener('click', (e)=>{
    if(e.target.classList.contains('menu')){
        let elemenTarget = e.target;
        kumpulanTombolMenu.forEach((tombol)=>{
            if(tombol.textContent != elemenTarget.textContent && tombol.classList.contains('active')){
                tombol.classList.remove('active');
                elemenTarget.classList.add('active');
            }else if(tombol.textContent == elemenTarget.textContent && !tombol.classList.contains('active')){
                elemenTarget.classList.add('active');
            }
        });
    }
});

main.addEventListener('click', event=>{
    if(event.target.classList.contains('btn-card') && event.target.classList.contains('pinjam-btn')){
        const elemenCard = event.target.closest('.card');
        const judul = elemenCard.querySelector('.judul-buku');
        const dataBuku = data.buku.find(data => data.judul == judul.textContent);
        popup.openAndRenderPopupPinjaman(dataBuku);
    }else if(event.target.classList.contains('btn-card') && event.target.classList.contains('kembalikkan-btn')){
        let indukTombol = event.target.closest(".card");
        let judulBuku = indukTombol.querySelector('.judul-buku').textContent;
        let kodeBuku = 0;
        // mengubah status buku
        kodeBuku = data.ubahStatusBukuDanAmbilKode(judulBuku);
        dataPeminjam.hapusDataPeminjamDariKode(kodeBuku);

        data.saveDataListBuku();
        dataPeminjam.saveDataPeminjam();

        render.daftarBukuDipinjam();
    }
});


layerPinjaman.addEventListener('click', event=>{
    if (event.target.classList.contains('pinjam') && event.target.classList.contains('layer')){
        layerPinjaman.classList.replace("open", "close");
        body.classList.toggle('pause');
    }
});

btnPengajuanPinjam.addEventListener('click', event=>{
    const formNama = document.querySelector('#inp-nama');
    const formKelas = document.querySelector('#kelas');
    const formNis = document.querySelector('#nis');

    if(formNama.value == '' && formNis.value == '' && formKelas.value == ''){
        control.keluarkanPeringatanFmPeminjaman("nama dan nis kosong ! harus di isi");
        waktu.membeku(2000, control.tutupPeringatanPeminjaman);
    }else if(formNama.value == ''){
        control.keluarkanPeringatanFmPeminjaman("nama tidak boleh kosong !");
        waktu.membeku(2000, control.tutupPeringatanPeminjaman);
    }else if(formKelas.value == ''){
        control.keluarkanPeringatanFmPeminjaman("kelas tidak boleh kosong !");
        waktu.membeku(2000, control.tutupPeringatanPeminjaman);
    }else if(formNis.value == ''){
        control.keluarkanPeringatanFmPeminjaman("nis tidak boleh kosong !");
        waktu.membeku(2000, control.tutupPeringatanPeminjaman);
    }else{
        
        // upload data peminjam
        const id = alat.cariIdBukuDgForm();
        dataPeminjam.upload(formNama.value, formNis.value, formKelas.value, id);

        // mengatur data di buku, dan mengaturnya sudah di pinjam
        // setelah itu render ulang
        data.buku.forEach(data => {
            if(data.id == id){
                data.dipinjam = true;
            }
        });
        data.saveDataListBuku();
        dataPeminjam.saveDataPeminjam();

        render.daftarBuku();
        
        popup.closePopupPinjaman(layerPinjaman, body);
        popup.clearFormPeminjaman();

        popup.openPopupSuccesfull();
        waktu.membeku(500, ()=>{
            waktu.membeku(2000, popup.closePopupSuccesfull);
        });
    }
});

btnLihatBuku.addEventListener('click', function(){
    render.daftarBuku();
});
btnDalamPinjaman.addEventListener("click", ()=>{
    render.daftarBukuDipinjam();
});