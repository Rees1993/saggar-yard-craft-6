import { renderToStaticMarkup } from 'react-dom/server';
import { Builder } from '@ui/Builder';
import { blocks } from '../src/site-data';
import type { SiteLinkProps } from '@ui/site-types';
import type { PageQuery } from '../src/gql/generated';
function Anchor(props:SiteLinkProps){return <a {...props} />;}
export function render({entry,home,primary}:{entry:NonNullable<PageQuery['entry']>;home:string;primary:string}){
    const lead='image' in entry?entry.image[0]:null;
    return renderToStaticMarkup(<main><Builder blocks={blocks('pageBuilder' in entry?entry.pageBuilder:[],lead?.large??null,home,primary,Date.now())} Link={Anchor} /></main>);
}
