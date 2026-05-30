

export function clearFormPeminjaman(){
    const input = document.querySelectorAll('.inp-form');

    input.forEach(elemen => elemen.value = '');
}

export function closePopupPinjaman(layer, body){
    layer.classList.replace('open', 'close');
    body.classList.toggle('pause');
}

export function openAndRenderPopupPinjaman(dataBuku){
    // otomatis pause body biar nggak scroll
    const body = document.querySelector('body');
    body.classList.toggle('pause');

    const layer = document.querySelector('.layer.pinjam');
    if(layer.classList.contains('close')){
        layer.classList.replace('close', 'open');
    }else{
        layer.classList.replace('open', 'close');
    }

    const icon = layer.querySelector('.cover-buku');
    icon.src = dataBuku.cover;

    const judul = layer.querySelector('.judul');
    judul.textContent = `Judul : ${dataBuku.judul}`;

    const penulis = judul.nextElementSibling;
    penulis.textContent = `Penulis : ${dataBuku.penulis}`;

    const tglTerbit = penulis.nextElementSibling;
    tglTerbit.textContent = `Terbit : ${dataBuku.terbit}`;

    const jenis = tglTerbit.nextElementSibling;
    jenis.textContent = `Jenis : ${dataBuku.jenis}`;
}


// fungsi untuk membuka dan menutup popup sukses meminjam
export function openPopupSuccesfull(){
    const popupSukses = document.querySelector('.popup-sukses-meminjam');
    popupSukses.classList.add('open');
}
export function closePopupSuccesfull(){
    const popupSukses = document.querySelector('.popup-sukses-meminjam');
    popupSukses.classList.remove('open');
}