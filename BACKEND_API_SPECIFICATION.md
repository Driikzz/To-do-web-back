# Spécification API Backend - To-do App

## Base URL
```
http://localhost:4000/api
```

## Authentification
Toutes les routes (sauf `/auth/*`) nécessitent le header :
```
Authorization: Bearer <token>
```

En cas d'erreur 401, le front redirige automatiquement vers `/auth`.

---

## Routes d'authentification

### POST /auth/register
**Headers:**
- `Content-Type: application/json`

**Body:**
```json
{
  "firstname": "string (requis)",
  "lastname": "string (requis)",
  "email": "string (requis, format email)",
  "password": "string (requis, min 8 caractères)"
}
```

**Réponse succès (201):**
```json
{
  "user": {
    "id": "string (MongoDB ObjectId)",
    "email": "string",
    "firstname": "string",
    "lastname": "string",
    "createdAt": "string (ISO 8601)",
    "updatedAt": "string (ISO 8601)"
  },
  "token": "string (JWT token)"
}
```

**Réponse erreur (400):**
```json
{
  "message": "string (message d'erreur)"
}
```

---

### POST /auth/login
**Headers:**
- `Content-Type: application/json`

**Body:**
```json
{
  "email": "string (requis)",
  "password": "string (requis)"
}
```

**Réponse succès (200):**
```json
{
  "user": {
    "id": "string (MongoDB ObjectId)",
    "email": "string",
    "firstname": "string",
    "lastname": "string",
    "createdAt": "string (ISO 8601)",
    "updatedAt": "string (ISO 8601)"
  },
  "token": "string (JWT token)"
}
```

**Réponse erreur (401):**
```json
{
  "message": "Email ou mot de passe incorrect"
}
```

---

## Routes utilisateurs

### GET /users/search?q=<terme>
**Headers:**
- `Authorization: Bearer <token>` (requis)

**Query params:**
- `q`: string (requis, terme de recherche)

**Réponse succès (200):**
```json
[
  {
    "id": "string (MongoDB ObjectId)",
    "firstname": "string",
    "lastname": "string",
    "email": "string"
  }
]
```

