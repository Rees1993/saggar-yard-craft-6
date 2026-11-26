import { ListingContent } from '@ui/pages/Listing';
import type { ListingPageData } from '@ui/site-types';
import { SitePage, SiteLink } from '../SitePage';

export default function Listing({ page }: { page: ListingPageData }) {
    return <ListingContent page={page} Layout={SitePage} Link={SiteLink} />;
}
