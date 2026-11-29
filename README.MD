# Jejak

Jejak is a work-in-progress project for freelancers to organize client projects and track their progress.

## Description

The repository is a pnpm monorepo containing a React and TypeScript web client and an Express-based GraphQL server. The server includes a PostgreSQL schema for freelancers, projects, milestones, and project updates. The client is currently the Vite starter screen, and the GraphQL API is a scaffold; the full project-management experience is not implemented yet.

## Getting Started

### Dependencies

* Node.js
* pnpm 9
* PostgreSQL, for database schema operations

### Installing

1. Clone or download this repository.
2. From the repository root, install the workspace dependencies:

   ```sh
   pnpm install
   ```

3. To use the server's database commands, create `packages/server/.env` and set your PostgreSQL connection string:

   ```env
   DATABASE_URL=postgres://USER:PASSWORD@localhost:5432/jejak
   ```

### Executing program

Start the client and server in separate terminals from the repository root:

```sh
pnpm --filter client dev
```

```sh
pnpm --filter server dev
```

The client runs at `http://localhost:5173` by default. The server listens at `http://localhost:4000/graphql`; set `PORT` in `packages/server/.env` to change the server port. The GraphQL endpoint includes the GraphiQL interface.

To push the server's Drizzle schema to the configured PostgreSQL database:

```sh
pnpm --filter server db:push
```

To open Drizzle Studio:

```sh
pnpm --filter server db:studio
```

## Help

* If a workspace command cannot find its package, run it from the repository root and check that `pnpm install` completed.
* If a database command fails to connect, verify that PostgreSQL is running and `DATABASE_URL` in `packages/server/.env` is correct.
* The client and server must both be started in separate terminals when developing the full application.

## Authors

Contributors have not been listed yet.

## Version History

* No releases yet.

## License

No project-level license has been specified.