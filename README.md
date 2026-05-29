# Orqa Admin Dashboard

Orqa Admin Dashboard je web stranica za upravljanje sustavom korisnika te pregled osnovnih informacija, inspirirana dizajnom [Dokploy](https://github.com/dokploy/dokploy).

Ovaj projekt služi kao centralizirana nadzorna ploča koja omogućuje:

- **Autentifikaciju korisnika**: Sigurna prijava i zastita ruta.
- **Pregled statistike**: Vizualni prikaz kolicine korisinka i sl.
- **Upravljanje korisnicima**: Jednostavno pregledavanje i administracija korisničkih računa.
- **Postavke**: Mogućnost konfiguracije različitih postavki računa.

## Tech Stack

Aplikacija je izgrađena koristeći sljedećom tehnologijom:

- **Frontend core**: [React 19](https://react.dev/)
- **Build tool**: [Vite](https://vitejs.dev/)
- **Jezik**: [TypeScript](https://www.typescriptlang.org/)
- **State Management**: [Zustand](https://github.com/pmndrs/zustand)
- **Data fetching i caching**: [TanStack Query](https://tanstack.com/query/latest) (React Query)
- **Routing**: [React Router 7](https://reactrouter.com/)
- **Validacija**: [React Hook Form](https://react-hook-form.com/) integriran sa [Zod](https://zod.dev/) bibliotekom.
- **Icons**: [Lucide React](https://lucide.dev/)
- **Style**: Native CSS
