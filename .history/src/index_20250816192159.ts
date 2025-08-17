import { ApolloServer } from "apollo-server";
import { typeDefs } from "./schema";
import { resolvers } from "./resolvers";
import { makeContext } from "./auth/context";

async function start() {
  const server = new ApolloServer({
    typeDefs,
    resolvers,
    context: makeContext,
  });

  const { url } = await server.listen({ port: 4000 });
  console.log(`🚀 Server ready at ${url}`);
}

start();
