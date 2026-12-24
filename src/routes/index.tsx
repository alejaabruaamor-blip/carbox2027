import { createFileRoute } from '@tanstack/react-router';
import { ImportedHtml } from '@/components/store/imported-html';
import { store, pageHead } from '@/components/store/catalog';
import { Novelties } from '@/components/store/novelties';
export const Route = createFileRoute('/')({head:()=>pageHead('CARBOX BRASIL','Conheça os produtos e ofertas da CARBOX BRASIL.'),component:Index});
function Index(){return <ImportedHtml html={store.home} highlights={<Novelties/>}/>;}
