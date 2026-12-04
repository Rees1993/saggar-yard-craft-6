/// <reference types="vite/client" />
import { useEffect } from 'react';
import type { ReactNode } from 'react';
import { HeadContent, Outlet, Scripts, createRootRoute, useRouter } from '@tanstack/react-router';
import type { BasePageData } from '@ui/site-types';
import appCss from '../../../resources/css/app.css?url';
import interTightFont from '@fontsource-variable/inter-tight/files/inter-tight-latin-wght-normal.woff2?url';
import playfairFont from '@fontsource-variable/playfair-display/files/playfair-display-latin-wght-normal.woff2?url';
import { Missing, Unavailable } from '../ErrorPage';
import { missingHead, unavailableHead } from '../page-head';
import { showcaseName } from '../showcase';

export const Route = createRootRoute({
    validateSearch: (search: Record<string, unknown>): Record<string, string> => Object.fromEntries(Object.entries(search).filter(([,value])=>typeof value==='string').map(([key,value])=>[key,String(value)])),
    head: ({matches}) => {
        const error = matches.find(match=>match.error)?.error;
        const missing = missingHead(error);
        const head = error && !missing.meta.length ? {...unavailableHead(showcaseName,500),links:[]} : missing;
        return {meta:[{charSet:'utf-8'},{name:'viewport',content:'width=device-width, initial-scale=1'},...(head.meta??[])],links:[{rel:'preload',href:interTightFont,as:'font',type:'font/woff2',crossOrigin:'anonymous'},{rel:'preload',href:playfairFont,as:'font',type:'font/woff2',crossOrigin:'anonymous'},{rel:'stylesheet',href:appCss},...(head.links??[])]};
    },
    shellComponent: RootDocument,
    component: Outlet,
    notFoundComponent: ({data}) => data && typeof data==='object' && 'site' in data ? <Missing page={data as BasePageData} /> : <Unavailable name={showcaseName} />,
    errorComponent: () => <Unavailable name={showcaseName} status={500} />,
});
function NavigationAnnouncements(){
    const router=useRouter();
    useEffect(()=>{
        let frame=0;
        const unsubscribe=router.subscribe('onRendered',event=>{
            const from=event.fromLocation;
            if(!from||from.href===event.toLocation.href)return;
            cancelAnimationFrame(frame);
            const region=document.getElementById('page-announcement');
            if(region)region.textContent='';
            frame=requestAnimationFrame(()=>{
                if(region)region.textContent=document.querySelector('[aria-label="Search results"] h2')?.textContent??document.querySelector('main h1')?.textContent??document.title;
                if(event.toLocation.hash)return;
                const active=document.activeElement;
                if(from.pathname===event.toLocation.pathname&&active instanceof HTMLElement&&active.matches('input,textarea,select'))return;
                document.getElementById('main')?.focus({preventScroll:true});
            });
        });
        return ()=>{unsubscribe();cancelAnimationFrame(frame);};
    },[router]);
    return <div id="page-announcement" className="sr-only" role="status" aria-atomic="true" />;
}
function RootDocument({children}:{children:ReactNode}){
    return <html lang="en-GB"><head><HeadContent /></head><body className="bg-paper font-sans leading-normal text-ink antialiased has-[dialog[open]]:overflow-hidden">{children}<NavigationAnnouncements /><Scripts /></body></html>;
}
