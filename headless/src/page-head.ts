import type { BasePageData } from '@ui/site-types';

export function pageHead(page: BasePageData) {
    const title = page.title === page.site.name ? page.title : `${page.title} · ${page.site.name}`;
    return { meta: [
        {title}, {name:'description',content:page.description},
        {property:'og:title',content:page.title},{property:'og:description',content:page.description},{property:'og:type',content:page.socialType},{property:'og:url',content:page.canonical},{property:'og:site_name',content:page.site.name},
        ...(page.socialImage?[{property:'og:image',content:page.socialImage.url},{property:'og:image:width',content:'1200'},{property:'og:image:height',content:'630'},{property:'og:image:alt',content:page.socialImage.alt}]:[]),
        ...(page.noindex?[{name:'robots',content:'noindex, follow'}]:[]),{name:'twitter:card',content:'summary_large_image'},{name:'theme-color',content:'#f6f0e6'},
    ],links:[{rel:'canonical',href:page.canonical},{rel:'icon',href:'/favicon.ico'}] };
}

export function unavailableHead(name: string, status: 500 | 503 = 503) {
    return {meta:[{title:`${status===503?'Back soon':'Something went wrong'} · ${name}`},{name:'robots',content:'noindex, follow'},{name:'theme-color',content:'#f6f0e6'}]};
}
export function missingHead(error: unknown) {
    if(error && typeof error==='object' && 'data' in error && error.data && typeof error.data==='object' && 'site' in error.data && 'title' in error.data) return pageHead(error.data as BasePageData);
    return {meta:[],links:[]};
}
