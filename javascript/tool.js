import * as data from '../data/buku.js';

export function cariIdBukuDgForm(){
    const layerPopupPinjaman = document.querySelector('.layer.pinjam');
    const judul = layerPopupPinjaman.querySelector('.judul').textContent;
    let judulMurni = "";
    let siapMembaca = false;
    let siapMembacaJudul = false;
    let id = 0;

    for(let i = 0; i < judul.length; i++){
        if(judul[i] == ':'){
            siapMembaca = true;
        }

        if(siapMembaca){
            if(judul[i] == ' '){
                siapMembacaJudul = true;
                continue;
            }
        }

        if(siapMembacaJudul){
            judulMurni += judul[i];
        }
    }

    id = data.buku.find(buku => judulMurni == buku.judul);
    id = id.id;

    return id;
}