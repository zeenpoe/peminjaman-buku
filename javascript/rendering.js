import * as data from '../data/buku.js';
import * as dataPeminjam from '../data/peminjam.js';

export function daftarBuku(){
    const main = document.querySelector('main');
    main.textContent = '';
    let rak = "";

    if(main.textContent == ''){
        rak = document.createElement('div');
        rak.classList.add('rak-buku');
    }else{
        main.textContent = "";
        rak = document.createElement('div');
        rak.classList.add('rak-buku');
    }

    data.buku.forEach((elemen)=>{
        if(!elemen.dipinjam){
            const elemenCard = createElementCard(elemen);
            rak.append(elemenCard);
        }

        main.append(rak);
    });
}

export function daftarBukuDipinjam(){
    const main = document.querySelector('main');
    main.textContent = '';
    let rak = "";
    
    if(main.textContent){
        rak = document.createElement('div');
        rak.classList.add('rak-buku');
    }else{
        main.textContent = "";
        rak = document.createElement('div');
        rak.classList.add('rak-buku');
    }
    
    data.buku.forEach((elemen)=>{
        if(elemen.dipinjam){
            let idBuku = elemen.id;

            dataPeminjam.peminjam.forEach(data => {
                if(data.id == idBuku){
                    const elemenCard = createElementCardForDaftarPinjaman(elemen, data);
                    rak.append(elemenCard);
                }
            });
        }
    
        main.append(rak);
    });

}

function createElementCard(data){
    const card = document.createElement('div');
    card.classList.add('card');

    const icon = document.createElement('img');
    icon.classList.add('icon-book');
    icon.src = data.cover;
    icon.alt = "icon";
    icon.srcset = "";

    const opsi = document.createElement('div');
    opsi.classList.add('opsi');

    const judul = document.createElement('p');
    judul.classList.add('judul-buku');
    judul.textContent = data.judul;

    const penulis = document.createElement('p');
    penulis.classList.add('penulis');
    penulis.textContent = `Penulis : ${data.penulis}`;

    const terbit = document.createElement('p');
    terbit.classList.add('tahun-rilis');
    terbit.textContent = `Rilis : ${data.terbit}`;

    const jenis = document.createElement('p');
    jenis.classList.add('jenis');
    jenis.classList.add(data.jenis);
    jenis.textContent = data.jenis;

    const kumpulanTombolCta = document.createElement('div');
    kumpulanTombolCta.classList.add('cta');

    const btnPinjam = document.createElement('button');
    btnPinjam.classList.add('btn-card');
    btnPinjam.classList.add('pinjam-btn');
    btnPinjam.textContent = "Pinjam";

    const btnBeli = document.createElement('button');
    btnBeli.classList.add('btn-card');
    btnBeli.classList.add('beli-btn');
    btnBeli.textContent = "Beli";

    kumpulanTombolCta.append(btnPinjam);
    kumpulanTombolCta.append(btnBeli);

    opsi.append(judul);
    opsi.append(penulis);
    opsi.append(terbit);
    opsi.append(jenis);
    opsi.append(kumpulanTombolCta);

    card.append(icon);
    card.append(opsi);

    return card;
}

function createElementCardForDaftarPinjaman(data, peminjam){
    const card = document.createElement('div');
    card.classList.add('card');

    const icon = document.createElement('img');
    icon.classList.add('icon-book');
    icon.src = data.cover;
    icon.alt = "icon";
    icon.srcset = "";

    const opsi = document.createElement('div');
    opsi.classList.add('opsi');

    const judul = document.createElement('p');
    judul.classList.add('judul-buku');
    judul.textContent = data.judul;

    const penulis = document.createElement('p');
    penulis.classList.add('peminjam');
    penulis.textContent = `Peminjam : ${peminjam.nama}`;

    const terbit = document.createElement('p');
    terbit.classList.add('nis-peminjam');
    terbit.textContent = `NIS : ${peminjam.nis}`;

    const jenis = document.createElement('p');
    jenis.classList.add('kelas-peminjam');
    jenis.textContent = `Kelas : ${peminjam.kelas}`;

    const kumpulanTombolCta = document.createElement('div');
    kumpulanTombolCta.classList.add('cta');

    const btnKembalikkan = document.createElement('button');
    btnKembalikkan.classList.add('btn-card');
    btnKembalikkan.classList.add('kembalikkan-btn');
    btnKembalikkan.textContent = "Kembalikkan";

    kumpulanTombolCta.append(btnKembalikkan);

    opsi.append(judul);
    opsi.append(penulis);
    opsi.append(terbit);
    opsi.append(jenis);
    opsi.append(kumpulanTombolCta);

    card.append(icon);
    card.append(opsi);

    return card;
}