// server.js
const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const port = 3000;

// Configuration de la base de données SQLite
const db = new sqlite3.Database('./palettes.db', (err) => {
    if (err) {
        console.error("Erreur de connexion à la base de données :", err.message);
    } else {
        console.log('Connecté à la base de données SQLite (palettes.db).');
    }
});

// Création de la table pour le catalogue de palettes
db.run(`CREATE TABLE IF NOT EXISTS palettes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nom TEXT NOT EXISTS,
    dimensions TEXT,
    description TEXT,
    prix_indicatif TEXT
)`, (err) => {
    // Corriger la syntaxe de la requête si besoin : "CREATE TABLE IF NOT EXISTS" suffit
});

// Réécriture propre de la table
db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS palettes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nom TEXT,
        dimensions TEXT,
        description TEXT,
        prix_indicatif TEXT
    )`);
});

// Middlewares
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// --- ROUTES API ---

// 1. Récupérer toutes les palettes (Front-office)
app.get('/api/palettes', (req, res) => {
    db.all("SELECT * FROM palettes", [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ palettes: rows });
    });
});

// 2. Ajouter une nouvelle palette (Back-office)
app.post('/api/palettes', (req, res) => {
    const { nom, dimensions, description, prix_indicatif } = req.body;
    db.run(`INSERT INTO palettes (nom, dimensions, description, prix_indicatif) VALUES (?, ?, ?, ?)`, 
        [nom, dimensions, description, prix_indicatif], function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ id: this.lastID, message: "Palette ajoutée avec succès !" });
    });
});

// 3. Supprimer une palette (Back-office)
app.delete('/api/palettes/:id', (req, res) => {
    db.run(`DELETE FROM palettes WHERE id = ?`, req.params.id, function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: "Palette supprimée avec succès !" });
    });
});

// Démarrage du serveur
app.listen(port, () => {
    console.log(`====================================================`);
    console.log(` Serveur démarré avec succès !`);
    console.log(` Vitrine en ligne : http://localhost:${port}`);
    console.log(` Administration   : http://localhost:${port}/admin.html`);
    console.log(`====================================================`);
});
