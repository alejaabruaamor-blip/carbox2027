import {createFileRoute,redirect,notFound} from '@tanstack/react-router';
export const Route=createFileRoute('/$')({beforeLoad:({params})=>{if(params._splat==='index')throw redirect({to:'/'});throw notFound();}});
