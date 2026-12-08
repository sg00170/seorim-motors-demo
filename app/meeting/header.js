import Link from 'next/link';
import s from './meeting.module.css';

export default function MeetingHeader({overlay = false}) {
  return <header className={overlay ? s.overlayHeader : s.header}>
    <Link className={s.brand} href="/meeting" aria-label="서림모터스 홈"><b aria-hidden="true">»</b> SEORIM MOTORS</Link>
    <nav className={s.nav} aria-label="주 메뉴">
      <Link href="/meeting/dealers">대리점 찾기</Link>
      <Link href="/meeting#request">시승·상담 신청</Link>
      <Link href="/meeting#news">대리점 소식</Link>
    </nav>
  </header>;
}
