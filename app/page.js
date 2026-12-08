"use client";

import { useState, useRef } from "react";

const stores = [
  { name: "한강 전시장", district: "서울 용산구", landmark: "용산역" },
  { name: "숲길 전시장", district: "서울 성동구", landmark: "서울숲역" },
];

const posts = [
  { channel: "NAVER BLOG", title: "처음 시승하시는 분을 위한 방문 안내", body: "전시장을 선택하고 희망 차종이나 궁금한 점을 정리해 보세요. 방문 전 담당자와 시승 가능 시간, 준비물을 확인하시면 여유롭게 차량을 둘러보실 수 있습니다." },
  { channel: "INSTAGRAM", title: "사진으로 둘러보는 한강 전시장", body: "햇살이 드는 전시장 앞에서 만난 버건디 세단. 차체의 곡선과 색감을 가까이에서 살펴보세요.", photo: true },
];

export default function DealerDemo() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [kind, setKind] = useState("시승 신청");
  const [store, setStore] = useState(stores[0].name);
  const [receipt, setReceipt] = useState(null);
  const [story, setStory] = useState(posts[0]);
  const newsDialog = useRef(null);
  const menuButton = useRef(null);
  const receiptHeading = useRef(null);

  function submitRequest(event) {
    event.preventDefault();
    setReceipt({ store, kind });
    requestAnimationFrame(() => receiptHeading.current?.focus());
  }

  function openStory(post) {
    setStory(post);
    newsDialog.current.showModal();
  }

  return (
    <>
      <header onKeyDown={event => {
        if (event.key === "Escape") {
          setMenuOpen(false);
          menuButton.current?.focus();
        }
      }}>
        <div className="header-inner">
          <a className="brand" href="#home" onClick={() => setMenuOpen(false)}><b aria-hidden="true">❯❯</b> SEORIM MOTORS</a>
          <button ref={menuButton} className="menu-toggle" aria-label="메뉴" aria-expanded={menuOpen} aria-controls="navigation" onClick={() => setMenuOpen(!menuOpen)}><span/><span/></button>
          <nav id="navigation" className={menuOpen ? "open" : ""} aria-label="주 메뉴">
            {[["stores","전시장 찾기"],["request","시승·상담 신청"],["news","전시장 소식"]].map(([id,label]) =>
              <a key={id} href={"#"+id} onClick={() => setMenuOpen(false)}>{label}</a>
            )}
          </nav>
        </div>
      </header>
      <main id="home">
        <section className="hero" aria-label="서림모터스 시승 안내">
          <img src="/showroom.webp" alt="햇빛이 비치는 전시장 앞의 버건디 세단" fetchPriority="high" width="1536" height="1024"/>
          <div className="hero-inner"><h1>다음 차는,<br/>직접 타보고.</h1></div>
        </section>
        <a className="hero-action" href="#request"><span>시승·상담 신청하기 <i aria-hidden="true">↓</i></span></a>
        <div className="workspace">
          <section id="stores" className="stores">
            <h2>전시장 찾기</h2>
            {stores.map(item => <div className="store" key={item.name}>
              <div><h3>{item.name}</h3><small>{item.district}</small></div>
              <a href={"https://map.naver.com/p/search/"+encodeURIComponent(item.landmark)} target="_blank" rel="noreferrer" aria-label={item.name+" 예시 위치 "+item.landmark+" 네이버 지도 새 창"}>지도에서 보기 ↗</a>
            </div>)}
            <p className="map-note">시안 속 전시장은 가상이며, 지도는 인근 역을 표시합니다.</p>
          </section>
          <section id="request" className="request-panel">
            {receipt ? <div className="confirmation" role="status">
              <span aria-hidden="true" className="tick">✓</span>
              <h2 tabIndex="-1" ref={receiptHeading}>신청 체험을 마쳤습니다.</h2>
              <p>{receipt.store} · {receipt.kind}</p><p>실제 예약이나 담당자 연락은 발생하지 않습니다.</p>
              <button className="primary" onClick={() => setReceipt(null)}>다시 체험하기</button>
            </div> : <form onSubmit={submitRequest}>
              <h2>시승·상담 신청</h2>
              <p className="intro">원하시는 전시장을 선택해 주세요.<br/>예시 이름과 연락처로 신청을 체험할 수 있습니다.</p>
              <div className="switch" role="group" aria-label="신청 유형">
                {["시승 신청","구매 상담"].map(label => <button key={label} type="button" aria-pressed={kind===label} onClick={() => setKind(label)}>{label}</button>)}
              </div>
              <label>희망 전시장<select value={store} onChange={event => setStore(event.target.value)}>{stores.map(item=><option key={item.name}>{item.name}</option>)}</select></label>
              <div className="fields">
                <label>성함<input required pattern=".*[^ ].*" maxLength="30" autoComplete="off" placeholder="예: 홍길동"/></label>
                <label>연락처<input required type="tel" pattern="0[0-9]{1,2}[- ]?[0-9]{3,4}[- ]?[0-9]{4}" title="예: 010-0000-0000" autoComplete="off" placeholder="010-0000-0000"/></label>
              </div>
              <label className="consent"><input required type="checkbox"/> 데모 이용 안내를 확인했습니다.</label>
              <details className="privacy"><summary>입력 정보 안내</summary>입력한 이름과 연락처는 이 화면에서만 사용하며 저장하거나 전송하지 않습니다.</details>
              <button className="primary" type="submit">{kind==="시승 신청" ? "시승 신청하기" : "구매 상담 신청하기"}</button>
            </form>}
          </section>
          <section id="news" className="news"><h2>전시장 소식</h2>
            {posts.map(post=><button key={post.channel} className="post" onClick={()=>openStory(post)}><span><small>{post.channel}</small>{post.title}</span><i aria-hidden="true">↗</i></button>)}
          </section>
        </div>
      </main>
      <footer><span>SEORIM MOTORS</span>브랜드·차량·게시물은 제안용 예시입니다.</footer>
      <dialog ref={newsDialog} aria-labelledby="story-title">
        <small>{story.channel} · 예시 게시물</small><h2 id="story-title">{story.title}</h2>
        {story.photo && <img src="/showroom.webp" alt="전시장 외관과 버건디 세단"/>}
        <p>{story.body}</p><button className="primary" onClick={()=>newsDialog.current.close()}>닫기</button>
      </dialog>
    </>
  );
}
