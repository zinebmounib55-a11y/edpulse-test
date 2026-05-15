# AI_USAGE.md – Utilisation de Claude

## Vue d'ensemble

J'ai utilisé Claude (via claude.ai) comme copilote tout au long du projet, en maintenant une approche critique et sélective face aux suggestions générées.

---

## Ce que j'ai demandé à Claude

### Tâches déléguées

| Tâche | Raison |
|---|---|
| Génération du scaffold NestJS (modules, services, controllers) | Réduire le boilerplate répétitif |
| Structure du service de cache en mémoire | Valider l'approche Map + TTL |
| Seed de 50 produits mock | Économiser du temps sur les données de test |
| Composants React TypeScript (ProductCard, FiltersBar, Pagination) | Partir d'une base typée correcte |
| CSS variables & dark theme | Inspiration pour la palette et les tokens |

### Problèmes soumis à Claude

- Comment structurer le `CacheService` pour être injectable dans NestJS sans dépendre d'un module externe
- Comment gérer le `APP_PIPE` global avec `ValidationPipe` + `class-transformer`
- Gestion des ellipsis dans la pagination (`reduce` avec détection de gap)
- Configuration du proxy Vite pour éviter les problèmes CORS en développement

---

## Comment j'ai utilisé les suggestions

### Adopté directement
- La structure `Map<string, CacheEntry<T>>` avec timestamp d'expiration — simple, correcte, et sans dépendance externe
- La signature `buildKey(params: Record<string, unknown>): string` pour normaliser les clés de cache
- L'enum `StockStatus` côté backend, réutilisé comme union type côté frontend pour éviter la duplication

### Adapté / Modifié
- **ProductsService** : Claude proposait un `switch` pour les filtres. J'ai préféré des conditions séquentielles `if` pour garder la logique extensible sans modification structurelle (OCP)
- **Pagination** : La suggestion initiale utilisait un simple `slice` sans gestion des ellipsis. J'ai ajouté la logique de détection de gap dans `Pagination.tsx`
- **CORS** : Claude suggérait `origin: true` (trop permissif). J'ai restreint à `'*'` pour le dev, avec note pour restreindre en production

---

## Ce que j'ai rejeté et pourquoi

| Suggestion | Raison du rejet |
|---|---|
| Utiliser `@nestjs/cache-manager` + Redis | Hors scope — le test impose un cache en mémoire sans dépendance externe |
| Interceptor NestJS pour le cache | Sur-engineering pour ce cas ; le cache dans le service est plus lisible et testable |
| `useReducer` pour le state management | Zustand est plus explicite et mieux adapté ici ; `useReducer` aurait ajouté de la complexité sans bénéfice |
| Ajouter `react-query` pour le fetching | Dépendance non justifiée quand Zustand + `fetch` natif suffisent |
| Ajouter des tests unitaires Jest | Hors scope du test préliminaire 12-24h ; mentionné dans le README comme amélioration future |

---

## Logique de décision globale

> **Règle appliquée** : adopter si la suggestion est correcte, simple, et conforme aux contraintes du test. Rejeter si elle ajoute une dépendance externe, complexifie inutilement, ou contredit les exigences (pas de BDD, cache mémoire, PaaS).

Claude a été un accélérateur de productivité, pas un remplaçant du jugement technique. Chaque ligne de code a été relue, comprise et validée avant intégration.
