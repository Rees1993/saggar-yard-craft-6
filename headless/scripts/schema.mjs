import { getIntrospectionQuery, buildClientSchema, printSchema } from 'graphql';
import { writeFile } from 'node:fs/promises';
process.loadEnvFile('.env');
const response = await fetch(process.env.GRAPHQL_URL, {
 method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${process.env.GRAPHQL_TOKEN}` },
 body: JSON.stringify({query: getIntrospectionQuery()}), signal: AbortSignal.timeout(15000),
});
const result = await response.json();
if (!response.ok || result.errors) throw Error('Schema introspection failed: ' + JSON.stringify(result.errors));
await writeFile('src/gql/schema.graphql', printSchema(buildClientSchema(result.data)));
console.log('Saved read-only GraphQL schema.');
