import { redirect } from 'next/navigation';
import { defaultData } from '@/lib/data';

export default function Page() {
  redirect(`/passport/${defaultData.stones[0].code}`);
}
