import Link from 'next/link';
import styles from './meeting.module.css';

export const metadata = {
  title: '서림모터스 | 대리점 안내와 시승·상담 신청',
  description: '지역별 대리점을 찾아보고 시승과 구매 상담을 신청하는 미팅용 데모입니다.',
};

export default function MeetingLayout({children}) {
  return <div className={styles.site}>
    {children}
    <footer className={styles.footer}><Link href="/meeting">SEORIM MOTORS</Link><small>가상의 대리점과 차량으로 구성한 미팅용 데모입니다.</small></footer>
  </div>;
}
