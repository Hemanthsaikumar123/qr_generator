import express from 'express';
import qr from 'qr-image';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import path from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const port = 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));
app.set('view engine', 'ejs');

// Routes
app.get('/', (req, res) => {
    res.render('index', { qrCode: null });
});

app.post('/generate', (req, res) => {
    const userInput = req.body.input;
    
    // Generate QR code
    const qr_svg = qr.imageSync(userInput, { type: 'png' });
    
    // Convert to base64 for displaying in browser
    const qrCodeImage = "data:image/png;base64," + Buffer.from(qr_svg).toString('base64');
    
    res.render('index', { qrCode: qrCodeImage });
});

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});