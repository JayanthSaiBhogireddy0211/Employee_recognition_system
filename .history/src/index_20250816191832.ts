import { ApolloServer } from "apollo-server";
import { typeDefs } from "./schema";
import { resolvers } from "./resolvers";


async function start() {
  const server = new ApolloServer({ typeDefs, resolvers });
  const { url } = await server.listen({ port: 4000 }); // use 4001 if 4000 busy
  console.log(`🚀 Server ready at ${url}`);
}
start();
