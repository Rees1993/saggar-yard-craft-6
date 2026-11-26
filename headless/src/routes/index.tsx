import { createFileRoute } from '@tanstack/react-router';
import { loadPage } from '../pages.functions';
import { Page } from '../Page';
import { pageHead, missingHead, unavailableHead } from '../page-head';
export const Route = createFileRoute('/')({
    loaderDeps: ({ search }) => search,
    loader: ({ location }) => loadPage({data:{url:location.pathname+location.searchStr}}),
    head: ({loaderData,match}) => loaderData ? ('page' in loaderData ? pageHead(loaderData.page) : unavailableHead(loaderData.name)) : missingHead(match.error),
    component: () => <Page result={Route.useLoaderData()} />,
});
