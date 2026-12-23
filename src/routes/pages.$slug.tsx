import { createFileRoute, Link } from '@tanstack/react-router';
import {pageHead} from '@/components/store/catalog';
export const Route=createFileRoute('/pages/$slug')({head:()=>pageHead('Informações | CARBOX BRASIL','Informações e atendimento da CARBOX BRASIL.'),component:Info});
function Info(){const {slug}=Route.useParams();return <main className="container store-empty"><h1>{slug==='rastreio'?'Rastrear meu pedido':'Políticas da loja'}</h1><p>{slug==='rastreio'?'O rastreamento de pedidos ainda não está conectado nesta prévia.':'As páginas completas de políticas não foram incluídas nos arquivos enviados.'}</p><p>Para informações, entre em contato pelo e-mail <a href="mailto:Suporte@carboxbrasil.com">Suporte@carboxbrasil.com</a>.</p><Link to="/">Voltar à loja</Link></main>}
