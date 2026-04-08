import db from "@/db/data";

export const resolvers = {
  Query: {
    games: () => db.games,
    authors: () => db.authors,
    reviews: () => db.reviews,
    review: (_, args) => db.reviews.find((review) => review.id === args.id),
    game: (_, args) => db.games.find((game) => game.id === args.id),
    author: (_, args) => db.authors.find((author) => author.id === args.id),
  },
};
