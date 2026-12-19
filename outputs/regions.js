/* South Korea's 17 first-level regions (시·도) for the browser pages.
 * Keys and labels match server/regions.mjs; tests/region.test.mjs checks them.
 * Centres and zoom levels only frame the map for a region: they are never
 * used as shelter locations. */
(() => {
  "use strict";
  const list = [
    { key: "seoul", label: "Seoul", labelKo: "서울", center: [37.5665, 126.978], zoom: 11 },
    { key: "busan", label: "Busan", labelKo: "부산", center: [35.1796, 129.0756], zoom: 11 },
    { key: "daegu", label: "Daegu", labelKo: "대구", center: [35.8714, 128.6014], zoom: 11 },
    { key: "incheon", label: "Incheon", labelKo: "인천", center: [37.4563, 126.7052], zoom: 10 },
    { key: "gwangju", label: "Gwangju", labelKo: "광주", center: [35.1595, 126.8526], zoom: 11 },
    { key: "daejeon", label: "Daejeon", labelKo: "대전", center: [36.3504, 127.3845], zoom: 11 },
    { key: "ulsan", label: "Ulsan", labelKo: "울산", center: [35.5384, 129.3114], zoom: 10 },
    { key: "sejong", label: "Sejong", labelKo: "세종", center: [36.48, 127.289], zoom: 11 },
    { key: "gyeonggi", label: "Gyeonggi", labelKo: "경기", center: [37.4138, 127.5183], zoom: 9 },
    { key: "gangwon", label: "Gangwon", labelKo: "강원", center: [37.8228, 128.1555], zoom: 8 },
    { key: "chungbuk", label: "North Chungcheong", labelKo: "충북", center: [36.6357, 127.4917], zoom: 9 },
    { key: "chungnam", label: "South Chungcheong", labelKo: "충남", center: [36.5184, 126.8], zoom: 9 },
    { key: "jeonbuk", label: "North Jeolla", labelKo: "전북", center: [35.7175, 127.153], zoom: 9 },
    { key: "jeonnam", label: "South Jeolla", labelKo: "전남", center: [34.8679, 126.991], zoom: 9 },
    { key: "gyeongbuk", label: "North Gyeongsang", labelKo: "경북", center: [36.4919, 128.8889], zoom: 8 },
    { key: "gyeongnam", label: "South Gyeongsang", labelKo: "경남", center: [35.4606, 128.2132], zoom: 9 },
    { key: "jeju", label: "Jeju", labelKo: "제주", center: [33.489, 126.4983], zoom: 10 }
  ].map((region) => Object.freeze(region));

  const byKey = Object.freeze(Object.fromEntries(list.map((region) => [region.key, region])));

  window.ShelterRegions = Object.freeze({
    list: Object.freeze(list),
    byKey,
    label: (key) => byKey[key]?.label || null,
    /* Whole-country view used when no single region is selected. */
    countryBounds: Object.freeze([[33.0, 125.0], [38.7, 131.0]]),
    fillSelect(select) {
      for (const region of list) {
        const option = document.createElement("option");
        option.value = region.key;
        option.textContent = region.label;
        select.append(option);
      }
    }
  });
})();
