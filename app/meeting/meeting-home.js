'use client';

import Link from 'next/link';
import {useEffect, useRef, useState} from 'react';
import {dealers, getDealer} from './dealer-data';
import MeetingHeader from './header';
import s from './meeting.module.css';

const kinds = ['시승 신청', '구매 상담'];
const posts = [
  {channel: 'NAVER BLOG', title: '처음 시승하시는 분을 위한 방문 안내'},
  {channel: 'INSTAGRAM', title: '사진으로 둘러보는 한강 대리점'},
];

function DealerRail() {
  const rail = useRef(null);
  const [edges, setEdges] = useState({start: true, end: false});

  useEffect(() => {
    const el = rail.current;
    function update() {
      setEdges({start: el.scrollLeft < 2, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2});
    }
    const observer = new ResizeObserver(update);
    observer.observe(el);
    el.addEventListener('scroll', update, {passive: true});
    update();
    return () => { observer.disconnect(); el.removeEventListener('scroll', update); };
  }, []);

  function scroll(direction) {
    const el = rail.current;
    const step = el.children[1].offsetLeft - el.children[0].offsetLeft;
    el.scrollBy({left: direction * step, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
  }

  return <section className={s.block} id="dealers" aria-labelledby="dealers-title">
    <div className={s.heading}><h2 id="dealers-title">대리점 찾기</h2><Link className={s.textLink} href="/meeting/dealers">전체 대리점 보기 <span aria-hidden="true">↗</span></Link></div>
    <div className={s.rail} ref={rail} id="dealer-cards">
      {dealers.map(d => <Link key={d.id} className={s.card} href={'/meeting/dealers?dealer=' + d.id}>
        <img src={d.photo} alt="" loading="lazy"/><div className={s.caption}><small>{d.region} · {d.district}</small><strong>{d.name}</strong></div>
        <span className={s.cardArrow} aria-hidden="true">↗</span>
      </Link>)}
    </div>
    <div className={s.controls}>{[[-1,'이전 대리점','←'],[1,'다음 대리점','→']].map(([direction,label,icon]) =>
      <button type="button" key={label} aria-label={label} aria-controls="dealer-cards" disabled={direction < 0 ? edges.start : edges.end} onClick={() => scroll(direction)}>{icon}</button>)}</div>
  </section>;
}

export default function MeetingHome({initialDealer}) {
  const [dealer, setDealer] = useState(initialDealer);
  const [kind, setKind] = useState(kinds[0]);
  const [done, setDone] = useState(false);
  const [toast, setToast] = useState(0);
  const confirmation = useRef(null);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(0), 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  useEffect(() => { if (done) confirmation.current?.focus(); }, [done]);

  return <>
    <MeetingHeader overlay/>
    <main>
      <section className={s.hero} aria-label="서림모터스">
        <h1 className={s.visuallyHidden}>서림모터스</h1>
        <picture><source media="(max-aspect-ratio: 4/5)" srcSet="/meeting/drive.webp"/><img className={s.heroPhoto} src="/showroom.webp" alt="서림모터스 차량 이미지" fetchPriority="high"/></picture>
        <div className={s.heroButtons}>{kinds.map((type, i) =>
          <a key={type} href="#request" onClick={() => {setKind(type); setDone(false);}}>{i === 0 ? '시승 신청' : '구매 상담 신청'} <span aria-hidden="true">↘</span></a>)}</div>
      </section>
      <DealerRail/>
      <section id="request" className={s.booking} aria-labelledby="request-title"><div className={s.block}>
        <div><h2 id="request-title">시승·상담 신청</h2><p>방문하실 대리점과 상담 유형을 선택해 주세요.</p><small>데모에서는 예시 이름과 연락처만 사용해 주세요.</small></div>
        {done ? <div className={s.receipt} tabIndex={-1} ref={confirmation}><h3>신청 체험을 마쳤습니다.</h3><p>{getDealer(dealer).name} · {kind}</p><p>실제 예약이나 연락은 발생하지 않습니다.</p><button type="button" onClick={() => setDone(false)}>다시 신청해 보기</button></div> :
        <form className={s.form} onSubmit={e => {e.preventDefault(); setDone(true);}}>
          <div className={s.tabs} role="group" aria-label="신청 유형">{kinds.map(k => <button key={k} type="button" aria-pressed={kind === k} onClick={() => setKind(k)}>{k}</button>)}</div>
          <label>희망 대리점<select value={dealer} onChange={e => setDealer(e.target.value)}>{dealers.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}</select></label>
          <div className={s.fields}><label>성함<input required maxLength={30} pattern=".*\S.*" placeholder="홍길동" autoComplete="off"/></label>
          <label>연락처<input required type="tel" pattern="0[0-9]{1,2}(?:-| )?[0-9]{3,4}(?:-| )?[0-9]{4}" title="010-0000-0000 형식으로 입력해 주세요." placeholder="010-0000-0000" autoComplete="off"/></label></div>
          <label className={s.consent}><input type="checkbox" required/>입력 정보가 저장·전송되지 않는 데모임을 확인했습니다.</label>
          <button className={s.primary} type="submit">{kind === kinds[0] ? '시승 신청하기' : '구매 상담 신청하기'}</button>
        </form>}
      </div></section>
      <section id="news" className={s.block}><h2>대리점 소식</h2>
        {posts.map(post => <button className={s.newsRow} key={post.channel} onClick={() => setToast(t => t + 1)}><small>{post.channel}</small><strong>{post.title}</strong><span aria-hidden="true">↗</span></button>)}
      </section>
    </main>
    <div role="status" aria-live="polite" className={toast ? s.toast : s.visuallyHidden}>{toast > 0 && '추후 받아온 링크로 이동합니다'}</div>
  </>;
}
