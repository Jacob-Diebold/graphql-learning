import db, { type Game } from "@/db/data";

export const resolvers = {
  Query: {
    games: () => db.games,
    authors: () => db.authors,
    reviews: () => db.reviews,
    review: (_, args) => db.reviews.find((review) => review.id === args.id),
    game: (_, args) => db.games.find((game) => game.id === args.id),
    author: (_, args) => db.authors.find((author) => author.id === args.id),
  },
  Game: {
    reviews: (parent) => db.reviews.filter((review) => review.game_id === parent.id),
  },
  Review: {
    author: (parent) => db.authors.find((author) => author.id === parent.author_id),
    game: (parent) => db.games.find((game) => game.id === parent.game_id),
  },
  Author: {
    reviews: (parent) => db.reviews.filter((reviews) => reviews.author_id === parent.id),
  },
  Mutation: {
    deleteGame: (_, args) => (db.games = db.games.filter((game) => game.id !== args.id)),
    addGame: (_, args) => {
      const newGame = {
        ...args.game,
        id: Math.floor(Math.random() * 10000).toString(),
      };
      db.games.push(newGame);
      return newGame;
    },
    updateGame: (_, args) => {
      let updated: Game | undefined;
      db.games = db.games.map((game) => {
        if (game.id !== args.id) {
          return game;
        }
        updated = { ...game, ...args.updates };
        return updated;
      });
      return updated;
    },
  },
};
