import type { BasePageData, CreditsPageData, EntryPageData, HomePageData, ListingPageData, SearchPageData } from '@ui/site-types';
export type PageResult =
    | { kind: 'home'; page: HomePageData }
    | { kind: 'entry'; page: EntryPageData }
    | { kind: 'listing'; page: ListingPageData }
    | { kind: 'search'; page: SearchPageData }
    | { kind: 'credits'; page: CreditsPageData }
    | { kind: 'error'; status: 404; page: BasePageData }
    | { kind: 'unavailable'; status: 503; name: string };
