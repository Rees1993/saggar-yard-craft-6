import '@tanstack/react-start/server-only';
import { graphql, previewFromUrl, type Preview } from './graphql.server';
import { PageDocument, SettingsDocument, CollectionDocument, CreditsDocument } from './gql/generated';
import type { CardFragment, CollectionQueryVariables, PageQuery, SettingsQuery } from './gql/generated';
import type { BasePageData, EntryPageData, SiteData } from '@ui/site-types';
import type { PageResult } from './page-types';
import { blocks, card, date, image, localLink, pagination, rendererUrl } from './site-data';
import listings from '@ui/listings.json';
import { showcaseName, renderers } from './showcase';

const home = renderers.find(r=>r.key==='headless')!.url;
const primary = renderers.find(r=>r.key==='twig')!.url;
const publicSections = ['exhibitions','events','news','artists','pages','topics'];
const description = 'Exhibitions, workshops and stories from The Saggar Yard, a museum of ceramics and making in Stoke-on-Trent.';
type Entry = NonNullable<PageQuery['entry']>;

function site(settings: SettingsQuery['entry'], path: string): SiteData {
    const s = settings?.__typename === 'siteSettings_Entry' ? settings : null;
    const links = [{title:'Exhibitions',uri:'exhibitions'}, {title:'Events',uri:'events'}, {title:'Journal',uri:'news'}, ...(s?.navigation ?? []).flatMap(n => n ? [{title:n.title ?? '',uri:n.uri ?? ''}]:[]), {title:'Search',uri:'search'}];
    return { name: showcaseName, language: settings?.language ?? 'en-GB', homeUrl: rendererUrl(home), nativePathPrefixes: ['admin','actions','api','up','.well-known','storage','build','vendor','cpresources'], visitUrl: rendererUrl(home,'visit'), aboutUrl: rendererUrl(home,'about'), exhibitionsUrl: rendererUrl(home,'exhibitions'), searchUrl: rendererUrl(home,'search'), creditsUrl: rendererUrl(home,'credits'), navigation: links.map(l=>({title:l.title,url:rendererUrl(home,l.uri),current:path===l.uri||path.startsWith(l.uri+'/')})), settings: {
        locationName: s?.locationName ?? '', openingHours: (s?.openingHours ?? []).flatMap(r=>r?[{days:r.days??'',hours:r.hours??''}]:[]), contactEmail:s?.contactEmail??'', socialLinks:(s?.socialLinks??[]).flatMap(r=>r?[{network:r.network??'',url:r.url??''}]:[]), summary:s?.summary??'', admission:s?.admission??'',
    } };
}
function base(title: string, path: string, site: SiteData, query: URLSearchParams, entry?: Entry): BasePageData {
    const lead = entry && 'image' in entry ? entry.image[0] : null;
    const pageNumber = query.get('page');
    const canonical = (entry?.url || rendererUrl(primary,path)) + (pageNumber && /^[1-9][0-9]*$/.test(pageNumber) && pageNumber!=='1' ? `?page=${pageNumber}` : '');
    return { title, description: entry && 'summary' in entry ? entry.summary ?? description : description, canonical, site, image: image(lead,entry?.sectionHandle==='home'?'50% 50%':undefined), socialImage: lead && 'socialUrl' in lead && lead.socialUrl ? {url:lead.socialUrl,alt:lead.alt??''}:null, socialType:entry?.__typename==='newsArticle_Entry'?'article':'website', noindex:!!query.get("token") };
}
const cards = (entries: (CardFragment|null)[]|null) => (entries??[]).flatMap(e=>e?[card(e,home)]:[]);
async function collection(variables: CollectionQueryVariables, path: string, query: URLSearchParams, preview?: Preview) {
    const requested = query.get('page') ?? '1';
    const number = /^\d+$/.test(requested) ? Math.max(1,Number(requested)) : 1;
    if (!Number.isSafeInteger(number) || number > 357913941) return null;
    const result = await graphql(CollectionDocument,{...variables,limit:6,offset:(number-1)*6},preview);
    if (number>Math.max(1,Math.ceil(result.entryCount/6))) return null;
    return { cards:cards(result.entries),pagination:pagination(result.entryCount,number,rendererUrl(home,path),query) };
}
async function related(section: string, id: string, field: string, order: string, preview?: Preview) {
    return cards((await graphql(CollectionDocument,{sections:[section],related:[{id:[id],relatedViaField:[field]}],order,limit:null,offset:0},preview)).entries);
}

