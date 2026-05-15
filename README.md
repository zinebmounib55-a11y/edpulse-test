# EdPulse – Test Technique : Catalogue Produits

Système de consultation de produits avec API REST NestJS + interface React.

---

## Stack technique

| Couche | Technologie |
|---|---|
| Backend | NestJS 10 + TypeScript |
| Frontend | React 18 + TypeScript + Vite |
| State | Zustand |
| Cache | En mémoire (Map + TTL 60s) |
| Validation | class-validator + class-transformer |
| Déploiement | Railway (backend) + Vercel (frontend) |

---

## Lancer le projet en local

### Prérequis
- Node.js ≥ 18
- npm ≥ 9

### Backend

```bash
cd backend
npm install
npm run start:dev
# → http://localhost:3000
```

### Frontend

```bash
cd frontend
npm install
npm run dev
# → http://localhost:5173
```

---

## API

### `GET /products`

| Paramètre | Type | Description | Défaut |
|---|---|---|---|
| `page` | number | Numéro de page | 1 |
| `limit` | number (1-100) | Produits par page | 10 |
| `category` | string | Filtre par catégorie | — |
| `stock_status` | enum | `in_stock` \| `low_stock` \| `out_of_stock` | — |

#### Exemple de réponse

```json
{
  "data": [
    {
      "id": 1,
      "name": "iPhone 15 Pro",
      "category": "Electronics",
      "price": 1199,
      "stock_status": "in_stock",
      "description": "Latest Apple flagship smartphone"
    }
  ],
  "meta": {
    "total": 50,
    "page": 1,
    "limit": 10,
    "totalPages": 5,
    "hasNextPage": true,
    "hasPreviousPage": false
  }
}
```

#### Catégories disponibles
`Electronics`, `Clothing`, `Food`, `Books`, `Sports`, `Home`, `Beauty`

---

## Architecture

```
edpulse-test/
├── backend/
│   └── src/
│       ├── main.ts                      # Bootstrap + CORS
│       ├── app.module.ts                # Root module + ValidationPipe
│       └── products/
│           ├── product.entity.ts        # Interface + enum
│           ├── products.data.ts         # 50 produits mock
│           ├── products.service.ts      # Logique métier + cache
│           ├── products.controller.ts   # GET /products
│           ├── products.module.ts       # Module NestJS
│           ├── cache.service.ts         # Cache mémoire TTL
│           ├── dto/
│           │   └── get-products.dto.ts  # Validation des query params
│           └── filters/
│               └── http-exception.filter.ts
└── frontend/
    └── src/
        ├── App.tsx                      # Composant racine
        ├── App.css                      # Design system
        ├── main.tsx                     # Entry point
        ├── types/index.ts               # Types TypeScript partagés
        ├── store/productStore.ts        # Zustand store
        └── components/
            ├── ProductCard.tsx          # Carte produit
            ├── FiltersBar.tsx           # Filtres catégorie/stock
            └── Pagination.tsx           # Navigation pages
```

---

## Fonctionnalités

- ✅ Liste de 50 produits paginés (5, 10, 20 par page)
- ✅ Filtre par catégorie (7 catégories)
- ✅ Filtre par statut de stock
- ✅ Pagination avec ellipsis
- ✅ Cache en mémoire avec TTL 60s
- ✅ Validation des query params (DTOs)
- ✅ Gestion d'erreurs globale
- ✅ Design responsive mobile/desktop
- ✅ Dark theme

---

## Améliorations futures

- Tests unitaires Jest (service, cache, controller)
- Tests E2E Cypress
- Recherche full-text par nom
- Tri par prix / nom
- Persistance Redis (pour production multi-instance)
