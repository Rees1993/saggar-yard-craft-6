import { createServer } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
let input=''; for await(const chunk of process.stdin) input+=chunk;
const server=await createServer({configFile:false,optimizeDeps:{noDiscovery:true,include:[]},plugins:[react()],resolve:{alias:{'@ui':fileURLToPath(new URL('../../resources/js/ui',import.meta.url))},dedupe:['react','react-dom']},server:{middlewareMode:true},appType:'custom'});
try { const module=await server.ssrLoadModule('/tests/render-builder.tsx'); console.log(module.render(JSON.parse(input))); }
finally {await server.close();}
