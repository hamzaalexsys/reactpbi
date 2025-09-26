## 9rani

Had lguide ghi chra7 lik kifach tsta3ml components ( mesures, dimensions ( lihoma les filtres ) les graphs o les tableau ) kifach t'alimenter les donnees, les regles diyal nommage o filtrage li khassk trespecter o aussi kifach debugger

### Sommaire 
- Component o les pages
- Alimentation diyal les données
- Les regles a suivre
- Best practices
- Deboggage 

--

### Composants et pages

- `src/constants.ts`
  - Expose `DIMENSIONS` (mapping technique vers les colonnes PBI) et `DimKey`.
- `src/hooks/useFilters.ts`
  - Centralise la gestion des options (valeurs distinctes) et de l’état de sélection.
  - Produit l’objet `filters` prêt à être envoyé à l’API backend.
- `src/components/FiltersPanel.tsx`
  - UI réutilisable (multiselects + intervalle de dates) branchée sur `useFilters`.
- `src/components/Kpis.tsx`
  - `KpiCard` et `KpiGrid` pour afficher des KPI numériques, en pourcentage, et textuels.
- `src/components/Chart.tsx`
  - `SimpleBarChart` minimaliste sans dépendance externe (exemple pédagogique).
- `src/components/Table.tsx`
  - `SimpleTable` table responsive minimale.
- `src/measures.ts`
  - `MeasureDef`, `MEASURES_LIST` (vos mesures réelles), `toMeasureQueryMap()` qui convertit en expressions `[Nom de mesure]` pour Power BI.
- Pages
  - `src/pages/MeasuresPage.tsx`: grille de KPI (curated subset) + filtres.
  - `src/pages/ChartsPage.tsx`: exemple de bar chart basé sur des mesures.
  - `src/pages/TablesPage.tsx`: tableau simple des mesures clés.
  - `src/pages/DimensionsPage.tsx`: consultation des dimensions.
- Entrée
  - `src/App.tsx`: mini routeur via hash `#/measures`, `#/charts`, `#/tables`, `#/dimensions`.

---

### Alimentation des données

#### Mesures
- Déclarez vos mesures dans `src/measures.ts` via `MEASURES_LIST: MeasureDef[]`.
- Champs attendus: `key`, `table`, `name`, `label`, `format`, `compareDefault`, `description`, `useGlobalFilters?`.
- Le `key` est la clé canonique utilisée côté UI et dans les réponses normalisées.
- `name` doit correspondre EXACTEMENT au nom de la mesure dans Power BI (ex: `Revenue (ACTUAL)`), car l’API attend `[name]`.
- `toMeasureQueryMap(MEASURES_LIST)` génère automatiquement le mapping `{ key: "[name]" }`.

#### Filtres (dimensions + période)
- Les dimensions techniquement valides sont dans `src/constants.ts` via `DIMENSIONS` (ex: `Date[FiscalYear]`).
- `useFilters(datasetId)` gère:
  - `options[DimKey]`: listes de valeurs disponibles (évaluées via `/api/pbi/distinct`).
  - `state`: sélections utilisateur + `from`/`to` (format `YYYY-MM-DD`).
  - `filters`: objet prêt pour l’API `/api/pbi/kpis`.
- Pour indiquer qu’une mesure doit utiliser les filtres globaux, utilisez `useGlobalFilters: true` dans `MEASURES_LIST` (facultatif côté frontend, utile à titre documentaire; le backend peut aussi l’interpréter si supporté).

---

### Règles à suivre

- Noms exacts des mesures
  - `name` doit correspondre au nom DAX dans Power BI. Toute divergence casse l’évaluation (erreur côté backend ou retour vide).
- Clés stables
  - Le champ `key` est la référence UI; utilisez-le pour lier un composant à une mesure (ex: `kpis['mesures_revenue_actual']`).
- Filtres globaux vs locaux
  - Global: filtres issus du `FiltersPanel` (toutes les pages les utilisent).
  - Local: une page ou un composant peut fabriquer des filtres additionnels (ex: une dimension fixe) en fusionnant avec `filters`.
