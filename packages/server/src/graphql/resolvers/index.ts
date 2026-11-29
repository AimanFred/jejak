import { loadFilesSync } from "@graphql-tools/load-files";
import { mergeResolvers } from "@graphql-tools/merge";

// joining all resolvers files in a single file
const resolversArray = loadFilesSync(__dirname, {
    ignoreIndex: true,
});

const resolvers = mergeResolvers(resolversArray);

export default resolvers;