**Note importante:** 
- Recherche insensible à la casse dans `firstname`, `lastname` ET `email`
- Limiter à 10 résultats maximum
- Retourner un tableau vide `[]` si aucun résultat (pas d'erreur 404)

**Réponse erreur (401):**
```json
{
  "message": "Non autorisé"
}
```

---

### GET /users/:email
**Headers:**
- `Authorization: Bearer <token>` (requis)

**Path params:**
- `email`: string (email encodé en URL)

**Réponse succès (200):**
```json
{
  "id": "string (MongoDB ObjectId)",
  "firstname": "string",
  "lastname": "string",
  "email": "string"
}
```

**Réponse erreur (404):**
```json
{
  "message": "Utilisateur introuvable"
}
```

---

## Routes espaces

### GET /spaces
**Headers:**
- `Authorization: Bearer <token>` (requis)

**Réponse succès (200):**
```json
[
  {
    "id": "string (MongoDB ObjectId)",
    "name": "string",
    "description": "string",
    "maxUsers": "number",
    "adminList": ["string (MongoDB ObjectId)"],
    "usersList": ["string (MongoDB ObjectId)"],
    "createdAt": "string (ISO 8601)",
    "updatedAt": "string (ISO 8601)"
  }
]
```

**⚠️ CRITIQUE:** 
Cette route doit retourner **UNIQUEMENT** les espaces où l'utilisateur authentifié est présent (dans `adminList` **OU** `usersList`). 
Retourner un tableau vide `[]` si aucun espace. C'est essentiel pour que le front affiche correctement les espaces disponibles.

**Réponse erreur (401):**
```json
{
  "message": "Non autorisé"
}
```

---

### GET /spaces/:spaceId
**Headers:**
- `Authorization: Bearer <token>` (requis)

**Path params:**
- `spaceId`: string (MongoDB ObjectId)

**Réponse succès (200):**
```json
{
  "id": "string (MongoDB ObjectId)",
  "name": "string",
  "description": "string",
  "maxUsers": "number",
  "adminList": ["string (MongoDB ObjectId)"],
  "usersList": ["string (MongoDB ObjectId)"],
  "createdAt": "string (ISO 8601)",
  "updatedAt": "string (ISO 8601)"
}
```

**Réponse erreur (404):**
```json
{
  "message": "Espace introuvable"
}
```

---

### POST /spaces
**Headers:**
- `Authorization: Bearer <token>` (requis)
- `Content-Type: application/json`

**Body:**
```json
{
  "name": "string (requis)",
  "description": "string (optionnel)",
  "maxUsers": "number (optionnel, défaut: 10)",
  "adminList": ["string (MongoDB ObjectId)"] (optionnel, tableau vide par défaut),
  "usersList": ["string (MongoDB ObjectId)"] (optionnel, tableau vide par défaut)
}
```

**Réponse succès (201):**
```json
{
  "id": "string (MongoDB ObjectId)",
  "name": "string",
  "description": "string",
  "maxUsers": "number",
  "adminList": ["string (MongoDB ObjectId)"],
  "usersList": ["string (MongoDB ObjectId)"],
  "createdAt": "string (ISO 8601)",
  "updatedAt": "string (ISO 8601)"
}
```

**⚠️ CRITIQUE:** 
Le backend **DOIT** automatiquement ajouter l'utilisateur créateur (celui qui fait la requête) dans `adminList` **ET** `usersList`, même si ces champs ne sont pas fournis dans le body.

**Réponse erreur (400):**
```json
{
  "message": "Le nom est requis"
}
```

---

### PUT /spaces/:spaceId
**Headers:**
- `Authorization: Bearer <token>` (requis)
- `Content-Type: application/json`

**Path params:**
- `spaceId`: string (MongoDB ObjectId)

**Body:**
```json
{
  "name": "string (optionnel)",
  "description": "string (optionnel)",
  "maxUsers": "number (optionnel)",
  "adminList": ["string (MongoDB ObjectId)"] (optionnel),
  "usersList": ["string (MongoDB ObjectId)"] (optionnel)
}
```

**Réponse succès (200):**
```json
{
  "id": "string (MongoDB ObjectId)",
  "name": "string",
  "description": "string",
  "maxUsers": "number",
  "adminList": ["string (MongoDB ObjectId)"],
  "usersList": ["string (MongoDB ObjectId)"],
  "createdAt": "string (ISO 8601)",
  "updatedAt": "string (ISO 8601)"
}
```

**Réponse erreur (403):**
```json
{
  "message": "Vous n'êtes pas administrateur de cet espace"
}
```

**Note:** Seuls les admins (présents dans `adminList`) peuvent modifier un espace.

---

### DELETE /spaces/:spaceId
**Headers:**
- `Authorization: Bearer <token>` (requis)

**Path params:**
- `spaceId`: string (MongoDB ObjectId)

**Réponse succès (200):**
```json
{
  "message": "Espace supprimé avec succès"
}
```

**Réponse erreur (403):**
```json
{
  "message": "Vous n'êtes pas administrateur de cet espace"
}
```

**Note:** Seuls les admins peuvent supprimer un espace.

---

### POST /spaces/:spaceId/addUser
**Headers:**
- `Authorization: Bearer <token>` (requis)
- `Content-Type: application/json`

**Path params:**
- `spaceId`: string (MongoDB ObjectId)

**Body:**
```json
{
  "userId": "string (requis, MongoDB ObjectId de l'utilisateur à ajouter)"
}
```

**Réponse succès (200):**
```json
{
  "id": "string (MongoDB ObjectId)",
  "name": "string",
  "description": "string",
  "maxUsers": "number",
  "adminList": ["string (MongoDB ObjectId)"],
  "usersList": ["string (MongoDB ObjectId)"],
  "createdAt": "string (ISO 8601)",
  "updatedAt": "string (ISO 8601)"
}
```

**Réponse erreur (400):**
```json
{
  "message": "L'utilisateur est déjà dans cet espace"
}
```
ou
```json
{
  "message": "Limite de utilisateurs atteinte"
}
```

**Réponse erreur (403):**
```json
{
  "message": "Vous n'êtes pas administrateur de cet espace"
}
```

**Note:** 
- Ajoute l'utilisateur dans `usersList`
- Seuls les admins peuvent ajouter des utilisateurs
- Vérifier que l'utilisateur n'est pas déjà dans l'espace
- Vérifier que `maxUsers` n'est pas atteint

---

### POST /spaces/:spaceId/removeUser
**Headers:**
- `Authorization: Bearer <token>` (requis)
- `Content-Type: application/json`

**Path params:**
- `spaceId`: string (MongoDB ObjectId)

**Body:**
```json
{
  "userId": "string (requis, MongoDB ObjectId de l'utilisateur à retirer)"
}
```

**Réponse succès (200):**
```json
{
  "id": "string (MongoDB ObjectId)",
  "name": "string",
  "description": "string",
  "maxUsers": "number",
  "adminList": ["string (MongoDB ObjectId)"],
  "usersList": ["string (MongoDB ObjectId)"],
  "createdAt": "string (ISO 8601)",
  "updatedAt": "string (ISO 8601)"
}
```

**Réponse erreur (400):**
```json
{
  "message": "L'utilisateur n'est pas dans cet espace"
}
```

**Réponse erreur (403):**
```json
{
  "message": "Vous n'êtes pas administrateur de cet espace"
}
```

**Note:** 
- Retire l'utilisateur de `usersList` **ET** `adminList` (s'il y est)
- Seuls les admins peuvent retirer des utilisateurs

