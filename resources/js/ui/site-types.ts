import type { AnchorHTMLAttributes, ComponentType, ReactNode } from 'react';

export type SiteLinkProps = Pick<AnchorHTMLAttributes<HTMLAnchorElement>, 'children' | 'className' | 'rel' | 'aria-current' | 'aria-label'> & { href: string; onClick?: () => void };
export type SiteLinkComponent = ComponentType<SiteLinkProps>;

export interface SiteImageData {
    src: string;
    srcset: string;
    width: number;
    height: number;
    alt: string;
    position: string;
    placeholder: string | null;
}

export interface SiteCardData {
    title: string;
    url: string;
    section: string;
    permanent: boolean;
    date: { label: string; iso: string } | null;
    summary: string | null;
    image: SiteImageData | null;
}

export interface SiteData {
    name: string;
    language: string;
    homeUrl: string;
    nativePathPrefixes: string[];
    visitUrl: string;
    creditsUrl: string;
    aboutUrl: string;
    exhibitionsUrl: string;
    searchUrl: string;
    navigation: { title: string; url: string; current: boolean }[];
    settings: {
        locationName: string;
        openingHours: { days: string; hours: string }[];
        contactEmail: string;
        socialLinks: { network: string; url: string }[];
        summary: string;
        admission: string;
    };
}

export interface SitePaginationData {
    total: number;
    currentPage: number;
    totalPages: number;
    previous: string | null;
    next: string | null;
    pages: { number: number; url: string }[];
}

export interface BasePageData {
    title: string;
    description: string;
    canonical: string;
    socialType: string;
    noindex: boolean;
    site: SiteData;
    image: SiteImageData | null;
    socialImage: { url: string; alt: string } | null;
}

export interface ListingPageData extends BasePageData {
    intro: string;
    cards: SiteCardData[];
    pagination: SitePaginationData;
}

export interface DateData { label: string; iso: string }
export interface ActionData { url: string; label: string }
type BlockBase = { id: string; heading: string; caption: string };
export type BuilderBlock = BlockBase & (
    | { type: 'textBlock'; body: string }
    | { type: 'imageBlock'; image: SiteImageData | null }
    | { type: 'galleryBlock'; images: SiteImageData[] }
    | { type: 'quoteBlock'; quote: string; attribution: string | null }
    | { type: 'ctaBlock'; summary: string | null; link: ActionData | null }
    | { type: 'videoBlock'; url: string; poster: string | null }
    | { type: 'mapBlock'; latitude: number | null; longitude: number | null; location: string }
    | { type: 'hoursBlock'; hours: { days: string; hours: string }[] }
    | { type: 'relatedBlock'; eventList: boolean; cards: ProgrammeCardData[] }
);
export interface ProgrammeCardData extends SiteCardData { programmeDate?: DateData; year?: string }
export interface HomePageData extends BasePageData {
    words: string[];
    homeEyebrow: string;
    summary: string;
    tagline: string;
    intro: string;
    visitImage: SiteImageData | null;
    featured: SiteCardData[];
    blocks: BuilderBlock[];
}
interface EntryBaseData extends BasePageData {
    entryTitle: string;
    eyebrow: string;
    summary: string;
    breadcrumbs: { title: string; url: string }[];
    blocks: BuilderBlock[];
    body?: string;
    gallery?: SiteImageData[];
    related: { heading: string; cards: SiteCardData[] }[];
    topics: { title: string; url: string }[];
    contactEmail?: string;
    contactDemo?: boolean;
}
export type EntryPageData = EntryBaseData & (
    | { section: 'exhibitions'; facts: { permanent: boolean; start: DateData | null; end: DateData | null } }
    | { section: 'events'; facts: { date: DateData | null; location: string | null; booking: ActionData | null } }
    | { section: 'news'; facts: { date: DateData } }
    | { section: 'artists'; facts: { nationality: string } }
    | { section: 'pages' }
    | { section: 'topics'; cards: SiteCardData[]; pagination: SitePaginationData }
);
export interface SearchPageData extends BasePageData { q: string; cards?: SiteCardData[]; pagination?: SitePaginationData }
export interface CreditsPageData extends BasePageData { credits: { title: string; credit: string; url: string }[]; films: string[] }

export type SiteLayoutComponent = ComponentType<{ page: BasePageData; children: ReactNode }>;
