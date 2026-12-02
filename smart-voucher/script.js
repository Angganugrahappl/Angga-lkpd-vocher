// ==========================================================
// PROYEK SMART VOUCHER - MINI ISP SEKOLAH (TEFA TKJ)
// ==========================================================

// 1. INPUT DATA TRANSAKSI (Menggunakan prompt)
const inputNama = prompt("Masukkan Nama Pelanggan (contoh:   budi santoso  ):");
const inputKelas = prompt("Masukkan Kelas Pelanggan (contoh: XI TKJ 1):");
const nomorUrut = prompt("Masukkan Nomor Urut Transaksi (contoh: 001):");
const inputJenisVoucher = prompt(
    "Pilih Jenis Voucher:\n" +
    "- Voucher 1 Jam (2000)\n" +
    "- Voucher 3 Jam (5000)\n" +
    "- Voucher 1 Hari (10000)\n" +
    "- Voucher 7 Hari (25000)\n" +
    "- Voucher 30 Hari (75000)\n\n" +
    "Ketik nama voucher (contoh: Voucher 1 Hari):"
);

// Konversi input angka dari string ke number menggunakan Number()
const hargaVoucher = Number(prompt("Masukkan Harga Satuan Voucher (angka saja, contoh: 10000):"));
const jumlahVoucher = Number(prompt("Masukkan Jumlah Voucher yang dibeli (contoh: 3):"));
const uangPembayaran = Number(prompt("Masukkan Uang Pembayaran Tunai (contoh: 50000):"));

// 2. MANIPULASI STRING & IDENTITAS TRANSAKSI
const namaBersih = inputNama.trim();                 // Menghapus spasi di awal & akhir
const namaKapital = namaBersih.toUpperCase();        // Mengubah nama menjadi HURUF KAPITAL
const jumlahKarakterNama = namaBersih.length;        // Menghitung jumlah karakter nama bersih
const kelasKapital = inputKelas.trim().toUpperCase();
const jenisVoucherKecil = inputJenisVoucher.trim().toLowerCase(); // Huruf kecil semua

// Penggabungan string untuk membuat kode transaksi (Contoh: SV-001)
const kodeTransaksi = "SV-" + nomorUrut.trim();

// Tanggal transaksi menggunakan objek Date bawaan JavaScript
const tanggalSekarang = new Date().toLocaleDateString("id-ID");

// 3. PERHITUNGAN ARITMATIKA
const biayaAdmin = 1000;
const persentaseDiskon = 5 / 100; // 5%

const subtotal = hargaVoucher * jumlahVoucher;
const diskon = subtotal * persentaseDiskon;
const totalPembayaran = subtotal - diskon + biayaAdmin;
const uangKembalian = uangPembayaran - totalPembayaran;

// 4. PENGECEKAN TIPE DATA (typeof)
const tipeNama = typeof namaKapital;
const tipeHarga = typeof hargaVoucher;
const tipeJumlah = typeof jumlahVoucher;

// 5. OUTPUT KE HALAMAN HTML (Manipulasi DOM)
document.getElementById("out-tanggal").textContent = "Tanggal: " + tanggalSekarang;
document.getElementById("out-kode").textContent = kodeTransaksi;
document.getElementById("out-nama").textContent = namaKapital;
document.getElementById("out-panjang").textContent = jumlahKarakterNama + " karakter";
document.getElementById("out-kelas").textContent = kelasKapital;

document.getElementById("out-jenis").textContent = jenisVoucherKecil;
document.getElementById("out-harga").textContent = "Rp" + hargaVoucher.toLocaleString("id-ID");
document.getElementById("out-jumlah").textContent = jumlahVoucher + " pcs";

document.getElementById("out-subtotal").textContent = "Rp" + subtotal.toLocaleString("id-ID");
document.getElementById("out-diskon").textContent = "- Rp" + diskon.toLocaleString("id-ID");
document.getElementById("out-admin").textContent = "Rp" + biayaAdmin.toLocaleString("id-ID");
document.getElementById("out-total").textContent = "Rp" + totalPembayaran.toLocaleString("id-ID");

document.getElementById("out-bayar").textContent = "Rp" + uangPembayaran.toLocaleString("id-ID");
document.getElementById("out-kembalian").textContent = "Rp" + uangKembalian.toLocaleString("id-ID");

document.getElementById("out-typeof").innerHTML =
    "<strong>PENGECEKAN TIPE DATA (typeof)</strong>" +
    "Nama: " + tipeNama + " | Harga: " + tipeHarga + " | Jumlah: " + tipeJumlah;

// 6. OUTPUT LAPORAN LENGKAP KE CONSOLE (Template Literal)
const laporanConsole = `
==========================================
       STRUK TRANSAKSI SMART VOUCHER
           MINI ISP TEFA TKJ
==========================================
Tanggal         : ${tanggalSekarang}
Kode Transaksi  : ${kodeTransaksi}
Nama Pelanggan  : ${namaKapital} (${jumlahKarakterNama} karakter)
Kelas           : ${kelasKapital}
------------------------------------------
Jenis Voucher   : ${jenisVoucherKecil}
Harga Satuan    : Rp${hargaVoucher}
Jumlah Beli     : ${jumlahVoucher}
------------------------------------------
Subtotal        : Rp${subtotal}
Diskon (5%)     : Rp${diskon}
Biaya Admin     : Rp${biayaAdmin}
TOTAL BAYAR     : Rp${totalPembayaran}
------------------------------------------
Uang Bayar      : Rp${uangPembayaran}
Uang Kembalian  : Rp${uangKembalian}
==========================================
[DEBUG TYPEOF] Nama: ${tipeNama}, Harga: ${tipeHarga}, Jumlah: ${tipeJumlah}
`;

console.log(laporanConsole);