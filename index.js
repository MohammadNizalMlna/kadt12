const express = require('express');
const app = express();

app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.send(`
        <h2>Kalkulator Sederhana</h2>
        <form method="POST" action="/hitung">
            <input type="number" name="a" placeholder="Angka pertama" required>
            <br><br>
            <input type="number" name="b" placeholder="Angka kedua" required>
            <br><br>

            <select name="op">
                <option value="tambah">Tambah (+)</option>
                <option value="kurang">Kurang (-)</option>
                <option value="kali">Kali (×)</option>
                <option value="bagi">Bagi (÷)</option>
            </select>
            <br><br>

            <button type="submit">Hitung</button>
        </form>
    `);
});

// Proses perhitungan
app.post('/hitung', (req, res) => {
    const a = parseFloat(req.body.a);
    const b = parseFloat(req.body.b);
    const op = req.body.op;

    let hasil;

    switch (op) {
        case 'tambah':
            hasil = a + b;
            break;
        case 'kurang':
            hasil = a - b;
            break;
        case 'kali':
            hasil = a * b;
            break;
        case 'bagi':
            if (b === 0) {
                return res.send('Tidak bisa dibagi nol <br><a href="/">Kembali</a>');
            }
            hasil = a / b;
            break;
        default:
            return res.send('Operasi tidak valid <br><a href="/">Kembali</a>');
    }

    res.send(`
        <h2>Hasil Perhitungan</h2>
        <p>Hasil: <b>${hasil}</b></p>
        <a href="/">Hitung lagi</a>
    `);
});

const PORT = process.env.PORT || 2150;
app.listen(PORT, () => {
    console.log(`Server berjalan di port ${PORT}`);
});
