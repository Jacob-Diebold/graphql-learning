import db, { type GameRow } from "@/db/data";
import type { Author, Game, Resolvers } from "@/generated/graphql";

export const resolvers: Resolvers = {
  Query: {
    games: () => db.games,
    authors: () => db.authors,
    reviews: () => db.reviews,
    review: (_, args) => db.reviews.find((review) => review.id === args.id) ?? null,
    game: (_, args) => db.games.find((game) => game.id === args.id) ?? null,
    author: (_, args) => db.authors.find((author) => author.id === args.id) ?? null,
  },
  Game: {
    reviews: (parent) => db.reviews.filter((review) => review.game_id === parent.id),
  },
  Review: {
    author: (parent) =>
      db.authors.find((author) => author.id === parent.author_id) as Author,
    game: (parent) => db.games.find((game) => game.id === parent.game_id) as Game,
  },
  Author: {
    reviews: (parent) => db.reviews.filter((reviews) => reviews.author_id === parent.id),
  },
  Mutation: {
    deleteGame: (_, args) => (db.games = db.games.filter((game) => game.id !== args.id)),
    addGame: (_, args) => {
      const newGame: GameRow = {
        ...args.game,
        id: Math.floor(Math.random() * 10000).toString(),
      };
      db.games.push(newGame);
      return newGame as Game;
    },
    updateGame: (_, args) => {
      let updated: GameRow | null = null;
      db.games = db.games.map((game) => {
        if (game.id !== args.id) {
          return game;
        }
        const next: GameRow = {
          ...game,
          ...(args.updates.title != null ? { title: args.updates.title } : {}),
          ...(args.updates.platform != null ? { platform: args.updates.platform } : {}),
        };
        updated = next;
        return next;
      });
      return (updated ?? null) as Game | null;
    },
  },
};
