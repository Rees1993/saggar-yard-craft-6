import type { CodegenConfig } from '@graphql-codegen/cli';
const config: CodegenConfig = {
    schema: 'src/gql/schema.graphql',
    documents: 'src/gql/queries.graphql',
    generates: { 'src/gql/generated.ts': { plugins: ['typescript-operations', 'typed-document-node'], config: {
        nonOptionalTypename: true, avoidOptionals: { field: true, object: true, inputValue: false }, useTypeImports: true,
        scalars: { DateTime: 'string', Number: 'number', QueryArgument: 'unknown' },
    } } },
};
export default config;
