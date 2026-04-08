import type { CodegenConfig } from "@graphql-codegen/cli";

const config: CodegenConfig = {
  overwrite: true,
  schema: "./schema.graphql",
  generates: {
    "src/generated/graphql.ts": {
      plugins: ["typescript", "typescript-resolvers"],
      config: {
        mappers: {
          Game: "../db/data#GameRow",
          Author: "../db/data#AuthorRow",
          Review: "../db/data#ReviewRow",
        },
      },
    },
  },
};

export default config;
