import express from "express";
import { createSchema, createYoga } from "graphql-yoga";
import "dotenv/config";
import { schema } from "./graphql/schema";

const app = express();

const yoga = createYoga({
  schema,
  graphiql: true,
});

app.use(yoga.graphqlEndpoint, yoga);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}/graphql`);
});
