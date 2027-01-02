
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Home page
app.get('/', (req, res) => {
    fs.readFile(path.join(__dirname, 'public', 'index.html'), 'utf8', (err, data) => {
        if (err) {
            return res.status(500).send('Error loading home page');
        }
        res.send(data);
    });
});

// About page
app.get('/about', (req, res) => {
    fs.readFile(path.join(__dirname, 'public', 'about.html'), 'utf8', (err, data) => {
        if (err) {
            return res.status(500).send('Error loading about page');
        }
        res.send(data);
    });
});

// Contact page
app.get('/contact', (req, res) => {
    fs.readFile(path.join(__dirname, 'public', 'contact.html'), 'utf8', (err, data) => {
        if (err) {
            return res.status(500).send('Error loading contact page');
        }
        res.send(data);
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).send('Page Not Found');
});

// Start server
app.listen(3000, () => {
    console.log('Server running on port 3000');
});
