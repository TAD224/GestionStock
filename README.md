# Gestion_stock

Application mobile de gestion de stock de produits, développée avec React Native (Expo).
Dépôt : https://github.com/TAD224/GestionStock
Projet de Licence 4 Génie logiciel, UNC : Exercice 10, « Application de gestion des stocks de produits ».

## Membres du groupe

- Abdoulaye Diallo
- Fatoumata Koumba Diallo

## Lancer l'application

Prérequis : Node.js (version LTS), Git, et l'application Expo Go sur le téléphone
(le téléphone et l'ordinateur doivent être sur le même Wi-Fi).

```bash
git clone https://github.com/TAD224/GestionStock.git
cd GestionStock
npm install
npx expo start
```

Scanner le QR code avec Expo Go. Si le QR code ne fonctionne pas : `npx expo start --tunnel`.

## Structure du projet

```
App.js
src/
├── components/   ProductCard, ProductForm, SearchBar, CategoryFilter
├── screens/      HomeScreen, AddProductScreen, ProductDetailsScreen
├── redux/        store, productSlice
├── context/      ProductContext
├── services/     productService
└── assets/
```

## État du projet

- Le premier commit, « Code de départ fourni », contient uniquement le code donné par le sujet,
  sans modification.
- `ProductForm`, `SearchBar`, `CategoryFilter`, `AddProductScreen`, `ProductDetailsScreen` et
  `productService` sont annoncés par le sujet mais leur code n'est pas fourni : ces fichiers sont
  créés vides.
- `App.js` n'est pas dans le sujet : il a été ajouté pour afficher `HomeScreen`.

## Suivi du travail

- `JOURNAL.md` : journal de développement hebdomadaire
- `TODO.md` : tâches prévues, en cours et terminées
