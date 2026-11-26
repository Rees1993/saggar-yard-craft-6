import { EntryContent } from '@ui/pages/Entry';
import type { EntryPageData } from '@ui/site-types';
import { SitePage, SiteLink } from '../SitePage';

export default function Entry({ page }: { page: EntryPageData }) {
    return <EntryContent page={page} Layout={SitePage} Link={SiteLink} />;
}
