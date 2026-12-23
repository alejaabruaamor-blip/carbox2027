import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/components/store/catalog';
import { CheckoutPage } from '@/components/store/checkout-page';
export const Route=createFileRoute('/checkout')({head:()=>({...pageHead('Checkout | CARBOX BRASIL','Confira a personalização e as informações de entrega do seu pedido.'),meta:[...pageHead('Checkout | CARBOX BRASIL','Confira a personalização e as informações de entrega do seu pedido.').meta,{name:'robots',content:'noindex,nofollow'}]}),component:CheckoutPage});