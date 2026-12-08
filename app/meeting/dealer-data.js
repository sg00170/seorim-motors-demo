// Fictional branches. External map searches point to the nearby public station.
export const dealers = [
  { id: 'hangang', name: '한강 대리점', region: '서울', district: '용산구', road: '한강대로', station: '용산역', photo: '/meeting/hangang.webp', x: 24, y: 37 },
  { id: 'supgil', name: '숲길 대리점', region: '서울', district: '성동구', road: '서울숲길', station: '서울숲역', photo: '/meeting/supgil.webp', x: 67, y: 23 },
  { id: 'bundang', name: '분당 대리점', region: '경기', district: '성남시 분당구', road: '정자일로', station: '정자역', photo: '/meeting/bundang.webp', x: 64, y: 77 },
];

export function getDealer(id) {
  return dealers.find(dealer => dealer.id === id) ?? dealers[0];
}
