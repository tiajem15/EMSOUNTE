============================================================
       SITE VITRINE ET BACK-OFFICE - BOIS & PALETTES PRO
============================================================

Ce projet est une solution complète, légère et sur-mesure développée sans CMS.
Elle comprend un serveur Node.js/Express, une base de données embarquée SQLite,
une vitrine publique et une interface d'administration sécurisée.

--- STRUCTURE DU PROJET ARCHIVÉ ---
├── server.js            <- Code du serveur de l'API et connexion SQLite
├── package.json         <- Dépendances et scripts Node.js
├── README.txt           <- Guide d'utilisation (ce fichier)
└── public/
    ├── index.html       <- Site Vitrine grand public (Front-office)
    └── admin.html       <- Panel d'administration (Back-office)

--- PRÉ-REQUIS ---
Vous devez avoir installé Node.js sur votre machine (disponible sur https://nodejs.org).

--- COMMENT LANCER LE SITE EN 3 ÉTAPES ---

1. Décompressez l'archive ZIP dans un dossier sur votre ordinateur.
2. Ouvrez votre terminal (ou invite de commandes) dans ce dossier et installez les modules :
   
   npm install

3. Lancez le serveur local avec la commande suivante :
   
   npm start

--- ACCÈS AU SITE ---
Une fois le serveur démarré, ouvrez votre navigateur internet :
- Pour voir le site internet vitrine : http://localhost:3000
- Pour accéder au panneau de gestion : http://localhost:3000/admin.html

Note : La base de données 'palettes.db' se créera automatiquement au premier démarrage.
