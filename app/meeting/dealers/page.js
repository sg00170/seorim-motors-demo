import DealerFinder from './finder';
import {getDealer} from '../dealer-data';

export const metadata = { title: '대리점 찾기 | 서림모터스' };

export default async function Page({searchParams}) {
  const {dealer} = await searchParams;
  const initial = getDealer(dealer);
  return <DealerFinder key={initial.id} initialDealer={initial.id}/>;
}
