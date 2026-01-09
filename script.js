function formatRupiah(angka) {
    return 'Rp ' + angka.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

function hitungGaji() {
    // Ambil nilai input
    const gajiPokokInput = document.getElementById('gajiPokok').value;
    const jamLemburInput = document.getElementById('jamLembur').value;
    
    // Konversi ke angka
    const gajiPokok = parseInt(gajiPokokInput.replace(/\./g, ''));
    const jamLembur = parseInt(jamLemburInput);
    
    // Hitung total gaji lembur
    const tarifLembur = 20000;
    const totalGajiLembur = jamLembur * tarifLembur;
    
    // Hitung gaji kotor
    const gajiKotor = gajiPokok + totalGajiLembur;
    
    // Hitung pajak berdasarkan gaji kotor
    let pajak = 0;
    if (gajiKotor < 5000000) {
        pajak = gajiKotor * 0.05;
    } else if (gajiKotor >= 5000000 && gajiKotor <= 10000000) {
        pajak = gajiKotor * 0.10;
    } else {
        pajak = gajiKotor * 0.15;
    }
    
    // Hitung gaji bersih
    const gajiBersih = gajiKotor - pajak;
    
    // Tampilkan hasil
    document.getElementById('outputGajiPokok').textContent = formatRupiah(gajiPokok);
    document.getElementById('outputGajiLembur').textContent = formatRupiah(totalGajiLembur);
    document.getElementById('outputGajiKotor').textContent = formatRupiah(gajiKotor);
    document.getElementById('outputPajak').textContent = formatRupiah(pajak);
    document.getElementById('outputGajiBersih').textContent = formatRupiah(gajiBersih);
}

// Hitung gaji saat halaman pertama kali dimuat
window.onload = function() {
    hitungGaji();
}