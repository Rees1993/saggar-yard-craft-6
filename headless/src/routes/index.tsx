import { createFileRoute } from '@tanstack/react-router';
import { HomeContent } from '@ui/pages/Home';
import { loadPage } from '../pages.functions';
import { Missing, Unavailable } from '../ErrorPage';
import { SitePage, SiteLink } from '../SitePage';
import { pageHead, missingHead, unavailableHead } from '../page-head';
export const Route = createFileRoute('/')({
    loaderDeps: ({ search }) => search,
    loader: ({ location }) => loadPage({data:{url:location.pathname+location.searchStr}}),
    head: ({loaderData,match}) => loaderData ? ('page' in loaderData ? pageHead(loaderData.page) : unavailableHead(loaderData.name)) : missingHead(match.error),
    component: HomeRoute,
});

function HomeRoute() {
    const result = Route.useLoaderData();
    switch (result.kind) {
        case 'home': return <HomeContent page={result.page} Layout={SitePage} Link={SiteLink} />;
        case 'error': return <Missing page={result.page} />;
        case 'unavailable': return <Unavailable name={result.name} />;
        default: throw new Error('Unexpected homepage result.');
    }
}
