import { createFileRoute, notFound } from '@tanstack/react-router';
import { loadPage } from '../pages.functions';
import { Page } from '../Page';
import { pageHead, missingHead, unavailableHead } from '../page-head';
export const Route = createFileRoute('/$')({
    loaderDeps: ({ search }) => search,
    loader: async ({ location }) => {
        const result = await loadPage({data:{url:location.pathname+location.searchStr}});
        if(result.kind==='error')throw notFound({data:result.page});
        return result;
    },
    head: ({loaderData,match}) => loaderData ? ('page' in loaderData ? pageHead(loaderData.page) : unavailableHead(loaderData.name)) : missingHead(match.error),
    component: () => <Page result={Route.useLoaderData()} />,
});
