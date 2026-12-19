// South Korea's 17 first-level regions (시·도). Keep in sync with
// supabase/functions/_shared/regions.mjs, outputs/regions.js and the
// region list in supabase-schema.sql; tests/region.test.mjs checks the copies.
// Each entry: [key, English label, Korean label, English pattern, Korean pattern].
export const REGIONS = Object.freeze([
  ['seoul', 'Seoul', '서울', 'seoul', '서울'],
  ['busan', 'Busan', '부산', 'busan|pusan', '부산'],
  ['daegu', 'Daegu', '대구', 'daegu', '대구'],
  ['incheon', 'Incheon', '인천', 'incheon', '인천'],
  ['gwangju', 'Gwangju', '광주', 'gwangju', '광주'],
  ['daejeon', 'Daejeon', '대전', 'daejeon', '대전'],
  ['ulsan', 'Ulsan', '울산', 'ulsan', '울산'],
  ['sejong', 'Sejong', '세종', 'sejong', '세종(?:특별자치시|시)'],
  ['gyeonggi', 'Gyeonggi', '경기', 'gyeonggi', '경기'],
  ['gangwon', 'Gangwon', '강원', 'gangwon', '강원'],
  ['chungbuk', 'North Chungcheong', '충북', 'chungcheongbuk|chungbuk|north chungcheong', '충북|충청북도'],
  ['chungnam', 'South Chungcheong', '충남', 'chungcheongnam|chungnam|south chungcheong', '충남|충청남도'],
  ['jeonbuk', 'North Jeolla', '전북', 'jeollabuk|jeonbuk|north jeolla', '전북|전라북도'],
  ['jeonnam', 'South Jeolla', '전남', 'jeollanam|jeonnam|south jeolla', '전남|전라남도'],
  ['gyeongbuk', 'North Gyeongsang', '경북', 'gyeongsangbuk|gyeongbuk|north gyeongsang', '경북|경상북도'],
  ['gyeongnam', 'South Gyeongsang', '경남', 'gyeongsangnam|gyeongnam|south gyeongsang', '경남|경상남도'],
  ['jeju', 'Jeju', '제주', 'jeju|seogwipo', '제주|서귀포'],
].map(([key, label, labelKo, english, korean]) => Object.freeze({ key, label, labelKo, english, korean })));

export const regionKeys = new Set(REGIONS.map(region => region.key));

const matchers = REGIONS.map(region => ({
  key: region.key,
  pattern: new RegExp(`(?:^|[^a-z])(?:${region.english})(?:$|[^a-z])|${region.korean}`, 'iu'),
}));

// Returns a region only when the address names exactly one region;
// "경기도 광주시" (Gyeonggi and Gwangju) stays unassigned rather than guessed.
export function inferRegion(location) {
  if (typeof location !== 'string') return null;
  const found = matchers.filter(matcher => matcher.pattern.test(location));
  return found.length === 1 ? found[0].key : null;
}