---

## Routes tâches

### GET /tasks/space/:spaceId
**Headers:**
- `Authorization: Bearer <token>` (requis)

**Path params:**
- `spaceId`: string (MongoDB ObjectId)

**Réponse succès (200):**
```json
[
  {
    "id": "string (MongoDB ObjectId)",
    "name": "string",
    "description": "string",
    "color": "string",
    "status": "string (enum: 'todo' | 'in-progress' | 'done')",
    "dueDate": "string (ISO 8601, optionnel)",
    "assignedTo": "string (MongoDB ObjectId, optionnel)",
    "createdBy": "string (MongoDB ObjectId)",
    "defaultAdmin": "string (MongoDB ObjectId)",
    "adminList": ["string (MongoDB ObjectId)"],
    "spaceId": "string (MongoDB ObjectId)",
    "createdAt": "string (ISO 8601)",
    "updatedAt": "string (ISO 8601)"
  }
]
```

**Note:** Retourner un tableau vide `[]` si aucune tâche.

---

### GET /tasks/space/:spaceId/my-tasks
**Headers:**
- `Authorization: Bearer <token>` (requis)

**Path params:**
- `spaceId`: string (MongoDB ObjectId)

**Réponse succès (200):**
```json
[
  {
    "id": "string (MongoDB ObjectId)",
    "name": "string",
    "description": "string",
    "color": "string",
    "status": "string",
    "createdBy": "string (MongoDB ObjectId)",
    "defaultAdmin": "string (MongoDB ObjectId)",
    "adminList": ["string (MongoDB ObjectId)"],
    "spaceId": "string (MongoDB ObjectId)",
    "createdAt": "string (ISO 8601)",
    "updatedAt": "string (ISO 8601)"
  }
]
```

**Note:** Retourne les tâches assignées à l'utilisateur authentifié.

---

### POST /tasks/space/:spaceId
**Headers:**
- `Authorization: Bearer <token>` (requis)
- `Content-Type: application/json`

**Path params:**
- `spaceId`: string (MongoDB ObjectId)

**Body:**
```json
{
  "name": "string (requis)",
  "color": "string (optionnel, défaut: '#A8E6CF')",
  "items": ["object"] (optionnel, tableau vide par défaut)
}
```

