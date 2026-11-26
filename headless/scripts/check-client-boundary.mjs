import { readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';

try { process.loadEnvFile('.env'); }
catch (error) { if (error.code !== 'ENOENT') throw error; }
const token = process.env.GRAPHQL_TOKEN;
if (!token || token.length < 16) throw new Error('Set a representative server credential before checking the client boundary.');

async function* files(directory) {
    for (const entry of await readdir(directory, { withFileTypes: true })) {
        const path = join(directory, entry.name);
        if (entry.isDirectory()) yield* files(path);
        else yield path;
    }
}
let count = 0;
for await (const path of files('.output/public')) {
    const content = await readFile(path);
    if (content.includes(Buffer.from(token))) throw new Error(`Server credential leaked into ${path}`);
    count++;
}
console.log(`Checked ${count} public build assets: no server credential leakage.`);
