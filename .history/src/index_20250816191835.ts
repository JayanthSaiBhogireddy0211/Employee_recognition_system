import { ApolloServer } from "apollo-server";
import { typeDefs } from "./schema";
import { resolvers } from "./resolvers";

/*************  ✨ Windsurf Command ⭐  *************/

/**
 * Starts the Apollo server and logs the server URL when it's ready.
 *
 * @return {Promise<void>} A promise that resolves when the server is ready.
 */
/*******  c5627360-9ba0-4ada-a82a-755bf2d76c56  *******/
async function start() {
  const server = new ApolloServer({ typeDefs, resolvers });
  const { url } = await server.listen({ port: 4000 }); // use 4001 if 4000 busy
  console.log(`🚀 Server ready at ${url}`);
}
start();
