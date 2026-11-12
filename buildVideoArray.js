// ▼ 본인 값으로 교체
const API_KEY = 'AIzaSyCKTRn0ohjmll68wkNeFzvlKSq_FINPzss';    // AIzaSyBuKlh-kZ6_WqKdU4OELIdg95c7-Qnkx5w
// const PLAYLIST_ID = 'PL7xRxNWQmJdeqYzM2yEZstH5KGUQIZ9zS';

// 재생 순서대로의 영상 정보 배열
// 요소 형식: "videoId|title|업로드일자|조회|좋아요|채널 이름|구독자수|AI 여부"
let videoIds = [];

// ---------- 공통 도우미 ----------

// YouTube Data API 호출 (실패하면 오류를 던짐)
async function ytGet(endpoint, params) {
  const qs = new URLSearchParams(Object.assign({ key: API_KEY }, params));
  const res = await fetch('https://www.googleapis.com/youtube/v3/' + endpoint + '?' + qs);
  const data = await res.json();
  if (!res.ok) {
    const err = data.error || {};
    throw new Error('HTTP ' + res.status + ' (' + endpoint + ') ' + (err.message || ''));
  }
  return data;
}

// 배열을 size개씩 나누기 (videos/channels.list는 한 번에 ID 최대 50개)
function chunk(arr, size) {
  const out = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}

// 구분자 '|' 와 줄바꿈이 제목 등에 들어 있으면 배열 분해가 깨지므로 치환
function clean(text) {
  return String(text == null ? '' : text).replace(/\|/g, '｜').replace(/[\r\n]+/g, ' ').trim();
}

// 업로드 시각 → 한국 날짜 (YYYY-MM-DD)
function toKstDate(iso) {
  if (!iso) return '';
  return new Date(iso).toLocaleDateString('sv-SE', { timeZone: 'Asia/Seoul' });
}

// ---------- 1단계: 재생목록의 영상 ID ----------
async function fetchPlaylistVideoIds(playlistId) {
  const ids = [];
  let pageToken = '';
  do {
    const params = {
      part: 'snippet,contentDetails',
      playlistId: playlistId,
      maxResults: '50',
    };
    if (pageToken) params.pageToken = pageToken;

    const data = await ytGet('playlistItems', params);
    data.items.forEach(function (it) {
      const t = it.snippet.title;
      if (t !== 'Deleted video' && t !== 'Private video') {
        ids.push(it.contentDetails.videoId);
      }
    });
    pageToken = data.nextPageToken || '';
  } while (pageToken);
  return ids;
}

// ---------- 2단계: 영상 상세(조회/좋아요/채널/AI 여부 등) ----------
async function fetchVideoDetails(ids) {
  const map = {}; // videoId -> video resource
  for (const part of chunk(ids, 50)) {
    const data = await ytGet('videos', {
      part: 'snippet,statistics,status',
      id: part.join(','),
      maxResults: '50',
    });
    data.items.forEach(function (v) { map[v.id] = v; });
  }
  return map;
}

// ---------- 3단계: 채널 구독자 수 ----------
async function fetchSubscriberCounts(channelIds) {
  const unique = Array.from(new Set(channelIds));
  const map = {}; // channelId -> 구독자 수(문자열) 또는 '-'
  for (const part of chunk(unique, 50)) {
    const data = await ytGet('channels', {
      part: 'statistics',
      id: part.join(','),
      maxResults: '50',
    });
    data.items.forEach(function (c) {
      const s = c.statistics || {};
      map[c.id] = s.hiddenSubscriberCount ? '-' : (s.subscriberCount || '-');
    });
  }
  return map;
}

// ---------- 메인: 배열 생성 ----------
// 사용: await buildVideoArray();  → videoIds 가 채워지고, 같은 배열을 반환
async function buildVideoArray(playlistId) {
//  playlistId = playlistId || PLAYLIST_ID;

  const ids = await fetchPlaylistVideoIds(playlistId);
  const details = await fetchVideoDetails(ids);

  const channelIds = ids
    .filter(function (id) { return details[id]; })
    .map(function (id) { return details[id].snippet.channelId; });
  const subs = await fetchSubscriberCounts(channelIds);

  videoIds = ids
    .filter(function (id) { return details[id]; }) // 상세 정보가 없는(삭제/비공개) 영상 제외
    .map(function (id) {
      const v = details[id];
      const sn = v.snippet;
      const st = v.statistics || {};
      const status = v.status || {};

      return [
        id,
        clean(sn.title),
        toKstDate(sn.publishedAt),
        st.viewCount != null ? st.viewCount : '-',
        st.likeCount != null ? st.likeCount : '-',   // 좋아요 숨김이면 '-'
        clean(sn.channelTitle),
        subs[sn.channelId] != null ? subs[sn.channelId] : '-',
        status.containsSyntheticMedia === true ? 'Y' : 'N',
      ].join('|');
    });

  return videoIds;
}

// ---------- 사용 예 ----------
// buildVideoArray().then(function (arr) {
//   console.log(arr.length + '개');
//   console.log(arr[0]);
//   // 요소 분해:
//   // const [videoId, title, date, views, likes, channel, subs, ai] = arr[0].split('|');
// }).catch(console.error);