- Formats
  - `format: 'pct(1)'` ou similaire: côté UI, indiquez `valueFormat="pct"` pour l’affichage en pourcentage.
  - Les champs de type `display`/`color` renvoyés par Power BI sont textuels; ils s’affichent tels quels.

---

### Bonnes pratiques d’affichage

- Numérique: utilisez `KpiCard` sans `valueFormat` pour formatage standard.
- Pourcentage: utilisez `valueFormat="pct"`.
- Texte/affichage: utilisez `valueFormat="string"` (ou laissez tel quel; les chaînes sont rendues directement).
- Curated subset
  - Définissez une liste d’items `{ key, label, fmt }` passée à `KpiGrid` pour des dashboards lisibles.

---

### Débogage

#### 1) Vérifier le backend et le dataset
- `VITE_BACKEND_BASE` doit être défini (ex: `http://localhost:3000`).
- `VITE_DEFAULT_DATASET_ID` ou datasetId injecté: visible en haut des pages.

#### 2) Inspecter le réseau
- Ouvrez la page et vérifiez:
  - `/api/pbi/distinct?dim=...`: doit retourner les valeurs de dimensions.
  - `POST /api/pbi/kpis`: doit retourner un dictionnaire de paires clé→valeur.
- Si les clés sont entre crochets (ex: `[mesures_revenue_actual]`), l’UI normalise automatiquement vers la clé `mesures_revenue_actual`.

#### 3) Comprendre les valeurs vides
- `—` s’affiche quand la valeur est `null` ou vide (ou bien une chaîne non numérique pour une carte numérique).
- Essayez de vider les filtres (Clear) puis `Apply` pour vérifier des valeurs de base.
- Restreindre trop les filtres peut donner `null` pour certaines mesures (ex: `GM (Actual)`).

#### 4) Logs et tests rapides
- Ouvrir la console du navigateur et exécuter un appel direct:
```js
const { MEASURES_LIST, toMeasureQueryMap } = await import('/src/measures.ts');
const measures = toMeasureQueryMap(MEASURES_LIST);
const datasetId = document.querySelector('code')?.textContent?.trim();
const res = await fetch('http://localhost:3000/api/pbi/kpis', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ measures, filters: {}, datasetId }),
});
const json = await res.json();
json['[mesures_revenue_actual]'] ?? json['mesures_revenue_actual'];
```
- Si les `distinct` échouent avec `'Date'` mal cité, utilisez `Date[FiscalYear]` (sans quotes simples autour du nom de table).

#### 5) Traces côté UI
- Les composants n’écrivent pas de logs par défaut; ajoutez `console.log(filters, kpis)` près des `fetchKpis` si besoin.

---

### Exemples rapides

#### Ajouter une carte KPI sur la page Measures
```tsx
// Dans MeasuresPage.tsx
const curated = [
  { key: 'mesures_revenue_actual', label: 'Revenue (Actual)', fmt: 'number' as const },
  { key: 'mesures_fr_gm_pct', label: 'Forecast GM %', fmt: 'pct' as const },
  { key: 'measures_variance_kpi_fr_revenue_variance_display', label: 'FR Revenue Variance', fmt: 'string' as const },
];
```

#### Ajouter une dimension
```ts
// src/constants.ts
export const DIMENSIONS = {
  ...,
  MyDim: 'MY_TABLE[MyDim]'
} as const;
```

#### Ajouter une mesure
```ts
// src/measures.ts
MEASURES_LIST.push({
  key: 'mesures_new_metric',
  table: 'Mesures',
  name: 'New Metric',
  label: 'New Metric',
  format: 'number',
  compareDefault: null,
  description: '',
});
```

---

### Récapitulatif
- Déclarer les mesures dans `MEASURES_LIST` avec le nom EXACT Power BI.
- Utiliser `FiltersPanel` et `useFilters` pour injecter des filtres globaux.
- Afficher via `KpiGrid`, `SimpleBarChart`, `SimpleTable` selon le besoin.
- Déboguer via les requêtes `/api/pbi/distinct` et `/api/pbi/kpis`, et vérifier la normalisation des clés.