export async function resolvePage(url: string): Promise<PageResult> {
    const request = new URL(url,'https://headless.invalid');
    let path: string;
    try { path = decodeURIComponent(request.pathname).replace(/^\/+|\/+$/g,''); } catch { path='__invalid_uri__'; }
    const query = request.searchParams;
    const preview = previewFromUrl(request);
    const now = Date.now();
    const listing = Object.hasOwn(listings,path) ? listings[path as keyof typeof listings] : null;
    const content = listing || ['search','credits'].includes(path)
        ? null
        : await graphql(PageDocument, { uri: [path || '__home__'] }, preview);
    const settings = content ? content.settings : (await graphql(SettingsDocument, {}, preview)).entry;
    const siteData = site(settings,path);
    const missing = (): PageResult => ({kind:'error',status:404,page:{...base('Page not found',path,siteData,query),noindex:true}});
    if (listing) {
        const result = await collection({sections:[path],order:listing.order+', elements.id asc',eventDate:path==='events'?['>= '+new Date(now).toISOString()]:null},path,query,preview);
        return result ? {kind:'listing',page:{...base(listing.title,path,siteData,query),intro:listing.intro,...result}} : missing();
    }
    if (path==='search') {
        const q = Array.from((query.get('q') ?? '').trim()).slice(0,200).join('');
        const result = q ? await collection({sections:publicSections,order:'score',search:q},path,query,preview) : {};
        return result ? {kind:'search',page:{...base('Search',path,siteData,query),noindex:true,q,...result}} : missing();
    }
    if (path==='credits') {
        const result = await graphql(CreditsDocument,{},preview);
        return {kind:'credits',page:{...base('Photography & credits',path,siteData,query),credits:(result.assets??[]).flatMap(a=>a?[{title:a.title??'',credit:'credit' in a?a.credit??'':'',url:a.url??''}]:[]),films:(result.entries??[]).flatMap(e=>e&&'caption'in e&&e.caption?[e.caption]:[])}};
    }
    const e = content?.entry;
    if (!e) return missing();
    const page = base(e.sectionHandle==='home'?showcaseName:e.title??'',path,siteData,query,e);
    const lead = 'image' in e ? e.image[0] : null;
    const builder = blocks('pageBuilder' in e?e.pageBuilder:[],lead?.large??null,home,primary,now);
    if (e.__typename==='home_Entry') return {kind:'home',page:{...page,words:(e.heading||e.title||'').trim().split(/ +/).filter(Boolean),homeEyebrow:e.eyebrow??'',summary:e.summary??'',tagline:e.tagline??'',intro:e.intro??'',visitImage:image(e.visitImage[0]),featured:cards(e.featuredEntries),blocks:builder}};
    const listTitle = {exhibitions:'Exhibitions',events:'Events',news:'Journal'}[e.sectionHandle??''];
    const common = {...page,entryTitle:e.title??'',summary:'summary'in e?e.summary??'':'',eyebrow:e.sectionHandle==='pages'?showcaseName:e.section?.name??'',blocks:builder,related:[],topics:'topics'in e?e.topics.flatMap(t=>t?[{title:t.title??'',url:rendererUrl(home,t.uri??'')}]:[]):[],breadcrumbs:[...(listTitle?[{title:listTitle,url:rendererUrl(home,e.sectionHandle??'')}]:[]),...e.ancestors.map(a=>({title:a.title??'',url:rendererUrl(home,a.uri??'')}))]};
    let result: EntryPageData;
    switch(e.__typename) {
        case 'exhibition_Entry': result={...common,section:'exhibitions',facts:{permanent:!!e.permanent,start:date(e.startDate,'long'),end:date(e.endDate,'long')},related:[{heading:'Meet the makers',cards:cards(e.artists)},{heading:'Alongside the exhibition',cards:await related('events',e.id!,'exhibition','eventDate asc',preview)}]};break;
        case 'event_Entry': result={...common,section:'events',facts:{date:date(e.eventDate,'event'),location:e.locationName,booking:localLink(e.linkField,home,primary,'Book your place')},related:[{heading:'Part of the exhibition',cards:cards(e.exhibition)}]};break;
        case 'newsArticle_Entry': result={...common,section:'news',facts:{date:date(e.postDate,'news')!},body:e.body??'',related:[{heading:'Related stories & events',cards:cards(e.relatedEntries)}]};break;
        case 'artist_Entry': result={...common,section:'artists',facts:{nationality:e.nationality&&/^[A-Z]{2}$/.test(e.nationality)?new Intl.DisplayNames(['en'],{type:'region'}).of(e.nationality)??e.nationality:e.nationality??''},body:e.body??'',gallery:e.images.flatMap(i=>{const v=image(i);return v?[v]:[];}),related:[{heading:'In the galleries',cards:await related('exhibitions',e.id!,'artists','startDate desc',preview)}]};break;
        case 'page_Entry': result={...common,section:'pages',related:[{heading:'Explore '+(e.title??'').toLowerCase(),cards:cards(e.children)}],contactDemo:e.slug==='contact',contactEmail:e.slug==='contact'?siteData.settings.contactEmail:''};break;
        case 'topic_Entry': {
            const related = await collection({sections:['exhibitions','events','news'],related:[{id:[e.id],relatedViaField:['topics']}]},path,query,preview);
            if(!related)return missing();result={...common,section:'topics',...related};break;
        }
        default:return missing();
    }
    return {kind:'entry',page:result};
}
