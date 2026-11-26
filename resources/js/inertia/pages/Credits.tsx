import { CreditsContent } from '@ui/pages/Credits';
import type { CreditsPageData } from '@ui/site-types';
import { SitePage, SiteLink } from '../SitePage';

export default function Credits({ page }: { page: CreditsPageData }) {
    return <CreditsContent page={page} Layout={SitePage} Link={SiteLink} />;
}
