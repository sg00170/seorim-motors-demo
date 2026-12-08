import "./styles.css";

export const metadata = {
  title: "서림모터스 | 전시장 안내 및 시승 신청 데모",
  description: "전시장 위치를 확인하고 시승·구매 상담을 체험하는 모바일 웹 데모입니다.",
};

export default function RootLayout({ children }) {
  return <html lang="ko"><body>{children}</body></html>;
}
