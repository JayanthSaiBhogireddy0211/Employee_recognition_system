import { ApolloServer } from "apollo-server";
import { typeDefs } from "./schema";

const resolvers = {
  Query: {
    hello: () => "Hello world!",
  },
};

async function start() {
  const server = new ApolloServer({
    typeDefs,
    resolvers,
  });

  const { url } = await server.listen({ port: 4000 });
  console.log(`🚀 Server ready at ${url}`);
}

start();