**Réponse succès (201):**
```json
{
  "id": "string (MongoDB ObjectId)",
  "name": "string",
  "description": "string",
  "color": "string",
  "status": "string",
  "createdBy": "string (MongoDB ObjectId)",
  "defaultAdmin": "string (MongoDB ObjectId)",
  "adminList": ["string (MongoDB ObjectId)"],
  "spaceId": "string (MongoDB ObjectId)",
  "createdAt": "string (ISO 8601)",
  "updatedAt": "string (ISO 8601)"
}
```

**Note:** Le backend doit définir `createdBy` et `defaultAdmin` avec l'ID de l'utilisateur authentifié.

---

### PUT /tasks/:taskId
**Headers:**
- `Authorization: Bearer <token>` (requis)
- `Content-Type: application/json`

**Path params:**
- `taskId`: string (MongoDB ObjectId)

**Body:**
```json
{
  "name": "string (optionnel)",
  "color": "string (optionnel)",
  "status": "string (optionnel)",
  "items": ["object"] (optionnel)
}
```

**Réponse succès (200):**
```json
{
  "id": "string (MongoDB ObjectId)",
  "name": "string",
  "description": "string",
  "color": "string",
  "status": "string",
  "createdBy": "string (MongoDB ObjectId)",
  "defaultAdmin": "string (MongoDB ObjectId)",
  "adminList": ["string (MongoDB ObjectId)"],
  "spaceId": "string (MongoDB ObjectId)",
  "createdAt": "string (ISO 8601)",
  "updatedAt": "string (ISO 8601)"
}
```

**Note:** Vérifier les permissions (admin ou créateur).

---

### DELETE /tasks/:taskId
**Headers:**
- `Authorization: Bearer <token>` (requis)

**Path params:**
- `taskId`: string (MongoDB ObjectId)

**Réponse succès (200):**
```json
{
  "message": "Tâche supprimée avec succès"
}
```

**Note:** Vérifier les permissions (admin ou créateur).

---

## Codes de statut HTTP

- **200**: Succès
- **201**: Créé avec succès
- **400**: Erreur de validation / Bad Request
- **401**: Non autorisé (token invalide ou manquant)
- **403**: Interdit (permissions insuffisantes)
- **404**: Non trouvé

## Format des erreurs

Toutes les erreurs doivent retourner un objet avec une propriété `message` :
```json
{
  "message": "Message d'erreur descriptif"
}
```

---

## Points critiques pour le frontend

### GET /spaces
**⚠️ TRÈS IMPORTANT:** Cette route doit retourner **UNIQUEMENT** les espaces où l'utilisateur authentifié est présent. Si cette route retourne tous les espaces ou des espaces incorrects, le front ne pourra pas afficher correctement les espaces disponibles.

### POST /spaces
**⚠️ TRÈS IMPORTANT:** Lors de la création, le backend **DOIT** automatiquement ajouter l'utilisateur créateur dans `adminList` **ET** `usersList`. Sinon, l'utilisateur ne pourra pas voir son propre espace dans la liste.

### Permissions
- Seuls les admins (présents dans `adminList`) peuvent modifier, supprimer, ajouter ou retirer des utilisateurs dans un espace.

---

## Comportement attendu du frontend

### Après login
1. Le front appelle `GET /spaces`
2. Affiche la liste des espaces retournés
3. Si le tableau est vide, seul l'espace personnel est affiché

### Après création d'espace
1. Le front ajoute l'espace à la liste locale
2. Sélectionne automatiquement le nouvel espace

### Après ajout d'utilisateur
1. Le front met à jour l'espace dans la liste locale avec la nouvelle version retournée par le backend

### Recherche d'utilisateurs
1. Le front utilise `GET /users/search?q=<terme>` pour afficher un dropdown
2. Si aucun résultat, un message est affiché
3. L'utilisateur sélectionné est utilisé pour ajouter/retirer via son `id`

