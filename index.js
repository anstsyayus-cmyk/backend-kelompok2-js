const express = require('express');
const bcrypt = require('bcrypt');
const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/', (req, res) => {
    res.json({ message: 'Backend Express.js Kelompok 2 Aktif!' });
});

app.post('/api/register', async (req, res) => {
    try {
        const { username, password } = req.body;

        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);

        res.json({
            message: 'Registrasi berhasil!',
            username: username,
            password_setelah_di_hash: hashedPassword
        });
    } catch (error) {
        res.status(500).json({ error: 'Terjadi kesalahan pada server' });
    }
});

app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});