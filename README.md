# SmartStage

Application de consultation et de gestion des offres de stage.

**Réalisé par :** Aya Bouaiba

## Prérequis
- Node.js 22 LTS
- pnpm 10 (`corepack enable`)
- XAMPP (Apache + MySQL)
- Git

## Installation et lancement

### 1. Base de données
1. Démarrer **Apache** et **MySQL** dans XAMPP.
2. Ouvrir phpMyAdmin (http://localhost/phpmyadmin).
3. Créer une base de données **vide** (smartstage2).

### 2. Backend (NestJS + Prisma)
```bash
cd backend
pnpm install
```

Créer le fichier `.env` à partir du modèle :
```bash
copy .env.example .env      # Windows
```

Ouvrir `backend/.env` et modifier la ligne de connexion :
```env
DATABASE_URL="mysql://UTILISATEUR:MOT_DE_PASSE@localhost:3306/smartstage2"
```
- `UTILISATEUR` : utilisateur MySQL
- `MOT_DE_PASSE` : mot de passe MySQL
- `smartstage2` : nom de la base créée

Créer les tables et lancer le serveur :
```bash
pnpm prisma migrate dev
pnpm prisma generate
pnpm start:dev
```
L'API est disponible sur http://localhost:3000.

### 3. Données initiales
Dans phpMyAdmin, ouvrir la table `stages`, onglet **Insérer**, puis ajouter 5 offres de stage.

### 4. Frontend (React + Vite + Tailwind)
```bash
cd frontend
npm install
npm run dev
```
Application disponible sur http://localhost:5173.

## Captures d'écran

## Architecture

![Architecture](docs/architecture.png)

## Captures d'écran

### Interface React
**Liste des offres**
![Liste des offres](docs/liste.png)

**Formulaire d'ajout et de modification**
![Formulaire](docs/formulaire.png)

**Message d'erreur quand le serveur est indisponible**
![Serveur indisponible](docs/serveur_indisponible.png)

### Tests de l'API REST (Thunder Client)
**GET : lecture des offres**
![Test GET](docs/test_api_get.png)

**GET : lecture des offres par ville**
![Test GET /stages/ville/Rabat](docs/test_api_get_ville.png)
**POST : ajout d'une offre**
![Test POST](docs/test_api_post.png)

**PATCH : Modification partielle d'une offre**
![Test PATCH](docs/test_api_patch.png)

**DELETE : suppression d'une offre**
![Test DELETE](docs/test_api_delete.png)

**Requête invalide (400) : identifiant incorrect**
![Bad request](docs/bad_request.png)

**Requete inexistant**
![GET /stages/999](docs/introuvable.png)

### phpMyAdmin
 **Table de stage dans PhP my admin**
 ![Table stages](docs/phpmyadmin.png).