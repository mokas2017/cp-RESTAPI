# Checkpoint REST API

## Objectif
Créer une API REST complète avec Express et Mongoose en suivant un flux guidé pour manipuler une base de données MongoDB.

## Instructions
1. Initialiser le projet : `npm init`.
2. Installer les dépendances : `npm install express mongoose dotenv`.
3. Configurer les variables d’environnement dans `.env` (PORT, MONGO_URI, etc.).
4. Mettre en place la connexion MongoDB dans `config/connectDB.js`.
5. Créer `server.js` et démarrer un serveur Express qui charge `dotenv`, connecte la base, puis expose les routes.
6. Structurer le projet :
   - `config/`
   - `.env`
   - `models/User.js`
   - `controllers/`
   - `routes/`
   - `server.js`
7. Dans `models/User.js`, définir et exporter le schéma `User`.
8. Implémenter les routes suivantes :
   - `GET /users/all` : retourner tous les utilisateurs.
   - `POST /users/add` : créer un utilisateur.
   - `GET /users/:id` : récupérer un utilisateur.
   - `PUT /users/:id` : mettre à jour un utilisateur.
   - `DELETE /users/:id` : supprimer un utilisateur.
9. Tester chaque route avec Postman.
10. Commenter le code avant la soumission.

## Tests
- Prévoir des tests unitaires et d’intégration (scripts `npm run lint`, `npm run test`).
- Décrire les étapes de test et les jeux de données utilisés.

## Ressources
- `.env` : https://www.npmjs.com/package/dotenv
- Express : https://expressjs.com/
- Params & Query : https://coursework.vschool.io/express-params-and-query/
- Mongoose : https://mongoosejs.com/
- REST API fundamentals : https://www.youtube.com/watch?v=SLwpqD8n3d0
