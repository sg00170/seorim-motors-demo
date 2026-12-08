'use client';

import Link from 'next/link';
import {useState} from 'react';
import MeetingHeader from '../header';
import {dealers} from '../dealer-data';
import s from '../meeting.module.css';

const regions = ['전체', ...new Set(dealers.map(d => d.region))];

function Diagram({matches, selected, choose}) {
  return <div className={s.map} role="group" aria-label="대리점 위치 약도">
    <svg viewBox="0 0 600 390" preserveAspectRatio="none" aria-hidden="true">
      <defs><pattern id="blocks" width="70" height="48" patternTransform="rotate(-15)" patternUnits="userSpaceOnUse"><rect width="70" height="48" fill="#e6e4da"/><rect x="3" y="3" width="41" height="37" rx="4" fill="#dbdacf"/><path d="M0 0H70M0 0V48" stroke="#fbfaf5" strokeWidth="8"/></pattern></defs>
      <rect width="600" height="390" fill="url(#blocks)"/>
      <path d="M0 45Q66 44 97 0H0ZM460 0Q407 36 456 71T600 28V0ZM0 322Q128 272 150 390H0ZM585 225Q515 239 539 319L600 338Z" fill="#c9d4be"/>
      <path d="M-20 132C120 247 197 214 269 169S397 103 452 131S550 186 625 115" fill="none" stroke="#aac8ce" strokeWidth="28"/>
      <g fill="none" stroke="#fffdf7" strokeWidth="7"><path d="M80 -20L147 145L256 234L294 410"/><path d="M-10 271L141 238L340 218L600 260"/><path d="M250 -8L337 120L391 212L430 395"/><path d="M610 52L416 66L274 95L119 84L-10 105"/></g>
    </svg>
    <small className={s.mapLabel}>대리점 위치 · 예시 약도</small>
    {matches.map(d => <button key={d.id} type="button" style={{left:d.x+'%',top:d.y+'%'}} className={s.pin} aria-label={d.name + ' 위치 선택'} aria-pressed={d.id === selected?.id} onClick={() => choose(d.id)}>{d.name.split(' ')[0]}</button>)}
  </div>;
}

export default function DealerFinder({initialDealer}) {
  const [region,setRegion] = useState('전체');
  const [query,setQuery] = useState('');
  const [selectedId,setSelectedId] = useState(initialDealer);
  const normalize = value => value.replace(/\s/g,'').toLowerCase();
  const matches = dealers.filter(d => (region === '전체' || d.region === region) && normalize([d.name,d.region,d.district,d.road,d.station].join(' ')).includes(normalize(query)));
  const selected = matches.find(d => d.id === selectedId) ?? matches[0];
  function reset() { setRegion('전체'); setQuery(''); setSelectedId(initialDealer); }

  return <>
    <MeetingHeader/>
    <main className={s.finder}>
      <Link className={s.back} href="/meeting#dealers">← 메인으로</Link>
      <h1>대리점 찾기</h1>
      <div className={s.finderGrid}>
        <div className={s.searchPanel}>
          <label htmlFor="dealer-query">대리점명 또는 주소</label>
          <input id="dealer-query" type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="예: 숲길, 성동구, 정자역"/>
          <div className={s.filters} role="group" aria-label="지역 선택">{regions.map(r => <button type="button" aria-pressed={region===r} key={r} onClick={() => setRegion(r)}>{r}</button>)}</div>
          <p aria-live="polite">검색 결과 <b>{matches.length}곳</b></p>
          <div className={s.list}>{matches.map(d => <button key={d.id} type="button" aria-pressed={d.id === selected?.id} onClick={() => setSelectedId(d.id)}>
            <span><strong>{d.name}</strong><small>{d.region} {d.district} {d.road}</small></span><span aria-hidden="true">→</span>
          </button>)}</div>
          {!matches.length && <div className={s.empty}>검색 결과가 없습니다. <button onClick={reset}>전체 대리점 보기</button></div>}
        </div>
        <div><Diagram matches={matches} selected={selected} choose={setSelectedId}/>
          {selected && <article className={s.detail} aria-label="선택한 대리점">
            <img src={selected.photo} alt={selected.name + ' 외관 시안'}/>
            <div><h2>{selected.name}</h2><p>{selected.region} {selected.district} {selected.road} · {selected.station} 인근</p>
              <div className={s.actions}><Link href={'/meeting?dealer='+selected.id+'#request'}>시승·상담 신청 ↗</Link><a href={'https://map.naver.com/p/search/'+encodeURIComponent(selected.station)} target="_blank" rel="noreferrer">{selected.station} 지도 보기 ↗</a></div>
            </div>
          </article>}
        </div>
      </div>
    </main>
  </>;
}
