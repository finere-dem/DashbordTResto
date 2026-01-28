# 🔌 Guide d'Intégration API - MaliEats Backend

## 📋 Vue d'ensemble

Ce document décrit l'intégration du backend MaliEats (Spring Boot) dans le frontend POS (Next.js).

**Base URL** :
- Production : `https://confused-farah-malieats-e30e6967.koyeb.app`
- Local : `http://localhost:8081`

**Format de réponse** : Le backend renvoie des données brutes (liste ou objet), **PAS** de wrapper `{success, data}`.

---

## 🔐 Authentification

### Endpoints utilisés

- `POST /connexion` : Connexion utilisateur
- `GET /profil` : Récupération du profil utilisateur
- `POST /refresh-token` : Rafraîchissement du token
- `POST /deconnexion` : Déconnexion

### Format des requêtes

**Login** :
```json
{
  "username": "email@example.com",  // ⚠️ "username" et non "email"
  "password": "password"
}
```

**Réponse** :
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiJ9...",
  "refresh_token": "eyJhbGciOiJIUzI1NiJ9..."
}
```

**Profil** :
```json
{
  "id": 1,
  "nom": "John Manager",
  "email": "manager@pos.com",
  "phone": "+22371771946",
  "role": {
    "libelle": "RESTAURANT"
  },
  "userType": "RESTAURANT"
}
```

### Headers requis

```
Authorization: Bearer <access_token>
Content-Type: application/json
```

### Gestion automatique

- ✅ Refresh token automatique en cas d'erreur 401
- ✅ Retry de la requête originale après refresh
- ✅ Déconnexion automatique si refresh échoue
- ✅ Stockage sécurisé des tokens (localStorage avec protection SSR)

---

## 📦 Produits (Food)

### Endpoints utilisés

- `GET /api/food/restaurant/{restaurantId}` : Liste des produits d'un restaurant
- `GET /api/food/{id}` : Détails d'un produit
- `POST /api/food` : Créer un produit
- `PUT /api/food/update/{id}` : Mettre à jour un produit
- `DELETE /api/food/{id}` : Supprimer un produit
- `PATCH /api/food/{id}?isAvailable=true` : Mettre à jour la disponibilité

### Mapping des champs

| Frontend | Backend | Notes |
|----------|---------|-------|
| `name` | `title` | ⚠️ Nom différent |
| `image` | `imageUrl[0]` | ⚠️ Backend retourne une liste, on prend le premier élément |
| `available` | `isAvailable` | ⚠️ Nom différent |
| `stock` | ❌ | ⚠️ **MANQUANT** - Valeur par défaut : 999 |
| `createdAt` | ❌ | ⚠️ **MANQUANT** - Généré côté frontend |
| `updatedAt` | ❌ | ⚠️ **MANQUANT** - Généré côté frontend |

### Exemple de mapping

**Backend (FoodDTO)** :
```json
{
  "id": 1,
  "title": "Classic Burger",
  "description": "Juicy beef patty...",
  "price": 12.99,
  "categoryId": 1,
  "imageUrl": ["https://..."],
  "isAvailable": true,
  "time": "15 min",
  "restaurantId": 1
}
```

**Frontend (Product)** :
```json
{
  "id": "1",
  "name": "Classic Burger",
  "description": "Juicy beef patty...",
  "price": 12.99,
  "categoryId": "1",
  "image": "https://...",
  "stock": 999,
  "available": true,
  "createdAt": "2024-01-01T00:00:00Z",
  "updatedAt": "2024-01-01T00:00:00Z"
}
```

---

## 📁 Catégories

### Endpoints utilisés

- `GET /api/category` : Liste des catégories
- `GET /api/category/{id}` : Détails d'une catégorie
- `POST /api/category` : Créer une catégorie
- `PUT /api/category/{id}` : Mettre à jour une catégorie
- `DELETE /api/category/{id}` : Supprimer une catégorie

### Mapping des champs

| Frontend | Backend | Notes |
|----------|---------|-------|
| `name` | `title` | ⚠️ Nom différent |
| `color` | ❌ | ⚠️ **MANQUANT** - Généré depuis `slug` |
| `icon` | ❌ | ⚠️ **MANQUANT** - Généré depuis `slug` |
| `productCount` | ❌ | ⚠️ **MANQUANT** - Calculé côté frontend |

### Génération automatique

- `color` : Mappé depuis `slug` (ex: "burgers" → "bg-orange-500")
- `icon` : Mappé depuis `slug` (ex: "burgers" → "🍔")
- `productCount` : Calculé en comptant les produits avec cette `categoryId`

---

## 📋 Commandes

### Endpoints utilisés

- `GET /api/order/orderslist/{restaurantId}` : Liste des commandes d'un restaurant
- `GET /api/order/{id}` : Détails d'une commande
- `POST /api/order` : Créer une commande
- `POST /api/order/status/{id}?status=...` : Mettre à jour le statut

### Mapping des champs

| Frontend | Backend | Notes |
|----------|---------|-------|
| `orderNumber` | ❌ | ⚠️ **MANQUANT** - Généré : `ORD-${id.padStart(3,'0')}` |
| `items` | `orderItems` | ⚠️ Nom différent + structure différente |
| `subtotal` | `orderTotal` | ⚠️ Nom différent |
| `total` | `grandTotal` | ⚠️ Nom différent |
| `tax` | ❌ | ⚠️ **MANQUANT** - Calculé : `subtotal * taxRate` |
| `status` | `orderStatus` + `paymentStatus` | ⚠️ Mapping complexe (voir ci-dessous) |
| `createdAt` | `orderDate` | ⚠️ Nom différent |
| `paidAt` | ❌ | ⚠️ **MANQUANT** - Déduit de `paymentStatus` |
| `isExternal` | ❌ | ⚠️ **MANQUANT** - Valeur par défaut : `false` |

### Mapping des statuts

| Frontend | Backend (orderStatus) | Backend (paymentStatus) |
|----------|----------------------|------------------------|
| `pending` | `EN_ATTENTE` | `EN_ATTENTE` |
| `paid` | `EN_PREPARATION` | `PAYE` |
| `cancelled` | `ANNULEE` | - |

### Calcul de la taxe

La taxe est calculée côté frontend :
```typescript
tax = subtotal * taxRate  // taxRate par défaut : 0.08 (8%)
```

---

## ⚙️ Paramètres (Settings)

### ❌ **MANQUANT** côté backend

Les endpoints suivants doivent être créés :

- `GET /api/settings` : Récupérer les paramètres
- `PUT /api/settings` : Mettre à jour les paramètres

### Valeurs par défaut

En attendant l'implémentation backend, le frontend utilise :

```typescript
{
  taxRate: 0.08,           // 8%
  currency: "XOF",         // Franc CFA
  storeName: "My Restaurant",
  enableExternalOrders: false,
  soundEnabled: true
}
```

---

## 📊 Statistiques & Analytics

### ❌ **MANQUANT** côté backend

Les endpoints suivants doivent être créés :

- `GET /api/order/stats/today?restaurantId={id}` : Statistiques du jour
- `GET /api/order/analytics?restaurantId={id}&period=...` : Analytics avancées

### Calculs temporaires

Le dashboard calcule les stats depuis les commandes chargées :

- `todayOrders` : Filtre les commandes du jour
- `todayRevenue` : Somme des totaux des commandes payées du jour
- `bestSellingProducts` : Compte les quantités vendues par produit

---

## 🔌 Webhooks & Commandes Externes

### ❌ **MANQUANT** côté backend

Les endpoints suivants doivent être créés :

- `POST /api/webhooks/external-orders` : Recevoir des commandes externes
- `GET /api/webhooks/external-orders?restaurantId={id}` : Lister les commandes externes

### Simulateur actuel

Le frontend utilise un simulateur local (`ExternalOrderSimulator`) qui génère des commandes aléatoires toutes les 30 secondes.

---

## 🏗️ Architecture

### Structure des fichiers

```
lib/
├── api/
│   ├── http.ts          # Client Axios avec interceptors
│   └── endpoints.ts    # Constantes des endpoints
├── storage/
│   └── tokens.ts       # Gestion des tokens JWT
├── types/
│   ├── backend.ts      # Types DTO backend
│   └── frontend.ts     # Types UI frontend
├── mappers/
│   ├── authMapper.ts   # Mapper auth
│   ├── productMapper.ts
│   ├── categoryMapper.ts
│   └── orderMapper.ts
└── services/
    ├── authService.ts
    ├── productService.ts
    ├── categoryService.ts
    └── orderService.ts
