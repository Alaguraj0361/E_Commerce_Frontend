import { redirect } from 'next/navigation';

export default function BestSellersRedirectPage() {
  redirect('/shop?filter=best-sellers');
}
