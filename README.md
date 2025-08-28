# alx-graphql-0x01  
Connect a React app to the Rick & Morty GraphQL endpoint with clean architecture.

---

## 📌 Project Overview & Summary  
The **Rick and Morty GraphQL API Explorer** continues with frontend integration.  
In this level, you’ll set up a **modern React stack** that speaks GraphQL:  

- **Next.js (TypeScript)**  
- **Apollo Client**  
- **Tailwind CSS**  

You’ll render **characters** and **episodes** using real API data.  

**API Endpoint:** [https://rickandmortyapi.com/graphql](https://rickandmortyapi.com/graphql)  

**Scope of this repo:**  
- Frontend bootstrapping  
- Apollo Client wiring  
- Basic data fetching pages  

---

## 🎯 Learning Objectives (Levels 1 & 2 – Part 1)  
- Initialize a Next.js app with TypeScript, ESLint, and Tailwind CSS.  
- Configure Apollo Client and wrap the app with `ApolloProvider`.  
- Use `useQuery` to execute GraphQL queries inside React components.  
- Organize code in a clean architecture:  
  - `graphql/`  
  - `components/`  
  - `interfaces/`  
  - `pages/`  

---

## 🛠️ Tech Stack  
- **Runtime:** Node.js  
- **Framework:** Next.js (React)  
- **Language:** TypeScript  
- **GraphQL Client:** Apollo Client  
- **GraphQL Core:** graphql  
- **Styling:** Tailwind CSS  
- **Linting:** ESLint  

---

## 📂 Project Structure  
```
./
  ├─ graphql/
  │ ├─ queries/
  │ │ ├─ characters.ts
  │ │ └─ episodes.ts
  │ └─ client.ts
  ├─ interfaces/
  │ ├─ character.ts
  │ └─ episode.ts
  ├─ components/
  │ ├─ CharacterCard.tsx
  │ └─ EpisodeCard.tsx
  ├─ pages/
  │ ├─ index.tsx
  │ ├─ characters/index.tsx
  │ └─ episodes/index.tsx
  ├─ styles/
  │ └─ globals.css
  └─ README.md
```

---

## ⚙️ Setup & Installation  

```bash
# 1) Install dependencies
npm install

# 2) Run dev server
npm run dev

# 3) Lint
npm run lint

# 4) Build & start
npm run build && npm start
```

## 🔗 Apollo Client Configuration (overview)

- Create `graphql/client`.ts with `ApolloClient`, `InMemoryCache`, and the API URI.

- Wrap the app with `ApolloProvider` in `_app.tsx`.

## 📌 Sample Usage of useQuery
```
import { useQuery } from '@apollo/client';
import { GET_CHARACTERS } from '@/graphql/queries/characters';

export default function CharactersPage() {
  const { data, loading, error } = useQuery(GET_CHARACTERS, { variables: { page: 1 } });
  
  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;
  
  return (
    <ul>
      {data.characters.results.map((c: any) => (
        <li key={c.id}>{c.name}</li>
      ))}
    </ul>
  );
}
```
## 🌍 Real-World Use Cases

- **Content feeds**

- **Catalogs**

- **Dashboards**

All powered by a **single GraphQL** endpoint with **client-side caching** and **pagination.**