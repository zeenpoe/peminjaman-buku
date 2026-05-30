
export function keluarkanPeringatanFmPeminjaman(pesan){
    const popupAlert = document.querySelector('.alert-fm-peminjaman');
    const bagianPesan = document.querySelector('.pesan-peringatan');
    bagianPesan.textContent = `⚠️ ${pesan}`;
    popupAlert.classList.add('open');
}

export function tutupPeringatanPeminjaman(){
    const popupAlert = document.querySelector('.alert-fm-peminjaman');
    popupAlert.classList.remove('open');
}