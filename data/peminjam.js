
export let peminjam = [];

export function upload(nama, nis, kelas, id){
    let template = {
        nama: "",
        nis: "",
        kelas: "",
        id: 0
    };
    template.nama = nama;
    template.nis = nis;
    template.kelas = kelas;
    template.id = id;
    peminjam.push(template);
}

export function saveDataPeminjam(){
    localStorage.setItem("dataPeminjam", JSON.stringify(peminjam));
}

export function setDataPeminjaman(dataJson){
    peminjam = dataJson;
}

export function hapusDataPeminjamDariKode(kode){
    peminjam = peminjam.filter(data => data.id !== kode);
}