import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";

//bd
import db from "./_db.js";

//types
import { typeDefs } from "./schema.js";

const resolvers = {
  Query: {
    games() {
      return db.games;
    },
    authors() {
      return db.authors;
    },
    reviews() {
      return db.reviews;
    },
  },
};

//Server setup
const server = new ApolloServer({
  typeDefs,
  resolvers,
});

const {} = await startStandaloneServer(server, {
  listen: { port: 4000 },
});

console.log("Server ready at port:", 4000);
