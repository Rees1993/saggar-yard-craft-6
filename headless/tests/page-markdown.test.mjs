import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'vite';
import { fileURLToPath } from 'node:url';

for(const type of ['newsArticle_Entry','artist_Entry']) {
    test(`${type} uses portable body HTML unchanged at the GraphQL page boundary`,async t=>{
        const server=await createServer({
            configFile:false,optimizeDeps:{noDiscovery:true,include:[]},
            resolve:{alias:{'@ui':fileURLToPath(new URL('../../resources/js/ui',import.meta.url))}},
            define:{
                'import.meta.env.VITE_TWIG_URL':JSON.stringify('https://twig.example'),
                'import.meta.env.VITE_HEADLESS_URL':JSON.stringify('https://headless.example'),
            },
            server:{middlewareMode:true,hmr:false,ws:false},
            appType:'custom',
        });
        t.after(()=>server.close());
        const {resolvePage}=await server.ssrLoadModule('/src/pages.server.ts');
        const oldUrl=process.env.GRAPHQL_URL;const oldToken=process.env.GRAPHQL_TOKEN;
        process.env.GRAPHQL_URL='https://cms.example/api';process.env.GRAPHQL_TOKEN='test-credential';
        t.after(()=>{
            if(oldUrl===undefined)delete process.env.GRAPHQL_URL;else process.env.GRAPHQL_URL=oldUrl;
            if(oldToken===undefined)delete process.env.GRAPHQL_TOKEN;else process.env.GRAPHQL_TOKEN=oldToken;
        });
        const operations = [];
        t.mock.method(globalThis,'fetch',async (url,options)=>{
            assert.equal(url,'https://cms.example/api');
            const {query}=JSON.parse(options.body);
            const entry={__typename:type,id:'1',title:'Story',uri:'story',slug:'story',sectionHandle:type==='artist_Entry'?'artists':'news',section:{name:'Stories'},summary:'',image:[],ancestors:[],topics:[],postDate:'2026-11-16T12:00:00Z',body:'<p><a href="/visit">Visit</a></p>',relatedEntries:[],images:[],nationality:null};
            const operation = query.match(/query (\w+)/)?.[1];
            operations.push(operation);
            const settings = { __typename: 'siteSettings_Entry', language: 'en-GB', navigation: [] };
            const data = operation === 'Page' ? { entry, settings } : { entries: [], entryCount: 0 };
            return new Response(JSON.stringify({data}),{headers:{'Content-Type':'application/json'}});
        });
        const result=await resolvePage('/story');
        assert.equal(result.kind,'entry');
        assert.equal(result.page.body,'<p><a href="/visit">Visit</a></p>');
        assert.deepEqual(operations, type === 'artist_Entry' ? ['Page', 'Collection'] : ['Page']);
    });
}
