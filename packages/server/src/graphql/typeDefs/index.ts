import { loadFilesSync } from "@graphql-tools/load-files";
import { mergeTypeDefs } from "@graphql-tools/merge";

// joining all typeDefs files in a single file
const typesArray = loadFilesSync(__dirname, {
    recursive: true,
    ignoreIndex: true,
    extensions: ["graphql", "gql"],
});

const typeDefs = mergeTypeDefs(typesArray);

export default typeDefs;
