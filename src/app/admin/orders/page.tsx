import { redirect } from 'next/navigation';

export default function LegacyAdminOrdersRedirect() {
  redirect('https://admin.nalmarafashion.com/orders');
}
