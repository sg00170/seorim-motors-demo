import MeetingHome from './meeting-home';
import { getDealer } from './dealer-data';

export default async function Page({searchParams}) {
  const {dealer} = await searchParams;
  const initial = getDealer(dealer);
  return <MeetingHome key={initial.id} initialDealer={initial.id}/>;
}
