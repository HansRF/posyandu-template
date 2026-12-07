document.getElementById('form-pendaftaran').addEventListener('submit', function(event) {
    event.preventDefault();

    let nama = document.getElementById('nama').value;
    let usia = document.getElementById('usia').value;
    let alamat = document.getElementById('alamat').value;
    let jenisLayanan = document.getElementById('jenis-layanan').value;

    if (nama && usia && alamat) {
        let successMessage = `Pendaftaran berhasil!\nNama: ${nama}\nUsia: ${usia}\nAlamat: ${alamat}\nJenis Layanan: ${jenisLayanan}`;
        document.getElementById('pesan-sukses').innerText = successMessage;
        document.getElementById('form-pendaftaran').reset();
    } else {
        alert('Silakan isi semua data.');
    }
});