```

### Flux de données

```
Page/Component
    ↓
Context (useProducts, useOrders, etc.)
    ↓
Service (productService, orderService, etc.)
    ↓
Mapper (mapFoodToProduct, mapOrderToFrontend, etc.)
    ↓
HTTP Client (http.ts avec interceptors)
    ↓
Backend API
```

---

## 🔒 Gestion des erreurs

### Erreurs 401 (Non autorisé)

1. Intercepteur détecte l'erreur 401
2. Tente le refresh token automatiquement
3. Si succès : retry la requête originale
4. Si échec : déconnexion et redirection vers `/login`

### Autres erreurs

- Affichage d'un toast d'erreur
- Log dans la console
- État d'erreur dans les contextes

---

## ⚠️ Limitations connues

### Champs manquants

1. **Stock** : Non géré par le backend → Valeur par défaut : 999
2. **Timestamps** : `createdAt`/`updatedAt` non fournis → Générés côté frontend
3. **Order Number** : Format "ORD-001" non fourni → Généré depuis l'ID
4. **Tax** : Non calculé par le backend → Calculé côté frontend
5. **Product Count** : Non fourni pour les catégories → Calculé côté frontend

### Endpoints manquants

1. **Settings** : À créer côté backend
2. **Stats/Analytics** : À créer côté backend
3. **Webhooks** : À créer côté backend

### RestaurantId

- Récupéré depuis le profil utilisateur (fallback : ID utilisateur)
- Requis pour la plupart des endpoints produits/commandes
- Doit être fourni dans les requêtes

---

## 🚀 Variables d'environnement

Créer un fichier `.env.local` :

```env
NEXT_PUBLIC_API_URL=https://confused-farah-malieats-e30e6967.koyeb.app
```

---

## 📝 Notes importantes

1. **Format de réponse** : Le backend ne retourne **PAS** de wrapper `{success, data}`. Les réponses sont directes (liste ou objet).

2. **Nommage** : Incohérences entre frontend et backend (`name` vs `title`, `available` vs `isAvailable`, etc.). Les mappers gèrent ces différences.

3. **SSR** : Tous les accès à `localStorage` sont protégés avec `typeof window !== 'undefined'`.

4. **TypeScript** : Types stricts définis pour garantir la cohérence.

5. **Refresh token** : Géré automatiquement par l'intercepteur Axios.

---

## ✅ Checklist d'intégration

- [x] Client HTTP avec interceptors
- [x] Gestion des tokens JWT
- [x] Mappers pour tous les DTO
- [x] Services pour tous les domaines
- [x] Contextes mis à jour avec API réelle
- [x] Pages adaptées (login, products, categories, orders)
- [x] Gestion des erreurs
- [ ] Settings backend (TODO)
- [ ] Stats/Analytics backend (TODO)
- [ ] Webhooks backend (TODO)

---

**Dernière mise à jour** : 2025-01-25
