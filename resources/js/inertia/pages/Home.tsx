import { HomeContent } from '@ui/pages/Home';
import type { HomePageData } from '@ui/site-types';
import { SitePage, SiteLink } from '../SitePage';

export default function Home({ page }: { page: HomePageData }) {
    return <HomeContent page={page} Layout={SitePage} Link={SiteLink} />;
}
