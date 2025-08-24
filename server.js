const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { nanoid } = require('nanoid');

const app = express();
const PORT = 3000;

// Serve static frontend
app.use(express.static('public'));

// Create uploads folder if it doesn't exist
if (!fs.existsSync('uploads')) fs.mkdirSync('uploads');

// Configure Multer for uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, 'uploads/'),
    filename: (req, file, cb) => {
        const id = nanoid(6); // short id
        cb(null, `${id}_${file.originalname}`);
    }
});
const upload = multer({ storage: storage });

// Upload endpoint
app.post('/upload', upload.single('file'), (req, res) => {
    if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
    const fileId = req.file.filename.split('_')[0];
    const shortLink = `${req.protocol}://${req.get('host')}/download/${fileId}AA`;
    res.json({ link: shortLink });
});

// Download endpoint
app.get('/download/:id', (req, res) => {
    const files = fs.readdirSync('uploads/');
    const file = files.find(f => f.startsWith(req.params.id.replace('AA', '')));
    if (!file) return res.status(404).send('File not found');
    res.download(path.join(__dirname, 'uploads', file));
});

// Start server
app.listen(PORT, () => console.log(`EZDownload running at http://localhost:${PORT}`));
