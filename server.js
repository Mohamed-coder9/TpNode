require('dotenv').config();
const express = require('express');
const methodOverride = require('method-override');
const connectDB = require('./config/db');

const livreRoutes   = require('./routes/livreRoutes');
// const abonneRoutes  = require('./routes/abonneRoutes');
// const empruntRoutes = require('./routes/empruntRoutes');

const app = express();

// Connexion DB
connectDB();

// Middlewares
app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));
app.use(methodOverride('_method'));

// Routes
app.use('/livres',   livreRoutes);
// app.use('/abonnes',  abonneRoutes);
// app.use('/emprunts', empruntRoutes);

// Page d'accueil
app.get('/', (req, res) => {
    res.render('index');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
