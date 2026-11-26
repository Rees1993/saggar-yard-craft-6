// Offline authoring check. A live plan still needs an explicitly linked Railway project.
import { createRailwayContext } from 'railway/iac';
process.env.SHOWCASE_DOMAIN ||= 'showcase.example.com';
const { default: config } = await import('./railway.ts');
const definition = await config(createRailwayContext({ environment: 'production' }));
console.log(`Railway authoring evaluated: ${definition.resources.length} resources; no remote changes.`);
