# TP Gestion de Stock (JavaScript) 📦

Ce projet est un exercice pratique (TP) réalisé en JavaScript pour manipuler des données de produits (gestion de stock). Il met en œuvre des opérations courantes de traitement de données et de logique asynchrone.

## 🚀 Fonctionnalités

Le script `main.js` exécute une série d'étapes (scénario) :

1.  **Importation de données** : Chargement d'une liste de produits depuis un module externe.
2.  **Affichage** : Listing des produits et extraction des noms.
3.  **Filtrage** : Identification des produits périmés via une fonction utilitaire de date.
4.  **Calculs** : Utilisation de `reduce` pour calculer la valeur totale du stock.
5.  **Tri et Recherche** : Filtrage des produits en "promo" et tri par prix croissant.
6.  **Simulation Asynchrone** : Ajout d'un nouveau produit avec un délai simulé (`async/await`).

## 📂 Structure du projet

Voici l'organisation des fichiers du dépôt :

```text
/tp-analyse-produits-js
│
├── data/
│   └── products.js     # Contient le tableau d'objets (export const PRODUCTS)
├── utils/
│   └── date.js         # Contient la fonction de vérification (export const isExpired)
├── services/           # Logique métier additionnelle
├── main.js             # Le script principal
├── package.json        # Configuration (type module)
└── README.md           # Documentation
