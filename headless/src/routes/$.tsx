// Phase 0: every path renders the shared placeholder. Phase 5 adds real routes backed by GraphQL.
import { createFileRoute, useLocation } from '@tanstack/react-router';
import { Placeholder } from '@ui/Placeholder';
import { Switcher } from '@ui/Switcher';
import { renderers, showcaseFor, showcaseName } from '../showcase';

export const Route = createFileRoute('/$')({
    component: PlaceholderPage,
});

function PlaceholderPage() {
    const { pathname } = useLocation();

    return (
        <>
            <Switcher showcase={showcaseFor(pathname)} />
            <Placeholder name={showcaseName} path={pathname} renderer={renderers.find((r) => r.key === 'headless')} />
        </>
    );
}
