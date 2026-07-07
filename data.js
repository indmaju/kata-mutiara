/**
 * data.js
 * Pengganti "database" untuk versi statis (cocok untuk Netlify).
 * Data disimpan di localStorage browser masing-masing pengunjung.
 */

const STORAGE_KEY = 'kata_mutiara_data';

// Data awal (seed), sama seperti versi PHP/SQLite
const SEED_DATA = [
    { id: 1, quote: 'Hidup ini seperti pohon, semakin tinggi ia menjulang, semakin kencang pula angin yang menerpanya.', author: 'Anonim' },
    { id: 2, quote: 'Jangan tunggu kesempatan, ciptakanlah.', author: 'George Bernard Shaw' },
    { id: 3, quote: 'Kesuksesan adalah guru yang buruk, ia menggoda orang pintar untuk berpikir bahwa mereka tidak bisa gagal.', author: 'Bill Gates' },
    { id: 4, quote: 'Waktu yang kamu nikmati dengan sia-sia bukanlah waktu yang sia-sia.', author: 'John Lennon' },
    { id: 5, quote: 'Bermimpilah setinggi langit, karena jika engkau jatuh, engkau akan jatuh di antara bintang-bintang.', author: 'Ir. Soekarno' },
    { id: 6, quote: 'Hal terbaik yang bisa kamu lakukan untuk orang lain bukanlah membagikan kekayaanmu, melainkan mengungkapkan kekayaan mereka sendiri.', author: 'Benjamin Disraeli' },
];

/**
 * Ambil semua data. Jika belum ada data di localStorage,
 * isi dulu dengan SEED_DATA (mirip proses seeding di SQLite).
 */
function getQuotes() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_DATA));
        return [...SEED_DATA];
    }
    try {
        return JSON.parse(raw);
    } catch (e) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_DATA));
        return [...SEED_DATA];
    }
}

/** Simpan seluruh daftar kata mutiara */
function saveQuotes(quotes) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(quotes));
}

/** Tambah kata mutiara baru, return data terbaru */
function addQuote(quoteText, authorText) {
    const quotes = getQuotes();
    const newId = quotes.length > 0 ? Math.max(...quotes.map(q => q.id)) + 1 : 1;
    quotes.unshift({
        id: newId,
        quote: quoteText.trim(),
        author: authorText.trim() !== '' ? authorText.trim() : 'Anonim',
    });
    saveQuotes(quotes);
    return quotes;
}

/** Hapus kata mutiara berdasarkan id */
function deleteQuote(id) {
    let quotes = getQuotes();
    quotes = quotes.filter(q => q.id !== id);
    saveQuotes(quotes);
    return quotes;
}

/** Escape HTML sederhana supaya aman dari XSS saat render */
function escapeHTML(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}
