# CRUD Produits

Petite application web de gestion de produits, construite pas à pas, commit par commit.

## Fonctionnalités

- Afficher la liste des produits
- Ajouter un produit
- Modifier un produit
- Supprimer un produit avec confirmation

## Technologies

- Node.js et Express (ES Modules)
- MySQL avec mysql2
- EJS
- Bootstrap 5

## Installation

Prérequis : Node.js 18 ou plus et un serveur MySQL démarré.

1. Cloner le dépôt puis installer les dépendances :
   ```bash
   npm install
   ```
2. Copier `.env.example` en `.env` et renseigner les accès MySQL.
3. Créer la base de données :
   ```bash
   mysql -u root -p < database/schema.sql
   ```
4. Lancer l'application :
   ```bash
   npm run dev
   ```
5. Ouvrir http://localhost:3000

## Structure

```
config/     connexion MySQL
database/   script SQL
routes/     routes des produits
views/      pages et partials EJS
app.js      point d'entrée
```
