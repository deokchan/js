const title0 = "옥천동 시절의 노래들"

odi = [
// https://cdn1.suno.ai/    https://suno.com/song/8d87738d-5768-4ca1-b454-0d41f83241da     const BASE_URL    = 'https://pub-e9f259b2cb7f4eff868b4c7a84644706.r2.dev/0 양양/1.04 55.0 봄날에 찾아온 묵은지 친구_M08.mp3
"0 강상/0.04 83.0 친구 따라 간 '옥거리' 로망스_24AMW.mp3|0*[발라드] 친구 따라 간 '옥거리' 로망스 <br>(한국 팝 발라드, 120~130 BPM의 경쾌한 리듬에 깊고 절제된 드럼과 베이스 위로 바이올린의 긴 멜로디 솔로, 바이올린 소리는 홀의 울림. 따뜻하고 풍부한 남녀 보컬의 넓은 음역대)_24AMW V6||",
"0 강상/0.01 84.0 하숙생들의 일탈, 향토 장학금_04AM.mp3|0*[포크] 하숙생들의 일탈, 향토 장학금 (7080 포크 발라드, 적당한 템포의 어쿠스틱 스웨이, 진지한 스토리텔링 전달, 따뜻하고 투박하며 긴장된 남성 미드레인지, 통기타 하모니카, 라이브 느낌)_04AM V6||",
"0 강상/0.09 85.0 고3, 실망하신 아버지의 편지_M29.mp3|0*[발라드] 고3, 실망하신 아버지의 편지 <br>('낙심천만의 편지'라는 제목의 느린 한국 발라드. 70년대 고등학생과 아버지 사이의 감정적 긴장감, 걱정, 좌절, 사랑이 담긴 손편지를 통해 표현. 젊은이의 조용한 후회)_M29 v4.5+||",
"0 강상/0.02 86.0 고교 시절의 '덕찬 육천지교'_02AMW.mp3|0*[트롯] 고교 시절의 '덕찬 육천지교' <br>(트로트, 생동감 넘치는 아코디언과 브라스 앙상블, 거칠고 긴장된 전달이 있는 따뜻한 중음역 남성과 여성의 목소리, 장난기 있는 호출 및 응답 구절)_02AMW V6||",
"0 강상/0.09 87.0 심성 착한 완수 이야기_11AMW.mp3|0*[발라드] 심성 착한 완수 이야기 <br>(드라마 OST 발라드, 허스키 스모키 남성 여성의 넓은 음역과 고음, 사려 깊은 오케스트라 피날레로 영화 같은 스트링, 따뜻한 피아노 인트로, 휘몰아치는 스트링, 피처링 바이올린 솔로)_11AMW V6||",
"0 강상/0.07 89.2 해태 퍼모스트의 연서_16AMW.mp3|0*[컨트리] 해태 퍼모스트의 연서 (팝 컨트리 발라드 82bpm. 잔잔한 통기타, 아늑한 밴조, 따뜻한 하모니카, 은은한 바이올린, 아날로그 어쿠스틱 사운드. 따뜻하고 다정한 할아버지 같은 음색)_16AMW V6||",
"0 강상/0.02 90.0 강릉 밥 서울 똥, 달부어엽구나_09AMW.mp3|0*[트롯] 강릉 밥 서울 똥? 달부어엽구나~ <br>(모던 트롯, 활기 넘치는 바운싱 그루브, 따뜻한 음색과 강렬한 브라스 사운드가 어우러진 레트로 엔터테인먼트 프로덕션, 과장된 억양의 오르내림이 돋보이는 남녀 저음의 듀엣)_09AMW V6||",
/*
"0 강상/1.02 83.0 친구 따라 간 '옥거리' 로망스_W06.mp3|1*[트롯] 친구 따라 간 '옥거리' 로망스 (트로트 경쾌하고 리드미컬한 비트, 아코디언 선율. 활기찬 베이스라인, 경쾌한 퍼커션, 현대적 신디사이저 사운드. 춤추기 좋은 분위기 열정적인 공연에 제격)_W06 v4.5+||",
"0 강상/1.09 84.0 하숙생들의 일탈, 향토 장학금_W05.mp3|1*[발라드] 하숙생들의 일탈, 향토 장학금 <br>(감성적인 여성 보컬, 풍부한 편곡, 감성적인 전통 악기{애절한 현악기, 대나무 피리, 리드미컬한 북}가 어우러진 한국 전통 발라드)_W05 v4.5+||",
"0 강상/2.09 85.0 고3, 실망하신 아버지의 편지_W01.mp3|1*[발라드] 고3, 실망하신 아버지의 편지 (전통 사극 발라드. 감성적이고 마음을 사로잡는 여성 보컬. 악기는 가야금, 대금(대금), 해금(바이올린), 깊은 전통 북, 영화 같은 관현악 현. 감성 클라이막스, 애절하면서도 아름다운 분위기)_W01 v4.5+||",
"0 강상/1.10 86.0 고교 시절의 '덕찬 육천지교'_M08.mp3|1*[미분류] 고교 시절의 '덕찬 육천지교' <br>(유머러스한 영화 음악, 장난스러운 피치카토 현악기, 가벼운 타악기, 기발한 피아노 멜로디, 잡음이 섞인 라디오 켜는 소리, 하숙집의 재미있는 모험, 경쾌하고 즐거운 분위기)_M08 v4.5+||",
"0 강상/1.09 87.0 심성 착한 완수 이야기_W01.mp3|1*[발라드] 심성 착한 완수 이야기 <br>(한국 전통 사극 발라드. 감성적이고 마음을 사로잡는 여성 보컬. 악기는 가야금, 대금(대금), 해금(바이올린), 깊은 전통 북, 영화 같은 관현악 현을 포함. 멜로디는 서사극 OST 느낌)_W01 v4.5+||",
"0 강상/1.02 90.0 강릉 밥 서울 똥, 달부어엽구나_MW03.mp3|1*[트롯] 강릉 밥 서울 똥? 달부어엽구나~ (경쾌한 리듬과 활기찬 트로트. 밝고 따라 부르기 쉬운 곡, 90bpm 친근하고 활기찬 분위기의 남녀 듀엣 보컬. 쾌활하고 유쾌하며 공동체 의식을 고취하는)_MW03 v4.5+||",
"0 강상/2.02 84.0 하숙생들의 일탈, 향토 장학금_MW07.mp3|2*[트롯] 하숙생들의 일탈, 향토 장학금 <br>(남녀 듀엣, 보컬리스트들이 트로트 특유의 비브라토와 벤딩 기법 고전적인 트로트 편곡 위에 풍부하고 감성적인 연주)_MW07 v4.5+||",
"0 강상/2.02 86.0 고교 시절의 '덕찬 육천지교'_MW01.mp3|2*[트롯] 고교 시절의 '덕찬 육천지교' <br>(역동적이고 리듬감이 풍부한 한국 전통 춤곡으로, 경쾌한 템포와 트로트 듀엣에서 흔히 볼 수 있는 주고받는 보컬이 특징이며, 생동감 넘치는 악기 편곡이 이를 뒷받침)_MW01 v4.5+||",
"0 강상/2.02 87.0 심성 착한 완수 이야기_MW01.mp3|2*[트롯] 심성 착한 완수 이야기 (역동적이고 리듬감이 풍부한 한국 전통 춤곡으로, 경쾌한 템포와 트로트 듀엣에서 흔히 볼 수 있는 주고받는 보컬이 특징, 생동감 넘치는 악기 편곡이 뒷받침)_MW01 v4.5+||",
"0 강상/2.02 89.2 해태 퍼모스트의 연서_W02.mp3|2*[트롯] 해태 퍼모스트의 연서 <br>(활기 넘치고 경쾌한 트로트, 에너지 넘치는 금관악기와 당김음 리듬. 밝고 맑은 여성 보컬이 매력적인 멜로디를 들려주고, 통통 튀는 베이스라인과 경쾌한 키보드 리프)_W02 v4.5+||",
"0 강상/2.01 90.0 강릉 밥 서울 똥, 달부어엽구나_M07.mp3|2*[포크] 강릉 밥 서울 똥? 달부어엽구나~ <br>(70년대 포크 팝, 경쾌한 남성 보컬, 활기찬 통기타 리프, 하모니카 솔로, 장난스러운 퍼커션, 사투리 오해에 관한 노래, 유머러스하고 가벼운 분위기, 향수를 불러일으키는)_M07 v4.5+||",
"0 강상/3.10 83.0 친구 따라 간 '옥거리' 로망스_M03.mp3|3*[미분류] 친구 따라 간 '옥거리' 로망스 (강렬한 비트와 귀에 쏙 들어오는 후렴구 인디 팝, 반짝이는 신스 멜로디와 젊음의 에너지가 넘치는 베이스라인이 어우러져 새로운 경험과 우정에 대한 설렘)_M03 v4.5+||",
"0 강상/3.01 86.0 고교 시절의 '덕찬 육천지교'_M04.mp3|3*[포크] 고교 시절의 '덕찬 육천지교' <br>(70년대 한국 포크록, 경쾌한 남성 보컬, 활기찬 어쿠스틱 기타 리프, 하모니카 솔로, 장난스러운 퍼커션, 정신없지만 즐거운 하숙 생활, 젊음의 에너지와 향수를 불러일으키는 분위기)_M04 v4.5+||",
"0 강상/3.02 89.2 해태 퍼모스트의 연서_MW04.mp3|3*[트롯] 해태 퍼모스트의 연서 (경쾌한 리듬과 활기찬 트로트. 밝고 따라 부르기 쉬운 90bpm. 친근하고 활기찬 분위기의 남녀 듀엣 보컬. 쾌활하고 유쾌하며 공동체 의식을 고취하는 분위기)_MW04 v4.5+||",
"0 강상/3.10 90.0 강릉 밥 서울 똥, 달부어엽구나_M04.mp3|3*[미분류] 강릉 밥 서울 똥? 달부어엽구나~ <br>(유머러스하면서도 극적인 영화 음악, 기발한 피아노 멜로디, 장난스러운 피치카토 현악기, 외치는 소리와 멀리서 들려오는 웃음소리, 사투리 오해, 경쾌하면서도 흥미로운 곡)_M04 v4.5+||",
"0 강상/4.03 84.0 하숙생들의 일탈, 향토 장학금_MW10.mp3|4*[트롯댄스] 하숙생들의 일탈, 향토 장학금 (경쾌하고 리드미컬한 트로트, 역동적인 댄스 비트. 남녀 보컬의 활기찬 콜앤리스폰스 듀엣에 밝은 신디사이저 사운드와 강렬한 타악기 리듬이 더해져)_MW10 v4.5+||",
"0 강상/4.09 85.0 고3, 실망하신 아버지의 편지_W02.mp3|4*[발라드] 고3, 실망하신 아버지의 편지 (전통 사극 발라드. 감성적이고 마음을 사로잡는 여성 보컬. 악기는 가야금, 대금(대금), 해금(바이올린), 깊은 전통 북, 영화 같은 관현악 현. 감성 클라이막스, 애절하면서도 아름다운 분위기)_W02 v4.5+||",
"0 강상/4.03 86.0 고교 시절의 '덕찬 육천지교'_MW04.mp3|4*[트롯댄스] 고교 시절의 '덕찬 육천지교' <br>(경쾌하고 리드미컬한 한국 트로트, 역동적인 댄스 비트. 남녀 보컬의 활기찬 콜앤리스폰스 듀엣에 밝은 신디사이저 사운드와 강렬한 타악기 리듬)_MW04 v4.5+||",
"0 강상/4.01 90.0 강릉 밥 서울 똥, 달부어엽구나_M06.mp3|4*[포크] 강릉 밥 서울 똥? 달부어엽구나~ <br>(70년대 포크 팝, 경쾌한 남성 보컬, 활기찬 통기타 리프, 하모니카 솔로, 장난스러운 퍼커션, 사투리 오해, 유머러스하고 가벼운 분위기, 향수를 불러일으키는 느낌)_M06 v4.5+||",
"0 강상/5.02 83.0 친구 따라 간 '옥거리' 로망스_MW02.mp3|5*[트롯] 친구 따라 간 '옥거리' 로망스 (역동적이고 리듬감이 풍부한 한국 전통 춤곡, 경쾌한 템포와 트로트 듀엣에서 흔히 볼 수 있는 주고받는 보컬, 생동감 넘치는 악기 편곡이 이를 뒷받침)_MW02 v4.5+||",
"0 강상/5.09 84.0 하숙생들의 일탈, 향토 장학금_W04.mp3|5*[발라드] 하숙생들의 일탈, 향토 장학금 <br>(감성적인 여성 보컬, 풍부한 편곡, 감성적인 전통 악기{애절한 현악기, 대나무 피리, 리드미컬한 북}가 어우러진 한국 전통 발라드)_W04 v4.5+||",
"0 강상/3.09 85.0 고3, 실망하신 아버지의 편지_M32.mp3|5*[발라드] 고3, 실망하신 아버지의 편지 (감성적인 남성 보컬, 풍부한 편곡, 감성적인 전통 악기{애절한 현악기, 대나무 피리, 리드미컬한 북}가 어우러진 한국 전통 발라드. 기타 연주는 없습니다)_M32 v4.5+||",
"0 강상/4.09 87.0 심성 착한 완수 이야기_W02.mp3|9*[발라드] 심성 착한 완수 이야기 <br>(한국 전통 사극 발라드. 감성적이고 마음을 사로잡는 여성 보컬. 악기는 가야금, 대금(대금), 해금(바이올린), 깊은 전통 북, 영화 같은 관현악 현을 포함. 멜로디는 서사극 OST 느낌)_W02 v4.5+||",
*/
]

song = [
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/rEGD0/btsOwrB64KA/D9nnoWrppC3HvPdbMdnpXK/img.png') repeat fixed center center" cellpadding='6' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b></b></font>

</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://i.imgur.com/4iJCfZy.jpeg') repeat fixed center center" cellpadding='10' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>강릉 밥 서울 똥? 달부어엽구나~</b></font>
<font color='white'>
나의 양양 말투를 흉내 내며 <br>
깔깔대던 친구들..<br><br>

"니 밥 먹었니? ↗, 나 밥 먹었니? ↗"<br>
말도 안 되는 억양의 말투를 <br>
흉내 내면서..<br><br>

<img src="https://i.imgur.com/ZLDhZ7x.jpeg" width=100% title="📷 "><br><br>

말 끝만 올리면 서울말 되는 거니? <br>
그런 거니? (하. 하. 하.)<br><br>

강릉 사람들은 신기해 했었지, <br>
나의 양양 말씨를..<br><br>

선생님께서 말씀하셨네 <br>
"양양 말씨는 참 고와~~"<br><br>

그땐 나는 몰랐었네, <br>
그 말이 무슨 의미인지<br>
야양 말이 강릉에선 <br>
서울 말씨로 울려 퍼졌네<br><br>

삼팔선 북쪽인 <br>
현북면에서 속초, 고성까지는<br>
묻는 말 끝에 '.. 니↗ ?' 자로, <br>
억양은 위로..<br><br>

<img src="https://i.imgur.com/VdVSg4e.jpeg" width=100% title="📷 "><br><br>

남쪽인 <br>
현남면부터 주문진, 강릉, 삼척까지는<br>
묻는 말 끝은 '.. 나↘ ?' 자로, <br>
억양은 아래로.. <br><br><br>


강릉 사람들은 신기해 했었지, <br>
나의 양양 말씨를..<br><br>

선생님께서 말씀하셨네 <br>
"양양 말씨는 참 고와~~"<br><br>

그땐 나는 몰랐었네, <br>
그 말이 무슨 의미인지<br>
야양 말이 강릉에선 <br>
서울 말씨로 울려 퍼졌네<br><br>

<img src="https://i.imgur.com/w9s1U2K.jpeg" width=100% title="📷 "><br><br>

몰랐던 거야~, <br>
야양 말이 서울 말씨가 아니라<br>
말투와 억양이 <br>
거의 북한 말과 똑같다는 것을..<br><br>

한 친구가 <br>
경기도 시골의 구멍가게 들렀는데<br>
간첩 신고 들어와 지서에서 <br>
순경이 출동했었네 (하. 하. 하.)<br><br>

<img src="https://i.imgur.com/OL1IjhI.jpeg" width=100% title="📷 "><br><br>

나에게 야무지게 쏘아붙였던 <br>
크다마한 지즈바!<br><br>

"너는 왜.. 강릉 밥 먹고↘, <br>
서울 똥 싸니↗ ?"<br><br>

<img src="https://i.imgur.com/4CsLRAL.jpeg" width=100% title="📷 "><br><br>

멈칫, 무슨 말인가? <br>
강릉말로 달부어엽구나~ (하. 하. 하.)<br><br>

그 시절의 순수한 오해, <br>
말도 안 되는 말!<br>
이제는 모두 <br>
웃음만 나오는 추억이 되었네<br><br>

<img src="https://i.imgur.com/e8eBkt3.jpeg" width=100% title="📷 "><br><br><br>


그래도 궁금하긴 하네<br>
나의 말씨가 정말 고왔는지..<br><br>

<img src="https://i.imgur.com/DW2cIWu.png" width=100% title="📷 "><br><br>

내가 말하면 서울 사람인 줄<br>
여학생들도 심쿵~ 했었을까?<br><br>

<img src="https://i.imgur.com/3nVzlbc.jpeg" width=100% title="📷 "><br><br>

<img src="https://i.imgur.com/usnZxvC.jpeg" width=100% title="📷 ">
</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://i.imgur.com/Gibh5i1.jpeg') repeat fixed center center" cellpadding='10' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>해태 퍼모스트의 연서</b></font>
<font color='#D9C397'>
어느 날 친구가 <br>
해태 퍼모스트로 가자고 하네<br>
친구에게 끌려 <br>
영문도 모른 채 따라간 그곳<br><br>

여학생 둘이 앉아있었지만, <br>
나는 아무것도 몰라요<br>
내 이름을 도용해 연서를 보냈으니, <br>
정말 몰라요~<br><br>

<img src="https://i.imgur.com/pnktlFV.jpeg" width=100% title="📷 "><br><br>

창밖엔 가냘프게 비 내리고, <br>
날더러 단념하라 하네요<br>
할 말이 있으면 <br>
'땡땡'에게 이야기 하라 합니다~<br><br>

<img src="https://i.imgur.com/q9TOSlV.jpeg" width=100% title="📷 "><br><br>

"덕찬 오빠, 오랫만이군요", <br>
"글쎄 나는 초면이네요."<br><br>

<img src="https://i.imgur.com/7LlHEDn.jpeg" width=100% title="📷 "><br><br>

"얘기를 하자면 <br>
시간이 약간 필요할 것 같군요"<br><br>

자정 알리는 사이렌 울리는데 <br>
밤하늘엔 별이 없다 하네요<br><br>

"사랑하는 그대여! <br>
진리가 허위라 해도 좋지만..<br>
내 그대를 사랑하는 만큼은 <br>
조금도 의심치 말아다오."<br><br>

<img src="https://i.imgur.com/ZuI4v66.jpeg" width=100% title="📷 "><br><br>

가장 친한 친구 숙에게 받은 시, <br>
내게는 왜 보내셨나요?<br><br><br>


창밖엔 가냘프게 비 내리고, <br>
날더러 단념하라 하네요<br>
할 말이 있으면 <br>
'땡땡'에게 이야기 하라 합니다~<br><br>

"덕찬 오빠, 오랫만이군요", <br>
"글쎄 나는 초면이네요."<br><br>

"얘기를 하자면 <br>
시간이 약간 필요할 것 같군요"<br><br>

주차장 위 퍼모스트 집으로, <br>
여덟시 반까지..<br><br>

"누군지 나와 보면 알겠죠, <br>
아마 놀라실 거예요"<br><br>

'순정 아닌 그의 친구'로부터 온 편지..<br><br>

<img src="https://i.imgur.com/7uG8MAS.jpeg" width=100% title="📷 "><br><br>

나는 놀라기만 했을 뿐, <br>
아무 말도 할 수 없었네<br><br>

그때의 풋풋한 기억, 미스터리한 연서<br>
이제는 모두 <br>
웃음만 나오는 추억이 되었네<br><br>

<img src="https://i.imgur.com/ZtF8htc.png" width=100% title="📷 "><br><br>

내 이름 도용한 장본인, 친구 창현아!<br>
너 때문에 나는 <br>
이 노래를 만들고 있단다~~<br><br>

<img src="https://i.imgur.com/V4lkvKQ.jpeg" width=100% title="📷 "><br><br><br>


지금 와 돌이켜 생각해 보니<br>
아무것도 몰랐어도..<br><br>

<img src="https://i.imgur.com/7qz6TfZ.jpeg" width=100% title="📷 "><br><br>

계속 만나기나 해볼걸.. (예뻤는데..)<br>
그냥 사귀기나 해볼걸.. (하. 하. 하.)<br><br>

<img src="https://blog.kakaocdn.net/dn/bmOQMY/btsFsaVuVac/iBKrDo8umsvG5MKoHbI3Ik/img.jpg" width=100% title="📷 ">
</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://i.imgur.com/rmQUpuv.jpeg') repeat fixed center top" cellpadding='8' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>심성 착한 완수 이야기</b></font>
<font color='white'>
바지를 내리면 보였던, <br>
형형색색의 멍 자국!<br>
빨간색, 파란색, 검은색으로 물든 <br>
너의 허벅지<br><br>

<img src="https://i.imgur.com/dQma8pO.jpeg" width=100% title="📷 "><br><br>

맞은 데 또 맞은 것 같아, <br>
오금이 저려와서<br>
너무하다 싶었네, <br>
아무리 운동선수라도 그렇지<br><br>

나타나기만 하면 <br>
가만 안 둔다 벼르더니<br>
소주 한 병 들고 온 후배를 <br>
일으켜 세웠네<br><br>

<img src="https://i.imgur.com/2LMct9M.jpeg" width=100% title="📷 "><br><br>

인자하게 잔 따라주며 <br>
무슨 일 있었냐는 듯<br>
용쟁호투 대신 화기애애, <br>
웃음꽃 피웠네<br><br>

소주 사홉들이, 금세 바닥을 보이자<br>
나가서 <br>
댓병 하나 더 들고 온 너의 모습<br><br>

<img src="https://i.imgur.com/5Hh7w18.jpeg" width=100% title="📷 "><br><br>

분노를 용서로 바꾼 건 <br>
타고난 너의 본성인가..<br>
아니면 인간미 넘치는 <br>
양양의 인정이었을까?<br><br>

나타나기만 하면 <br>
가만 안 둔다 벼르더니<br>
소주 한 병 들고 온 후배를 <br>
일으켜 세웠네<br><br>

인자하게 잔 따라주며 <br>
무슨 일 있었냐는 듯<br>
용쟁호투 대신 화기애애, <br>
웃음꽃 피웠네<br><br>

혹독한 인고의 세월, <br>
선수 생활을 마치고<br>
강원대 체육과 졸업, <br>
선생님이 된 너의 모습<br><br>

<img src="https://i.imgur.com/bNihXYM.jpeg" width=100% title="📷 "><br><br>

고진감래, <br>
그 말처럼 너는 해냈구나~<br>
네가 겪었던 그 모든 고통을 <br>
나는 기억해..<br><br>

<img src="https://i.imgur.com/41L7Pi6.jpeg" width=100% title="📷 "><br><br>

사홉들이 받고 댓병을 내어 주는..<br>
따뜻하고 착했던 나의 친구 완수야!<br>
노르딕 힘든 운동에 선배들 빠따까지,<br>
그때의 네 모습이 아직도 생생하구나~<br><br><br>


근데 궁금하기는 하네<br><br>

<img src="https://i.imgur.com/0KCdNbx.png" width=100% title="📷 "><br><br>

그것이 너의 본성인지, <br>
양양의 인정이었는지... (하. 하. 하.)<br>
</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://i.imgur.com/QqCdDJ9.jpeg') repeat fixed center bottom" cellpadding='10' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>고교 시절의 '덕찬 육천지교'</b></font>
<font color='white'>
강릉에 나와 3년 동안 여섯 번, <br>
하숙집 옮겨 다녔네<br><br>

<img src="https://i.imgur.com/WaZfqxw.png" width=100% title="📷 "><br><br>

'맹모 삼천지교' 아닌, <br>
'덕찬 육천지교'라 불러다오<br><br>

옥천국민학교 담벼락 옆, <br>
새 마음 새 기분으로<br><br>

식구 단출해진 하숙집에서 <br>
마음을 다잡았네<br><br>

오래지 않아 <br>
'죽돌이' 하나둘씩 생기더니<br>
여기는 청춘들의 열린 광장이요, <br><br>

<img src="https://i.imgur.com/23VMVXL.jpeg" width=100% title="📷 "><br><br>

'상고 농고 기고' 친구들의 아지트요,<br>
우리 하숙방은 <br>
소년시대 우정의 사랑방 되었네 <br><br><br>


코에 고드름 달고 달렸던 <br>
노르딕 완수의 끈기!<br><br>

<img src="https://i.imgur.com/uhWByst.jpeg" width=100% title="📷 "><br><br>

30초 만에 금메달 따던 <br>
알파인 상권이의 영광!<br><br>

진공관에서 소리 흘러나오게 하던 <br>
태환이의 열정! <br><br>

<img src="https://i.imgur.com/SeAkUMQ.jpeg" width=100% title="📷 "><br><br>

친구들이여! <br>
그대들에게 갈채를 보낸다~~<br><br><br>


오래지 않아 <br>
'죽돌이' 하나둘씩 생기더니<br>
여기는 청춘들의 열린 광장이요, <br><br>

'상고 농고 기고' 친구들의 아지트요,<br>
우리 하숙방은 <br>
소년시대 우정의 사랑방 되었네 <br><br>

전국 금메달 태영이 갑빠는 <br>
투포환처럼 동그랑 땡!<br>
펑퍼짐 널찍한 상권이는 자유자재로, <br>
웃음꽃 피웠네<br><br>

<img src="https://i.imgur.com/UE1LccM.jpeg" width=100% title="📷 "><br><br>

룸메이트 나마저 쫓아내고 <br>
진공관 소리 만들며<br>
환호하던 태환이가 <br>
신기하고 대견하기도 했었지<br><br>

하숙집은 단순한 방이 아니었네<br>
우리들의 꿈과 열정, 우정이 쌓인 곳<br><br>

<img src="https://i.imgur.com/9Qskhzs.png" width=100% title="📷 "><br><br>

나의 고교 시절 피날레를 같이 했었던<br>
완래야! 완수야! 태환아! <br>
그리고 죽돌이 친구들아!<br><br>

<img src="https://i.imgur.com/VIPSlPP.jpeg" width=100% title="📷 "><br><br>

그때를 추억하며 <br>
나는 이 노래를 만들고 있단다<br><br><br>


옥거리, 나의 옥천동!<br>
그리운 이름, 그리운 시절..<br><br>

풋풋했던 소년시대!<br>
아름다운 시절이었어라~~<br><br>

<img src="https://i.imgur.com/mOpsyc3.png" width=100% title="📷 ">
</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://i.imgur.com/G1I8Ib6.jpeg') repeat fixed center center" cellpadding='10' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>고3, 실망하신 아버지의 편지</b></font>
</P><P class='mid2'>
학년이 올라갈수록 <br>
나의 등수는 늘어만 갔고,<br>
나의 성적에 반비례하여 <br>
용돈은 줄어들었네..<br><br>

아버지의 편지 봉투, <br>
그 안에 담긴 말씀<br>
"공부 좀 잘할까 하여, 돈을 보낸다~"<br><br>

<img src="https://i.imgur.com/W1pno65.jpeg" width=100% title="📷 "><br><br>

아버지의 편지, <br>
"글씨 좀 꼬불꼬불하게 쓰지 말어라~"<br><br>

"왜 그렇게 공부를 허수룩하게 하느냐" <br>
한숨이 담겼네<br><br>

“공부가 싫으면 농사나 하자” <br>
그 말씀에 눈물이 고였고,<br><br>

<img src="https://i.imgur.com/6BtoCBj.jpeg" width=100% title="📷 "><br><br>

"돈 보내 줄 용기도 나지 않는다" <br>
그 진심에 가슴 아팠네<br><br>

"돈 아껴 쓰고, 잠도 참고 공부하라"던 <br>
그 말씀<br><br>

"성적이 나쁘면 졸업 후 <br>
학교 안 나온 사람만도 못하다"<br><br>

"농사는 흉작이고, <br>
돈이 없어 곤란하지만<br>
너의 공부, 시험에 지장 없도록 보내니<br> 
아껴 쓰거라~"<br><br>

<img src="https://i.imgur.com/p4VTpQ6.jpeg" width=100% title="📷 "><br><br>

아버지의 편지, <br>
"글씨 좀 꼬불꼬불하게 쓰지 말어라~"<br><br>

"왜 그렇게 공부를 허수룩하게 하느냐" <br>
한숨이 담겼네<br><br>

“공부가 싫으면 농사나 하자” <br>
그 말씀에 눈물이 고였고,<br><br>

"돈 보내 줄 용기도 나지 않는다" <br>
그 진심에 가슴 아팠네<br><br>

"이제는 집도 아담하게 수리되고,<br> 
너희들 공부 성적이 좋기만을 <br>
기다리고 있다"<br><br>

"시험에 합격하여 반가운 마음으로 <br>
500 원을 더 보낸다"<br><br>

고 3의 내가 무참히 무너트린 <br>
아버지의 기대와 희망!<br><br>

<DIV style="LEFT: 0px; POSITION: relative; TOP: 0px">
<DIV id=item4 style="Z-INDEX: 4; LEFT: 425px; POSITION: absolute; TOP: 60px; WIDTH: 80px; HEIGHT: 70px">
<img src=http://cfile210.uf.daum.net/image/1525F0494D8EFCD604323A>
</font></div></div>
<img src="https://blog.kakaocdn.net/dn/dyEJc8/btsFogoZU8t/kTJfqkSHr5pmEIXxSsQkKK/img.jpg" width=100% title="📷 3-1반 졸업 앨범 단체 사진"><br><br>

</P><P class='mid'>
이제야 알았네, <br>
돈보다 무거운 그 봉투의 무게를..<br><br>

사랑과 걱정, <br>
그리고 실망의 무게였음을..<br><br>

그때의 나는 그저 철없는 소년이었지만<br>
이제야 깨달았네, <br>
아버지의 헌신과 사랑! <br><br>

하늘에 계신 아버지, <br>
당신을 사랑합니다~~~<br><br>

<img src="https://i.imgur.com/TnA3QP1.jpeg" width=100% title="📷 "><br><br><br>


하늘에 계신 아버님!<br>
"불초 소생 사죄드립니다~"<br><br>

<img src="https://i.imgur.com/XeT8wwR.jpeg" width=100% title="📷 "><br><br>

하늘에 계신 어머님!<br>
"언제나 고마웠습니다~~~"<br><br>

<img src="https://i.imgur.com/XoEy8JM.jpeg" width=100% title="📷 ">
</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://i.imgur.com/xiPi9jm.jpeg') repeat fixed center center" cellpadding='10' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>하숙생들의 일탈, 향토 장학금</b></font>
<font color='pink'>
축구팀 하나 꾸릴 만큼 <br>
모여 살던 옥천동 하숙집<br>
강릉 여고 운동장으로 달려가 <br>
축구를 하던 날<br><br>

교실 창문이 열리며 <br>
여학생들의 함성이 쏟아졌네<br><br>

<img src="https://i.imgur.com/STgXpP4.jpeg" width=100% title="📷 "><br><br>

이건 뭐지? <br>
국가대표라도 된 이 기분, <br>
가슴 뛰었네<br><br>

향토 장학금 받으면 <br>
돌아가며 한 달 내내 주류 행사<br>
널찍하고 다락방까지, <br>
우리 방 아지트로 몰려들었지<br><br>

소주, 맥주, 막걸리, <br>
각양각색의 공병은 늘어만 갔고<br>
아주머니의 묵시적 시위, <br>
보란 듯이 쌓아둔 공병들!<br><br>

<img src="https://i.imgur.com/0fiYBbK.jpeg" width=100% title="📷 "><br><br>

그제서야 알았네, <br>
아주머니의 깊은 뜻을..<br><br><br>


대부분 농고생이었고 <br>
상고생이라곤 나 하나뿐<br>
강여고 농구부는 <br>
명륜고와 친선경기를 했었지<br><br>

<img src="https://i.imgur.com/yTap2oH.jpeg" width=100% title="📷 "><br><br>

코트 누비는 여학생 보는 것만으로도 <br>
가슴 설렜네<br><br>

<img src="https://i.imgur.com/aDg8ARL.jpeg" width=100% title="📷 "><br><br>

강여고 배구부 코치했던 <br>
돈순이 친구도 설렜을까? (하.하.하.)<br><br>

<img src="https://i.imgur.com/PUQrETv.jpeg" width=100% title="📷 "><br><br>

향토 장학금 받으면 <br>
돌아가며 한 달 내내 주류 행사<br>
널찍하고 다락방까지, <br>
우리 방 아지트로 몰려들었지<br><br>

소주, 맥주, 막걸리, <br>
각양각색의 공병은 늘어만 갔고<br>
아주머니의 묵시적 시위, <br>
보란 듯이 쌓아둔 공병들!<br><br>

그제서야 알았네, <br>
아주머니의 깊은 뜻을..<br><br>

이제는 빛바랜 사진 속의 모습들..<br>
그때의 순수한 일탈, <br>
모두가 일장춘몽 되었네<br><br>

<img src="https://i.imgur.com/CwfrGqo.jpeg" width=100% title="📷 "><br><br>

웃고 떠들던 소년들은 어디로 갔을까?<br>
보고 싶은 얼굴들, 그리운 이름들..<br><br>

결과가 뻔할 예비고사를 치렀던 <br>
강릉여고 교실<br>
그 시절 자유와 방황, <br>
우정의 모든 이야기들..<br><br>

<img src="https://i.imgur.com/1U1XuLo.jpeg" width=100% title="📷 "><br><br>

부모님의 피땀어린 <br>
'향토 장학금'의 블루스,<br><br>

반쯤은 접어두고 싶은 <br>
소년시대의 한 페이지!<br><br><br>


옥거리, 나의 옥천동<br>
그리운 이름, 그리운 시절..<br><br>

사춘기의 가오와 호기로 <br>
술잔을 기울였던<br><br>

그 친구들은 지금 <br>
어디에서 무얼 하고 있을까..<br><br>

<img src="https://i.imgur.com/AkFV3HY.jpeg" width=100% title="📷 ">
</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://i.imgur.com/rmQUpuv.jpeg') repeat fixed center center" cellpadding='10' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>친구 따라 간 '옥거리' 로망스</b></font>
<font color='white'>
어느 날 한국은행 앞, <br>
'찰떡'이라 부르던 목소리..<br>
얼굴마저 시커먼 토인, <br>
고향 까마구 '완수'였지<br><br>

<img src="https://i.imgur.com/CxOJGhR.jpeg" width=100% title="📷 "><br><br>

친구 따라 강남 아닌 <br>
옥거리로 왜 갔을까?<br>
리어카에 꿈을 싣고 <br>
여고와 가까운 곳으로..<br><br>

<img src="https://i.imgur.com/iiXfVLm.jpeg" width=100% title="📷 "><br><br>

매일 아침, <br>
여고 교복들이 하얗게 쏟아져 내려와~<br>
나는 머리가 어질, 허리가 휘청, <br>
다리는 후들후들~<br><br>

<img src="https://i.imgur.com/evWbn3J.png" width=100% title="📷 "><br><br>

2 차선 10 미터가 <br>
100 미터로 느껴졌던 등교길<br>
그 소녀에겐 <br>
말 한 번 못 건네고 지나쳤네<br><br><br>


임당동 그 길에 마주치던, <br>
예뻤던 그 여학생<br>
매일 지각하는 건 아닌지, <br>
궁금했던 나의 마음<br><br>

<img src="https://i.imgur.com/E5V1cA7.png" width=100% title="📷 "><br><br>

핫도그 가게에서 <br>
100 개를 채우겠다던 친구!<br>
여학생들 들어오면 <br>
어찌해보려던 요량이었나 <br>
(배짱도 좋네)<br><br>

매일 아침, <br>
여고 교복들이 하얗게 쏟아져 내려와~<br>
나는 머리가 어질, 허리가 휘청, <br>
다리는 후들후들~<br><br>

2 차선 10 미터가 <br>
100 미터로 느껴졌던 등교길<br>
그 소녀에겐 <br>
말 한 번 못 건네고 지나쳤네<br><br>

나의 숫기 없는 <br>
내성적인 성격을 탈피하여 <br>
여학생들과 자연스럽게 <br>
대화를 나눠 보고 싶었어<br><br>

<img src="https://i.imgur.com/7KUW7Lj.jpeg" width=100% title="📷 "><br><br>

성당에도 감리 교회에도 포교당에도 <br>
가 보았으나<br>
신부님도 목사님도 스님도 <br>
주선해 주시지는 않았네.. (하. 하 .하.)<br><br>

이제는 얼굴의 윤곽마저 <br>
아스라이 사라져 버린<br>
말 한 번 못 건네 본 <br>
풋풋한 짝사랑이여!<br><br>

<img src="https://i.imgur.com/3A4yrSL.png" width=100% title="📷 "><br><br>

지금 생각하면 웃음만 나오는<br>
참으로 한심했던 소년의 <br>
"옥거리 로망스!"<br><br><br>


옥거리, 나의 옥천동!<br>
그리운 이름, 그리운 시절..<br><br>

풋풋했던 소년시대!<br>
아름다운 시절이었어라~~<br><br>

<img src="https://i.imgur.com/wwoeyNJ.jpeg" width=100% title="📷 "><br><br>

<img src="https://i.imgur.com/LPG0w3N.jpeg" width=100% title="📷 ">
</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/rEGD0/btsOwrB64KA/D9nnoWrppC3HvPdbMdnpXK/img.png') repeat fixed center center" cellpadding='6' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>수수꽃다리의 보랏빛 추억</b></font>

오랍뜰 담벼락에 보랏빛 물들면<br>
은은한 향기로 봄날이 깊어간다<br>
미처 피지 못한 수줍은 꽃봉오리<br>
가슴에 묻은 첫사랑 설렘이어라<br><br>

젊은 날 추억이 꽃잎에 피어날 때<br>
흰 꽃은 순결한 맹세를 속삭이네<br>
보랏빛 향기에 사랑의 싹이 트고<br>
지난 청춘의 그리움이 밀려온다~~<br><br><br>


바람 피해 숨은 가련한 님프처럼<br>
갈대로 변해버린 애달픈 몸짓이라<br>
목신 판이 만들어 불던 피리 소리<br>
라일락 가지에 눈물로 맺혔어라<br><br>

가여운 소녀의 눈물이 비가 되어<br>
흰색 라일락을 보라로 적시었나<br>
슬픔은 향기로 바람에 날리는데<br>
고상한 그 빛깔, 아픔을 품었구나<br><br>

페르시아 푸른빛 리락의 노래여<br>
시린크스 피리 소리 귀에 맴돌 때<br>
아름다운 맹세는 하늘로 퍼지고<br>
첫사랑 기억들은 별빛 되었구나<br><br><br>


봄이 오면 오랍뜰엔 <br>
여전히 그 꽃이 핍니다. <br>
보랏빛 향기가 동네에 흩날리면, <br><br>

잊은 줄 알았던 그 시절의 내가... <br>
가만히 나를 불러냅니다.<br><br><br>


오랍뜰 가득하게 향기가 번지면<br>
젊은 날 우리를 가만히 추억한다<br>
계절이 흘러도 잊히지 않는 그대<br>
영원한 사랑으로 내 곁에 머문다~~
</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/rEGD0/btsOwrB64KA/D9nnoWrppC3HvPdbMdnpXK/img.png') repeat fixed center center" cellpadding='6' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>아스라이 멀어진 첫사랑의 기억</b></font>

하루가 덜 익은 향기로<br>
가지 끝에 온 듯 만 듯<br>
이름도 없이 스쳐가던<br>
그 계절이 다시 온다<br><br>

햇살에 살짝 젖은 바람<br>
그 속에 남아 있는 숨결<br>
보이지 않아도 알 수 있는<br>
그윽한 너의 향기처럼<br><br>

피어나기 전의 마음들이<br>
조용히 부풀어 오르고<br>
말하지 않아도 전해오던<br>
그날의 떨림 그대로<br><br>

잡히지 않는 어떤 이름<br>
머물지 않는 어떤 순간<br>
향기롭던 추억이기에<br>
더 오래 남는 것일까?<br><br><br>


라일락 향기 스며들면<br>
잊었던 날이 돌아오고<br>
닿지 못했던 그 거리도<br>
따뜻하게 물들어 간다<br><br>

보이지 않아도 다가오는<br>
닿지 않아도 전해오는<br>
그 이름을 부르지 않아도<br>
이미 봄은 너로 가득해진다<br><br>

흰빛으로 맑았던 우리<br>
보랏빛으로 깊어지며<br>
서로 다른 색으로 변해도<br>
향기는 하나로 이어진다<br><br>

잡으려 하면 흩어지고<br>
놓아두면 곁에 머무는<br>
처음인 듯 끝이 되어버린<br>
아스라한 그날의 시간들..<br><br><br>


잊힌 듯 잊히지 않는..<br><br>

그 이름은<br>
라일락의 기억
</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/rEGD0/btsOwrB64KA/D9nnoWrppC3HvPdbMdnpXK/img.png') repeat fixed center center" cellpadding='6' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>아스라이 멀어진 첫사랑의 기억 {듀엣 버전}</b></font>

[Male - Verse 1]<br>
햇살에 살짝 젖은 바람<br>
그 속에 남아 있는 숨결<br>
보이지 않아도 알 수 있는<br>
그윽한 너의 향기처럼<br><br>

[Female - Verse 2]<br>
피어나기 전의 마음들이<br>
조용히 부풀어 오르고<br>
말하지 않아도 전해오던<br>
그날의 떨림 그대로<br><br>

[Together - Pre-Chorus]<br>
잡히지 않는 어떤 이름<br>
머물지 않는 어떤 순간<br>
그래서 더 오래 남는 건<br>
향기 같은 추억일까~~<br><br>

[Male - Chorus]<br>
라일락 향기 스며들면<br>
잊었던 날이 돌아오고<br><br>

[Female]<br>
닿지 못했던 그 거리도<br>
따뜻하게 물들어 간다<br><br>

[Together]<br>
보이지 않아도 다가오는<br>
닿지 않아도 전해오는<br>
그 이름을 부르지 않아도<br>
이미 봄은 너로 가득해진다<br><br>

[Female - Verse 3]<br>
흰빛처럼 맑았던 시간<br>
보랏빛처럼 깊어지면<br>
서로 다른 색으로 남은<br>
하나의 향기로 이어진다<br><br>

[Male - Bridge]<br>
잡으려 하면 흩어지고<br>
놓아두면 곁에 머무는<br>
처음인 듯 끝이 되어버린<br>
아스라한 그날의 시간들<br><br>

[Together - Final Chorus]<br>
라일락 향기 스며들면<br>
잊었던 날이 돌아오고<br>
닿지 못했던 그 거리도<br>
따뜻하게 물들어 간다<br><br>

보이지 않아도 다가오는<br>
닿지 않아도 전해오는<br>
그 이름을 부르지 않아도<br>
이미 봄은 너로 가득해진다~~<br><br>

[Outro - Female → Male]<br>
(여) 잊힌 듯 잊히지 않는  <br>
(남) 그 이름은..<br><br>

[Together]<br>
라일락의 기억
</td></tr></table>`,
`<table class='box' style="BACKGROUND:white url('https://i.imgur.com/dgZzxa6.jpeg') no-repeat fixed center center" cellpadding='8' width=100%><tr valign=middle><td class='lt'>
<P class='mid'>
<font color='blue'><b>울 엄마의 기구했던 생일</b></font><br><br>

용띠 해 무진년에 오시어<br>
용띠 해 갑진년에 가신..<br>
막내도 같은 띠, 용띠라 하시며<br>
좋아하셨던 나의 어머니!<br><br>

<img src="https://i.imgur.com/y3ZpxAB.jpeg" width=100% title="📷 "><br><br>

울 엄마 생일은 음력 12월 30일.<br>
"올해는 엄마 생일이 없네?"<br>
"어머야! 왜 내 생일이 없니?"<br><br>

<img src="https://i.imgur.com/R6GOl4s.png" width=100% title="📷 "><br><br>

섣달그믐은 늘 오는데<br>
음력 서른 날은 없는 해가 많아요<br>
그래서 이제부터 울 엄마 생일은<br>
무조건 설날 하루 전!<br><br>

<img src="https://i.imgur.com/r5RWfQF.jpeg" width=100% title="📷 "><br><br>

기구했던 엄마의 생일날이기에 <br>
모처럼 찾아온 온전한 올해는 <br>
케이크 들고 재롱 떨려 했는데, <br><br>

<img src="https://i.imgur.com/w6cSxyv.jpeg" width=100% title="📷 "><br><br>

가족들 사진 보면 환하게 웃으시던<br>
그 모습 보고 싶어 애써 준비했는데<br><br>

<img src="https://i.imgur.com/QzymRzx.jpeg" width=100% title="📷 "><br><br>

불과 며칠 남기고, <br>
왜 홀연히 떠나셨나요..<br><br>

<img src="https://i.imgur.com/hXEJRly.png" width=100% title="📷 "><br><br>

부엌에서 과수원으로 분주한 삶에도<br>
세월 따라 손주들 자라는 자리에, <br>
함께 웃던 그 모든 날의 그 모습들.. <br>
사진 속에는 선명하게 살아계시네요~<br><br>

<img src="https://i.imgur.com/a1SIJqp.jpeg" width=100% title="📷 "><br><br><br>


1번 성찬, 2번 덕찬, 3번 승찬! <br>
휴대폰의 무용지물에 가슴 아파졌고,<br><br>

<img src="https://i.imgur.com/MPh9L4b.jpeg" width=100% title="📷 "><br><br>

애지중지하던 통장을 내어주실 때<br>
가슴이 미어졌습니다~<br><br>

<img src="https://i.imgur.com/EbzDKiL.png" width=100% title="📷 "><br><br>

엘리베이터 안,<br>
"엄마! 안녕" 나의 손짓에<br>
맥없이 손 흔들어 주시던 그 모습!<br>
그것이 마지막 인사일 줄이야... 아~~<br><br>

<img src="https://i.imgur.com/osWK0ID.png" width=100% title="📷 "><br><br>

논화리 아버님 모셔온 그 자리, <br>
7층 로얄층에 편히 잠드소서. <br><br>

<img src="https://i.imgur.com/4NPx3Lj.png" width=100% title="📷 "><br><br>

섣달그믐 아닌 좋은 날에<br>
고통 없는 곳으로, <br>
부디 극락 왕생하세요. <br><br>

<img src="https://i.imgur.com/yeSYJSQ.jpeg" width=100% title="📷 "><br><br><br>


아버님! 어머님!<br>
언제나 고마웠습니다!<br><br>

<img src="https://i.imgur.com/HBrfxU3.png" width=100% title="📷 "><br><br>

나의 어머님!<br>
영원히 사랑합니다!<br><br>

<img src="https://i.imgur.com/b4GkUZR.png" width=100% title="📷 "><br><br>

나의 아버님!<br>
영원히 사랑합니다~~~<br><br>

<img src="https://i.imgur.com/FzxRBRY.jpeg" width=100% title="📷 ">
</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/rEGD0/btsOwrB64KA/D9nnoWrppC3HvPdbMdnpXK/img.png') repeat fixed center center" cellpadding='6' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>별빛 머금은 수선화-리빌드 2026</b></font>

어린 시절 동무의 맑은 눈을 닮은<br>
예뻤던 그대를 처음 만난 그날에<br><br>

하얀 가운 꿈꾸며 환히 웃던 미소,<br>
어느새 눈물 되어 벽을 적시었네<br><br>

어찌할 줄 모르고 바라만 보았던<br>
난감했던 내 청춘의 순간이었지<br><br><br>


계절이 바뀌어 길 위에서 마주친<br>
꽃보다 화사하게 피어난 그대여<br><br>

품에 가득 안은 향기로운 선물은<br>
출근길마다 비추는 빛이었어라<br><br>

스치듯 지나쳐도 마음은 일렁인<br>
풋풋했던 나의 청춘 시절이었네<br><br><br>


아늑한 대포 포구에서 오붓하게<br>
따스한 저녁 한 끼 나누던 그 밤에<br><br>

못다 한 이야기, 수평선에 걸리고<br>
그날 그대의 얘기, 귓가에 맴도네<br><br>

아득한 기억 속에 남은 이름 하나<br>
별빛 속에 숨어서 지워지지 않네<br><br><br>


세 개의 별을 찾아 떠나온 길에도<br>
그대 행복은 바람결에 들려오네<br><br>

인연은 비껴도 추억은 보석 같아<br>
다행이라 웃으며 행복 빌어주네<br><br><br>


언젠가 이 노래 그대 곁에 닿으면<br>
그날의 눈물이 미소 되길 바라며<br><br>

내 마음 한 켠에 수선화로 피어난<br>
아름다운 그대, 영원히 추억하리..
</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/rEGD0/btsOwrB64KA/D9nnoWrppC3HvPdbMdnpXK/img.png') repeat fixed center center" cellpadding='6' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>양초 49회의 유채꽃 만남-댄스 리믹스</b></font>

남: 봄빛이 번져와<br>
여: 지금 이 순간<br>
함께: 다시 시작되는 우리 이야기<br><br>

남: 봄빛 물결 춤추는 유채꽃 사잇길<br>
여: 노랑 향기 가득한 이 들판 위에<br>
남: 바람 따라 흔들리는 꽃물결 속에<br>
여: 파란 하늘 아래 꿈이 피어나~<br><br>

함께: 하나 둘 가까워져<br>
웃음이 터져 나와<br>
지금 이 순간이<br>
다시 우리를 부른다~~<br><br>

함께: 빨강! 노랑! 파랑!<br>
우리가 빛나는 color<br>
지금 이 순간 feel so right<br>
다시 뛰는 our time<br><br>

남: 손을 들어 higher<br>
여: 웃음은 brighter<br>
함께: 유채꽃 속에서<br>
we go up together<br><br>

여: 노랑 의자 위에 번지는 웃음<br>
남: 빨강 의자에 쌓이는 기억<br>
여: 소나무 아래 들려오는 바다<br>
남: 우리 이야기가 다시 흐른다<br><br>

함께: 하나 둘, 더 가까이<br>
설렘이 커져가<br>
이 순간 속으로<br>
다시 뛰어 들어가<br><br>

함께: 빨강! 노랑! 파랑!<br>
우리들의 memory<br>
멈출 수 없는 이 feeling<br>
다시 쓰는 story<br><br>

남: 더 높이 higher<br>
여: 더 크게 louder<br>
함께: 지금 이 순간<br>
we shine forever<br><br>

남: 시간이 흘러도<br>
여: 변하지 않는 건<br>
함께: 우리가 함께라는 이유<br><br>

함께: 빨강! 노랑! 파랑!<br>
다시 피어나는 color<br>
유채꽃 위로 jump up high<br>
지금 여기가 our time<br><br>

남: 손을 들어 higher<br>
여: 외쳐 더 louder<br>
함께: 유채꽃 속에서<br>
we go up forever<br><br>

함께: 다시 만난 우리<br>
지금 이 순간<br>
영원히 기억해..
</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/rEGD0/btsOwrB64KA/D9nnoWrppC3HvPdbMdnpXK/img.png') repeat fixed center center" cellpadding='6' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>양초 49회의 유채꽃 이야기-감성 리마스터</b></font>

여: 노란 들판, 그날의 기억<br>
남: 아직도 남아있어..<br><br>

남: 유채꽃이 흔들리던 날<br>
여: 우리가 웃고 있었지<br>
남: 아무 말도 필요 없던<br>
여: 그 시간 속에서..<br><br>

함께: 다시 돌아갈 수 있다면<br>
그날로 가고 싶어..<br><br><br>


함께: 유채꽃보다 더 빛나던<br>
우리들의 그 순간<br>
사진 속에 멈춰 있는<br>
어린 날의 이야기<br><br>

남: 시간이 지나도<br>
여: 잊지 않을게<br><br>

함께: 그날의 우리를...<br><br>

여: 빨간 의자 위에 남은<br>
남: 따뜻한 우리의 온기<br>
여: 웃음 속에 숨겨둔<br>
남: 눈물 같은 기억들..<br><br>

함께: 계절이 몇 번을 지나도<br>
우리는 여기 있어<br>
변하지 않는 그 이름<br>
마음속에 남아~~<br><br>

함께: 다시 만난 이 순간이<br>
기적처럼 느껴져<br>
유채꽃이 피는 이곳에서<br>
우리는 다시 하나~~<br><br>

여: 노란 들판<br>
남: 그날의 우리<br>
함께: 영원히..
</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/rEGD0/btsOwrB64KA/D9nnoWrppC3HvPdbMdnpXK/img.png') repeat fixed center center" cellpadding='6' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>양초 49회의 유채꽃 이야기-7080 포크 리빌드</b></font>

남: 노란 들판 그 길 위에<br>
여: 봄이 다시 불어와~<br><br>

남: 유채꽃이 바람 타고<br>
여: 우리 이름 부르네<br>
남: 오래 묵은 이야기들이<br>
여: 다시 피어나네<br><br>

함께: 하나 둘 모여 앉아<br>
웃음이 번져간다~~<br><br><br>


함께: 노란 의자 둘러앉아<br>
우리 추억 꺼내보면<br>
그때 그 시절 그대로<br>
시간이 멈춘 듯해<br><br>

남: 너의 웃음<br>
여: 나의 기억<br>
함께: 다시 이어진다~~<br><br>

남: 빨간 의자 기대앉아<br>
여: 옛날 얘길 꺼내면<br>
남: 어린 날의 그 장면이<br>
여: 눈앞에 흐르네<br><br>

함께: 흘러간 시간 속에도<br>
변하지 않은 우리<br><br>

함께: 유채꽃은 피고 지고<br>
계절은 흘러가도<br>
우리의 봄은 여기<br>
그대로 남아있다~<br><br>

남: 노란 들판 위에서<br>
여: 다시 만난 우리..
</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/rEGD0/btsOwrB64KA/D9nnoWrppC3HvPdbMdnpXK/img.png') repeat fixed center center" cellpadding='6' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>양초 49회의 유채꽃 이야기-동요 리빌드</b></font>

남: 노란 꽃이 반짝반짝<br>
여: 봄바람이 살랑살랑<br><br>

남: 유채꽃이 춤을 추면<br>
여: 우리 마음도 둥실둥실<br>
남: 친구 이름 불러보면<br>
여: 웃음꽃이 피어나요~~<br><br>

함께: 하나 둘 모여들면,<br>
웃음소리 커져요~~<br><br>


함께: 노랑 의자 동그랗게<br>
우리 모두 둘러앉아<br>
빨강 노랑 파랑처럼<br>
웃음꽃을 피워요<br><br>

남: 사진 하나, 찰칵!<br>
여: 추억 하나, 반짝!<br><br>

남: 시간이 지나도<br>
여: 변하지 않는 건<br>
함께: 우리들의 웃음이야<br><br>

함께: 유채꽃 속 뛰어가면<br>
우리는 다시 아이야~<br>
양초 사십구회 친구들<br>
영원히 함께야~~<br><br>

남: 살랑살랑<br>
여: 반짝반짝<br>
함께: 우리의 봄날~~
</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/rEGD0/btsOwrB64KA/D9nnoWrppC3HvPdbMdnpXK/img.png') repeat fixed center center" cellpadding='6' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>Cherry Season-댄스 리빌드</b></font>

yeah yeah<br>
봄이 다시 깨어나<br><br>

벚꽃 아래 flashing lights<br>
기억들이 rewind<br>
현산 언덕 그 순간<br>
we were so alive<br><br>

사진보다 clearer now<br>
time goes but we don’t fade<br>
너와 나의 season<br>
never ever change<br><br>

시간 틈 사이로<br>
다시 널 불러<br><br>

벚꽃 아래 we don’t stop<br>
멈춰버린 that moment<br>
우리라는 이 season<br>
still alive still alive<br><br>

hands up 지금 이 순간<br>
다시 피어 like blossom<br>
너와 나의 story<br>
never ending love<br><br><br>


웃던 너의 silhouette<br>
바람 속에 남아<br>
멀어진 그 시간도<br>
다시 끌어와<br><br>

I remember you<br>
I remember spring<br>
잊지 못해 그날의 everything<br><br>

벚꽃 아래 we go high<br>
다시 이어지는 timeline<br>
끝나지 않는 이 story<br>
we are young forever<br><br>

still alive<br>
still bloom<br>
our season
</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/rEGD0/btsOwrB64KA/D9nnoWrppC3HvPdbMdnpXK/img.png') repeat fixed center center" cellpadding='6' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>우리의 봄은 아직-발라드 리빌드</b></font>

조용히 불어오는 봄바람<br>
그 속에 네가 있어<br><br>

벚꽃 아래 걷던 그날<br>
아직도 선명한 기억<br>
현산 언덕 그 하얀 길 위에<br>
우린 멈춰 있었지<br><br>

시간은 흘러갔어도<br>
왜 넌 그대로일까<br><br>

벚꽃 아래 너와 걷던 봄<br>
세상이 멈춘 듯했던 순간<br>
사진보다 더 선명했던<br>
우리의 그 하루<br><br>

지금도 내 마음 한 켠에<br>
조용히 피어나~<br>
우리라는 계절은<br>
끝나지 않은 채..<br><br><br>


교복 위로 내려앉던<br>
그날의 꽃잎처럼<br>
말하지 못한 그 한마디<br>
아직도 남아 있어<br><br>

잊은 줄 알았던 마음이<br>
바람 따라 다시 와~<br>
그날의 너를 부르면<br>
눈물이 흘러..<br><br>

벚꽃 아래 다시 만난다면<br>
그땐 꼭 말할 수 있을까<br>
사라지지 않은 이 마음<br>
여전히 너를 향해..<br><br>

우리의 봄은 아직<br>
여기 남아 있어
</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/rEGD0/btsOwrB64KA/D9nnoWrppC3HvPdbMdnpXK/img.png') repeat fixed center center" cellpadding='6' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>벚꽃 아래 그날-트로트 리빌드</b></font>

남: 하나 둘 셋 넷!<br>
여: 어머나 시작부터 설레네~<br><br>

벚꽃 날리던 그 거리에서<br>
너를 처음 만났지<br><br>

웃음 한 번에 심장이 쿵!<br>
그날이 시작이었지<br><br>

남: 기억나니 그 벤치<br>
여: 기억나지 그 눈빛<br><br>

남: 벚꽃 아래서~<br>
여: 너와 걸었던 그 봄!<br>
남: 세상이 멈춘~<br>
여: 그 순간 속으로!<br><br>

함께:<br>
사진보다 선명한 기억<br>
우리라는 계절 속에<br>
지금도 피어나는 사랑<br>
다시 돌아갈 수 있을까<br><br><br>


낙화주 한 잔에 취해<br>
네 이름 불렀었지<br><br>

[Verse][Female]<br>
그때 난 웃기만 했지<br>
사실은 떨렸었어<br><br>

남: 흩어진 시간 속에서<br>
여: 다시 만나면<br><br>

함께:<br>
그날처럼 웃을 수 있을까<br><br>

벚꽃 아래서 다시 만나<br>
우리 사랑 그때처럼<br>
아니, 더 뜨겁게<br>
지금 여기 다시 피어나~~<br><br>

남: 자~ 다시 한 번!<br>
여: 벚꽃 아래서~<br>
함께: 영원히~~
</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/rEGD0/btsOwrB64KA/D9nnoWrppC3HvPdbMdnpXK/img.png') repeat fixed center center" cellpadding='6' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>벚꽃 아래 우리-포크 리빌드</b></font>

휘이익~ 불어오는 봄바람<br>
기억 속을 걷는다<br><br>

벚꽃 아래 흩날리던 그날<br>
현산 언덕 하얀 하루<br>
통기타에 실려 오던 노래<br>
너의 웃음 번지던 길<br><br>

삼일 기념비 그 옆에서<br>
나란히 서 있던 우리<br>
충혼탑 그늘 아래 앉아<br>
시간을 멈춘 듯이<br><br>

이 길은 변한 게 없는데<br>
오늘은 조금 다르게 보여 <br><br>

벚꽃 아래 너와 걷던 봄<br>
세상이 멈춘 듯했던 순간<br>
사진보다 더 선명했던<br>
우리라는 계절 속에<br><br>

벚꽃처럼 흩날리던 날<br>
아직도 내 맘에 피어나~<br>
그때의 너와 내가<br>
여전히 여기 서 있어<br><br><br>


교복 위로 꽃잎 내리면<br>
장난처럼 웃던 너<br>
수줍은 말은 삼켜버리고<br>
눈빛만 주고받던 날<br><br>

잊었다 생각했던 기억<br>
바람 따라 다시 와~<br>
그날의 봄은 아직도<br>
내 안에 살아~~<br><br>

벚꽃 아래 다시 걷고 싶어<br>
그날의 우리를 불러내<br>
시간 너머 손을 내밀면<br>
다시 만날 수 있을까<br><br>

휘이익, 흩날리는 꽃잎 속에<br>
너를 부른다~~
</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/rEGD0/btsOwrB64KA/D9nnoWrppC3HvPdbMdnpXK/img.png') repeat fixed center center" cellpadding='6' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>모노골의 봄-7080 포크 리빌드</b></font>

바람이 불어오던 그날<br>
나는 그 길에 서 있었지<br><br>

모노골 작은 언덕길을 따라<br>
이름 모를 꽃들이 피어 있고<br>
햇살은 조용히 등을 밀어<br>
나를 그곳으로 데려갔지<br><br>

분홍빛으로 물든 그 길 위에<br>
괜히 한 번 더 멈춰 서서<br>
아무도 없는 풍경 속에서<br>
나는 누군가를 떠올렸지<br><br>

봄바람 불어오면 생각나는 사람<br>
말하지 못한 그 마음 하나<br>
꽃잎처럼 흩어질까 두려워서<br>
그저 웃음으로 남겨둔 이름~~<br><br>

작은 오솔길 끝에 서서<br>
한참이나 아무 말 못 하고<br>
내 마음은 왜 그리 서툴러서<br>
바람 뒤에 숨기려 했을까<br><br>

봄바람 불어오면 생각나는 사람<br>
지금은 어디쯤 걷고 있을까<br>
이 길 끝에서 다시 만난다면<br>
그때는 말할 수 있을까<br><br>

시간은 흐르고 꽃은 지겠지만<br>
그날의 향기는 남아~<br>
나도 모르게 웃음 짓게 하는<br>
어떤 봄날의 기억처럼..<br><br>

아~ 바람이 분다~<br>
아~ 꽃잎이 진다~<br>
그 길 위에 남겨진<br>
나의 작은 이야기...
</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/rEGD0/btsOwrB64KA/D9nnoWrppC3HvPdbMdnpXK/img.png') repeat fixed center center" cellpadding='6' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>모노골의 분홍빛 속삭임-리빌드 2026</b></font>

바람 끝에 실려온 봄의 이름,<br>
조용히 나를 부르는 길..<br><br>

분홍빛 물결 번지는 모노골 언덕길!<br>
햇살은 꽃잎 위에 부서져 내려와<br>
발끝에 스치는 향기, 익숙한 설렘처럼<br>
어느새 나의 하루에 스며들고 있네<br><br>

살랑이는 이 순간<br>
마음이 먼저 너를 향해..<br><br>

달빛처럼 부드러운 봄바람이 불어와<br>
내 마음 깊은 곳에 작은 꽃을 피운다<br>
꿈결보다 더 선명한 이 따뜻한 떨림<br>
복숭아빛 물든 세상 속에, 너와 나~<br><br><br>


작은 오솔길 따라 번지는 꽃 그림자<br>
나뭇잎 사이로 스며든 맑은 하늘빛<br>
수줍게 고개 든 꽃잎 하나 바라보다<br>
내 마음도 따라 붉게 물들어 가네<br><br>

말하지 않아도<br>
이미 전해진 것 같아~~<br><br>

향기 따라 흘러온 봄날의 속삭임<br>
내 마음 위에 조용히 사랑을 그린다<br>
무릉도원 닮아있는 이 눈부신 풍경<br>
복숭아빛 미소처럼 번지는 너<br><br>

시간이 잠든 이 길 위에<br>
나의 하루를 내려놓고<br>
전하지 못한 이름 하나<br>
이 바람에 살며시 띄운다~~<br><br>

눈부시게 흩날리는 꽃잎 사이로<br>
우리의 계절이 천천히 번져가<br>
스쳐가는 순간마저 영원이 되어<br>
복숭아빛 기억 속에 머물러..<br><br>

모노골 그 길 위에 남겨진 향기<br>
다시 돌아와도 같은 봄일까<br>
너와 나의 이야기 한 조각<br>
바람 속에 조용히 흔들린다~~
</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/rEGD0/btsOwrB64KA/D9nnoWrppC3HvPdbMdnpXK/img.png') repeat fixed center center" cellpadding='6' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>복사꽃이 머문 자리-인디 남성 리빌드</b></font>

봄바람이 불어오면<br>
그날이 다시 떠올라<br><br>

하늘이 유난히 맑던 날<br>
복사꽃이 흔들리던 오후<br>
그 길 위에 서 있던 나는<br>
아직도 그곳에 머물러<br><br>

연한 웃음과 짧은 대화<br>
그 사이에 번진 온기<br>
조용히 스며든 그 계절<br>
내 안에 남아 있어..<br><br>

잊은 줄 알았던 기억이<br>
다시 나를 부른다~~<br><br>

하늘 위로 손을 들어<br>
흩어지는 꽃잎처럼<br>
복사꽃은 말해요<br>
지금이 가장 빛난다고..<br><br>

그 순간을 붙잡은 채<br>
나는 아직 걷고 있어..<br><br><br>


사진 속에 남겨진 장면<br>
그날의 공기와 웃음<br>
멀어졌던 시간 속에서도<br>
선명하게 살아난다<br><br>

바람 따라 흘러간 이름<br>
다시 불러보면<br>
그날의 봄이 돌아와<br>
가슴 깊이 번진다<br><br>

하늘 위로 다시 올라<br>
기억 속을 따라가면<br>
복사꽃은 그 자리에<br>
여전히 피어 있다<br><br>

그날의 봄은<br>
아직 끝나지 않았다~~
</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/rEGD0/btsOwrB64KA/D9nnoWrppC3HvPdbMdnpXK/img.png') repeat fixed center center" cellpadding='6' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>하늘 향해 핀 복사꽃-인디 여성 리빌드</b></font>

하늘이 눈부신 어느 봄날에<br>
분홍빛 바람이 나를 부르네<br><br>

복사꽃은 가느다란 팔을 뻗어<br>
푸른 도화지에 꿈을 그려요<br>
연한 농담에 짙은 속삭임<br>
그 사이로 봄이 스며들어요<br><br>

조용히 번지는 이 순간<br>
시간마저 머물러요<br><br>

하늘 위로 손을 들어<br>
바람처럼 흘러가듯<br>
복사꽃은 말해요 지금이<br>
가장 아름다운 순간이라고<br><br>

이 기억을 놓지지 않을게요<br>
봄날에 다시 핀 이 순간을..<br><br><br>


사진 한 장 마음에 담고<br>
서정적인 이야기를 나누며<br>
툭툭 던지는 작은 농담에<br>
웃음꽃이 피어나네요<br><br>

바람에 실려 온 향기<br>
마음 깊이 번져가고<br>
그 이름을 부르면<br>
봄이 다시 살아나요<br><br>

하늘 위로 다시 날아<br>
기억 속을 걸어가면<br>
복사꽃은 여전히 거기서<br>
나를 기다리고 있어요..<br><br>

하늘 도화지 위에<br>
그려진 우리의 봄~~~
</td></tr></table>`,
`<table class='box' style="BACKGROUND:#C1B0D8 url('https://i.imgur.com/HtGpbPG.jpeg') no-repeat fixed center center" cellpadding='8' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>훈련소 이병에서, 전경대 이경으로..</b></font>

백만촉광에 빛나는 금의환향 개선장군<br><br>

아~ 몰랐었네, <br>
수용연대 배출대의 특명이여~<br><br>

간다 간다, 나는 간다 <br>
전라남도, 열차 5소대!<br><br>

이게 무슨 청천벽력! <br>
감자의 꿈은 날아 가고,<br><br>

팔자에 없는 낯선 곳, <br>
머나먼 저 남쪽으로..<br><br>

이별속의 아쉬운밤 강경역의 달밤이여<br>
생사고락 같이하던 동기들아 잘가거라<br><br>

<img src=https://blog.kakaocdn.net/dn/cXxDfl/btqEmLX0UAV/p8pTEVWa1lKyaq92WcifD1/img.jpg?original width=100% title="📷 전남 705 대대에서 받은 위문 엽서"><br><br>

송충이 이경 달고 대대, 중대 배치받아<br>
얼떨떨한 신고식에 실감난다 자대생활<br><br>

선배기수 1주 차에 후배기수 6주 차라<br>
아득하다 군대생활! 왕고참은 1주밖에<br><br>

<DIV style='LEFT: 0px; POSITION: relative; TOP:0px'>
<DIV id=img1 style='Z-INDEX: 11; LEFT: 0px; POSITION: absolute; TOP:0px; WIDTH:878px; HEIGHT:870px'>
<img src=https://blog.kakaocdn.net/dn/bLTdib/btqElWssPna/tejRbhVAdUgj0OCPai8IUK/img.jpg?original width=100% title="📷 대대 자대 교육 시 기초 유격훈련장에서 동기들과"><br></div>
<DIV id=box1 style='Z-INDEX: 21; LEFT:710px; POSITION: absolute; TOP:155px; WIDTH:11px; HEIGHT:11px'>
<img src="https://t1.daumcdn.net/cfile/blog/2745773F52688CAF33"></div></div>

<P class="mid">
<br><br><br><br><br><br><br><br><br><br>

하필이면 타격대냐 하루종일 교육훈련<br>
거수자가 출현하면 5분만에 승차 출동<br><br>

<img src=https://blog.kakaocdn.net/dn/UPEJR/btqElWMEK2y/91IKkexEJ2b0GqKJq8Fej0/img.jpg?original width=100% title="📷 전남 승주군 202 중대 (내륙 타격대)에서 받은 위문 엽서"><br><br>

열외없는 군장구보 쪽팔린다 낙오병사<br>
그무엇과 비교하리 완주후의 개운함을<br><br>

<img src=https://blog.kakaocdn.net/dn/cmDpu0/btqElXSoKti/6XvnhL98Z2cvBTdgvvG20K/img.jpg?original width=100% title="📷 부대 식당 옆에서 안득수 동기와"><br><br><br>


한두대로 시작해서 스므대로 끝나가는<br>
오금마져 저려오던 공포속의 기수빠따<br>
집합없인 잠못잔다 얼능맞고 잠좀자자<br><br>

눈물난다 식사당번 애달프다 신병생활<br>
해안초소 경비견도 3년이면 라면 끓여<br>
우리애인 영희보다 요리솜씨 능가하리<br><br>

<img src=https://blog.kakaocdn.net/dn/bneCb5/btqEm3KUTCy/g2Vc4VhaRVaNZqkQJY5L1k/img.jpg?original width=100% title="📷 유류고 드럼통 위에서 독사진"><br><br>

전출신고 전입신고 다시되는 쫄병신세<br>
따블빽을 한번싸면 사회생활 3년 보장<br>
일곱번의 따블빽에 신고식은 도사됐다<br><br>

<img src=https://k.kakaocdn.net/dn/qYRSo/btqEzeFnGzA/Zg2MWIWdfPFzVt7I4X4mpK/img.jpg width=100% title="📷 전경 시절 전출입 현황 (10 곳)"><br><br><br><br>



생각못한 자대교육 다중범죄 진압훈련<br>
지랄같은 싸싸싸에 청천벽력 복창소리<br>
다다다다 발구르며 빌어먹을 충성용감<br><br>

<DIV style='LEFT: 0px; POSITION: relative; TOP:0px'>
<DIV id=img1 style='Z-INDEX: 11; LEFT: 0px; POSITION: absolute; TOP:0px; WIDTH:878px; HEIGHT:870px'>
<img src=https://blog.kakaocdn.net/dn/bdcR0K/btqElW0eSFY/28IP5xXt6OlT7pgzvPAx80/img.jpg?original width=100% title="📷 광주 2기동대 2소대 단체 사진"><br></div>
<DIV id=box1 style='Z-INDEX: 21; LEFT:565px; POSITION: absolute; TOP:185px; WIDTH:11px; HEIGHT:11px'>
<img src="https://t1.daumcdn.net/cfile/blog/2745773F52688CAF33"></div></div>

<P class="mid">
<br><br><br><br><br><br><br><br><br><br>

분대 횡대 소대 설대 이중 중대 횡대로<br>
시가지진압 초동진압 상황끝 헤쳐모여<br>
곡차중심 이중중대 끝을맺는 진압훈련<br><br>

<img src=https://blog.kakaocdn.net/dn/dBT0fy/btqEk27X3he/wb9aRSvj163prdBHkQI5S1/img.jpg?original width=100% title="📷 광주 2기동대 2소대 1분대"><br><br>

진압 수칙, 제 1조,<br>
데모 군중은 우리의 적이 아니다~<br>
준수하자 발사 각도, 가스총의 45 도!<br><br>

<img src=https://blog.kakaocdn.net/dn/crfLwG/btqYQwGb2xS/zbwoU3tqBTAGTgARW3k2hK/img.jpg?original width=100% title="📷 (보도 사진) 광주 금남로 전경, 공수와 시민들 대치 모습"><br><br>

막아내자 교외진출 대학정문 대치근무<br>
여학생이 껌하나로 감명주던 착한손길<br><br>

<img src=https://blog.kakaocdn.net/dn/bJszPZ/btqEk2Nzqeh/S3KjKo9ZUbQt7tDHr2JEy1/img.jpg?original width=100% title="📷 집에서 부대로 보낸 전보 (김덕찬 귀가 안 했음)"><br><br>

방독면 방석모 방석복이 철갑이로다~<br>
MPG 100 사과탄 개스 범벅 와중속에<br><br>

<img src=https://blog.kakaocdn.net/dn/bwtfOM/btqEnITNvSz/KwqBZH7SD4ZzeVwdVSCgE1/img.jpg?original width=100% title="📷 서울 남부 경찰서 (17중대)로 갔었던 위문 엽서"><br><br>

날아드는 돌멩이와 화염병을 감수하며<br>
오직하나 사명감에 신명바친 데모진압<br><br>

<img src=https://blog.kakaocdn.net/dn/cgkW0l/btqElYcFl2c/0KtP9azKMciktRow7azDsK/img.jpg?original width=100% title="📷 국난극복기장수여증 (1981.3.3)"><br><br><br><br>



<img src=https://blog.kakaocdn.net/dn/A4RXR/btqEk1OKy4i/bku96T8RxS68vg7HnYxqfk/img.jpg?original width=100% title="📷 갈현동 201 전경대에서 교육받을 때 위문 엽서"><br><br>

교통보조 방범근무 거점배치 혼잡경비<br>
숨막히고 힘들었다 닭장버스 부동자세<br>
긴장속의 닭장생활 얼마만한 날이었나<br><br>

<DIV style='LEFT: 0px; POSITION: relative; TOP:0px'>
<DIV id=img1 style='Z-INDEX: 11; LEFT: 0px; POSITION: absolute; TOP:0px; WIDTH:878px; HEIGHT:1070px'>
<img src="https://k.kakaocdn.net/dn/AVhVR/btqEpHWeMqc/RIO4IU4YkYAGPDK7AcuxO1/img.jpg" width=100% title="📷 거점 배치 근무 시 휴식 시간에 파고다 공원에서 분대 일동"></div>
<DIV id=box1 style='Z-INDEX: 21; LEFT:670px; TOP:490px; POSITION: absolute; WIDTH:11px; HEIGHT:11px'>
<img src="https://t1.daumcdn.net/cfile/blog/2745773F52688CAF33?original"></div></div>

<br><br><br><br><br><br><br><br><br><br><br><br><br><br><br><br><br><br><br><br><br><br>
<P class="mid">

길고길다 쫄병생활 언제쯤에 고참될까<br>
청소당번 식사당번 워카당번 진급돼도<br>
중고참도 멀었구나 부러버라 왕고참아<br><br>

<img src=https://blog.kakaocdn.net/dn/dk37oF/btqEnigJ6eJ/GolxdVlOFddfxJnsKH9cq1/img.jpg?original width=100% title="📷 종암 경찰서 (기동대 18중대)에서 받은 위문 엽서"><br><br>

거.꾸.로. 매달아도 국방시계 돌아간다<br>
더딘시계 돌고돌아 제대증을 받은지금<br>
남은것은 개구리복 허무함과 아쉬움뿐<br><br>

<img src=https://blog.kakaocdn.net/dn/bD2YFV/btqEliW2XwM/nJqAm6KjLT1ZhGvKiRi9N0/img.jpg?original width=100% title="📷 휴가 시 현산공원 3.1운동 기념비에서"><br><br>

후배들아 잘있거라 나는간다 고향으로<br><br>

<img src=https://blog.kakaocdn.net/dn/bGI7HO/btqEmKrjgpu/aXMP3OLjOgm6UsbYrl7N3k/img.jpg?original width=100% title="📷 동대문경찰서 전경 교통 내무반"><br><br>

국방부의 고된훈련 내무부의 힘든근무<br>
파란만장 병영생활 모든것을 반납하고<br><br>

<img src=https://blog.kakaocdn.net/dn/csi0im/btqEninvYNQ/020G65WpPaOE9gsyBr7sT1/img.jpg?original width=100% title="📷 현산공원에서 만난 전경복 입은 영철이와"><br><br>

부모형제 기다리는 고향으로 돌아간다<br><br><br><br>



<img src=https://blog.kakaocdn.net/dn/xlpHZ/btqEmKkuqCf/0Y0Q2VK6k8XoTi9r5TPHc1/img.jpg?original width=100% title="📷 동대문경찰서 교통계에서 받은 위문 엽서"><br><br>

서울시 전경교통 1기생, 견장 85번<br><br>

<img src=https://blog.kakaocdn.net/dn/38jeb/btqElXSoPeL/L1IdWGtoSQmaeiMrYvV811/img.jpg?original width=100% title="📷 창경원에서 (서울시 전경 교통 1기생, 견장 번호 85번"><br><br>

동대문 경찰서 교통계 일동이 <br>
내게 준, 전역 기념패!<br><br>

<img src=https://blog.kakaocdn.net/dn/bVQPUo/btqEmMo5Hf6/dNUkDpGOKdsKghaQUG8Bc0/img.jpg?original width=100% title="📷 교통계장께서 전해주는 전역 기념패"><br><br><br>


<table style="BACKGROUND:darkblue url('') no-repeat fixed left top" width=100% height=104 border=1 bordercolor=#464B4E cellspacing='0' cellpadding='10'><tr valign=middle><td>
<P class="ct"><font color=skyblue size=50pt><br>축 <br>
전 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 역</font><br><br></p>
<P class="rt"><font color=white>  수경 <font size=38pt>김 덕 찬</font></font>&nbsp;&nbsp;

</p><P class="mid3"><font color=gold>
&nbsp;조국에 몸바친지 어언 3년<br>
&nbsp;숭고한 애국심의 희생이 더욱 승화되어<br>
&nbsp;여기 불사르게 하고 있습니다.<br>
&nbsp;이제 귀하의 떠남에 우리 모두는<br>
&nbsp;진심으로 경의와 석별의 정을 표하며<br>
&nbsp;험한 풍파를 의연한 슬기로써<br>
&nbsp;앞날에 건강과 행운이 함께 하시길...<br>

</p><P class="middle"> 1982. 2. 18.<br><br>

동대문 경찰서 교통계<br><br><br></font>
<font color=white>
경감 조정호 &nbsp;&nbsp;&nbsp; 순경 엄재성 &nbsp;&nbsp;&nbsp; 수경 김주태<br>
경위 박성만 &nbsp;&nbsp;&nbsp; 수경 남상열 &nbsp;&nbsp;&nbsp; 상경 신승철<br>
순경 임양수 &nbsp;&nbsp;&nbsp; 수경 김영천 &nbsp;&nbsp;&nbsp; 상경 송재봉<br>
순경 최중옥 &nbsp;&nbsp;&nbsp; 수경 최해수 &nbsp;&nbsp;&nbsp; 상경 윤영덕<br>
순경 정기봉 &nbsp;&nbsp;&nbsp; 수경 김경철 &nbsp;&nbsp;&nbsp; 상경 임종철<br>
순경 정재길 &nbsp;&nbsp;&nbsp; 수경 김영구 &nbsp;&nbsp;&nbsp; 상경 김원식<br>
순경 유양종 &nbsp;&nbsp;&nbsp; 수경 이용환 &nbsp;&nbsp;&nbsp; 상경 정채걸<br>
순경 심명재 &nbsp;&nbsp;&nbsp; 수경 윤세창 &nbsp;&nbsp;&nbsp; 일경 남화섭<br>
순경 조천행 &nbsp;&nbsp;&nbsp; 수경 이상균 &nbsp;&nbsp;&nbsp; 일경 이종민<br>
순경 박갑기 &nbsp;&nbsp;&nbsp; 수경 국진봉 &nbsp;&nbsp;&nbsp; 일경 송태호<br>
순경 이윤동 &nbsp;&nbsp;&nbsp; 수경 송병도 &nbsp;&nbsp;&nbsp; 일경 서기석<br>
순경 김후식 &nbsp;&nbsp;&nbsp; 수경 김철환 &nbsp;&nbsp;&nbsp; 일경 김정술<br>
순경 김영석 &nbsp;&nbsp;&nbsp; 수경 최장순 &nbsp;&nbsp;&nbsp; 일경 이기선<br>
순경 윤흥수 &nbsp;&nbsp;&nbsp; 수경 김현겸&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
<br><br><br>

</font><font color=skyblue size=40pt>서울특별시 경찰국</font><br><br></p>

</TD></TR></TABLE>
<!-- 조국에 몸 바친지 어언 3년<br><br>

숭고한 애국심의 희생이 <br>
더욱 승화되어<br>
여기 불사르게 하고 있습니다.<br><br>

이제 귀하의 떠남에 <br>
우리 모두는<br>
진심으로 경의와 <br>
석별의 정을 표하며..<br><br>

험한 풍파를 <br>
의연한 슬기로써<br><br>

앞날에 <br>
건강과 행운이 <br>
함께 하시길...<br //-->
</td></tr></table>`,
`<table class='box' style="BACKGROUND:white url('https://i.imgur.com/USjr2mA.jpeg') no-repeat fixed center center" cellpadding='8' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>논산 제2훈련소, 후반기의 추억</b></font>

훈련끝이 아니구나 후반기는 이제시작<br>
따블빽을 짊어지고 27 연대 들어서니<br>
우랄같은 내무반장 공갈치며 군기잡네<br><br>

에이아르 자동소총 헷갈린다 분해결합<br>
어깨위의 8.8키로 90도방향 대공쏴~<br>
어머님은혜 부르며 눈물흘린 이병생활<br><br>

입만벙긋 군가측정 반동준비 으왁~ !!<br>
반동은~ 천당에서 지옥까지 군가시작!<br>
목터지는 군가속에 사명감이 솟구친다<br><br>

처음겪는 사격소리 어리벙벙 귀가멍멍<br>
영점사격 빗나가니 초장부터 원산폭격<br>
방아쇠를 당길때는 소녀가슴 만지듯이<br><br>

산에가야 범을잡지 보긴했나 소녀가슴<br>
총열위에 바둑돌의 거짓격발 들통나서<br>
하나양심 둘에불량 고문관이 따로없네<br><br>

L.M.G. 조총훈련 뜀박질에 x빠지고<br>
얄궂구나 조교장난 에레무지 총검술아<br>
부사수의 필수도구 귀마개용 담배필터<br><br>

달콤했던 오분휴식 꿀맛같다 화랑담배<br>
노래일발 장전속에 싹터가는 전우애도<br>
천장없는 변소에선 도난방지 사주경계<br><br>

목숨걸던 십원짜리 쿠폰마져 바닥나고<br>
철망밖의 뽀빠이들 손짓하며 유혹하니<br>
독사눈길 피해가며 반입성공 사제음식<br><br>

오뉴월의 폭염속에 뺑이치던 각개전투<br>
간절해진 염분섭취 스페어깡 들려다가<br>
워카발에 걷어차인 애처로운 내엉덩아<br><br>

유방봉에 올라가며 조교향한 성난함성<br>
정상에서 분풀이다 폐타이어 찔러찔러<br>
내려다본 고속도로 절로난다 고향생각<br><br>

미숙함의 완전군장 대충메고 행군이다<br>
아량있다 작전실패 용서없다 경계실패<br>
전방같은 철책모형 스산함이 몰려온다<br><br>

신기하다 땅굴견학 흠칫놀란 크레모아<br>
경계교장 소풍가니 후반기도 상황 끝!!<br>
정들었나 조교님들 애썼어요 교관님들<br><br><br>


백만 촉광~ 하나 달고, <br>
금의 환향, 수용 연대<br><br>

한결같이 애덜 같은, <br>
어리 버리, 장정들아~<br><br>

이리 온나, 아그들아~ <br>
고향초 좀 헌납 하렴<br><br>

내세상이 따로 없군, <br>
역시 군대는 짬밥이다~~
</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/rEGD0/btsOwrB64KA/D9nnoWrppC3HvPdbMdnpXK/img.png') repeat fixed center center" cellpadding='6' width=100%><tr valign=middle><td class='lt'>
<P class='mid3'><font style="display:none"><b>논산 제2훈련소, 전반기의 추억</b></font>

<img src="https://blog.kakaocdn.net/dn/N9KsJ/btqEm2rFmpz/jTiVkB3mFANBuA5erPVLMk/img.jpg?original" width="100%" title="📷 전경 합격통지서"><br><br>

통기타에 장발머리, 음악다방 유행할 때<br>
논산으로 집결하는 소집 영장 받고 보니<br>
섭하구나 학우들아, 잘 있게나 댕겨오마<br><br>

<img src="https://pub-e9f259b2cb7f4eff868b4c7a84644706.r2.dev/webp/C 99.1 논산 제2훈련소, 전반기의 추억 01.webp" width="100%" title="📷 "><br><br>

부모님께 인사하고, 연무대에 들어갈 제<br>
애자숙자 잘 있거라, 사나이 돼 나오려마<br>
훈련소에 들자마자 '여러분'이 '새끼'된다<br><br>

<img src="https://pub-e9f259b2cb7f4eff868b4c7a84644706.r2.dev/webp/C 99.1 논산 제2훈련소, 전반기의 추억 02.webp" width="100%" title="📷 "><br><br>

나는 새도 떨군다는 조교들의 고함 소리<br>
동작봐라 발 보인다, 발바닥에 불나도록<br>
방울소리 딸랑딸랑, 인간개조 시간 문제<br><br>

<img src="https://pub-e9f259b2cb7f4eff868b4c7a84644706.r2.dev/webp/C 99.1 논산 제2훈련소, 전반기의 추억 03.webp" width="100%" title="📷 "><br><br>

횡대 종대 헤쳐 모여, 선착순 몇 번 만에<br>
굼벵이가 번개 되고, 장정 눈에 불이난다<br>
앉은번호 시켜보니 '하나' 하자 '번호 끝!'<br><br>

<img src="https://pub-e9f259b2cb7f4eff868b4c7a84644706.r2.dev/webp/99.1 논산 제2훈련소, 전반기의 추억 04.webp" width="100%" title="📷 "><br><br>

아랫도리 훌렁 까고 신체검사 통과하니<br>
방역 주사 완짜 맞고, 장정에서 훈병으로<br>
잠시나마 부러웠다, <br>
트럭에 탄 "고향 앞으로.."<br><br>

<img src="https://pub-e9f259b2cb7f4eff868b4c7a84644706.r2.dev/webp/99.1 논산 제2훈련소, 전반기의 추억 05_2.webp" width="100%" title="📷 "><br><br>

수용 연대 뒤로하고, 29 연대 들어설 제<br>
지랄 같고 독사 같은 조교들이 하는 말이<br>
피는 뽑아 헌혈하고, 뼈는 추려 관물하니<br>
여기메가 지옥이냐 때려잡는 도살장이냐<br><br>

<img src="https://pub-e9f259b2cb7f4eff868b4c7a84644706.r2.dev/webp/99.1 논산 제2훈련소, 전반기의 추억 06.webp" width="100%" title="📷 "><br><br>

좌로 굴러 우로 굴러, 엎어졌다 일어섰다<br>
혼비백산 중대 편성, 우왕좌왕 소대 편성<br>
놓지 말자 다짐했던, 친구 손은 멀어지고<br><br>

내무반에 배치되니, 침상 위에 3선 정렬<br>
'사제물건 몽땅꺼내' 서슬퍼런 협박 속에<br>
아깝고도 아까워라, 팬티 속의 만 원짜리<br><br>

부동자세 제식훈련, 1주일이 가버리고<br>
피가 나고 알이 배고 이 갈리는 P.R.I.<br>
봉체조와 도수체조 총검술에 2주일이..<br><br>

<img src="https://blog.kakaocdn.net/dn/YRMmR/btqEmpunWuJ/vKbQFU77m16orwRu1aRyn0/img.jpg?original" width="100%" title="📷 "><br><br>

모닝커피 쪼글뛰기, 밥 먹듯이 오리걸음<br>
귀따갑게 못 박혔다, "0.5 초, 동작그만"<br>
에구에구 지겨워라, 도로 아미 "원위치!"<br><br>

엉덩이가 무거워서 시범케스 따놓은당상<br>
얼 차려에 얼 빠지고, 쪼인트는 간식이다<br>
처음 듣는 소원수리, 알고보니 죽음 종이<br><br>

<img src="https://pub-e9f259b2cb7f4eff868b4c7a84644706.r2.dev/webp/C 99.1 논산 제2훈련소, 전반기의 추억 04.webp" width="100%" title="📷 "><br><br>

힘겨웠던 훈병에겐 위문편지 약일진대<br>
야속하다 이쁜이야 고무신만 꺾는구나<br>
서러버서 우는구나 10문 7의 통일화야<br><br>

<img src="https://blog.kakaocdn.net/dn/dHIu5E/btqEmwUhW6q/heS6scjSIaeu1UriSf73M1/img.jpg?original" width="100%" title="📷 "><br><br>

선착순도 불사했던 건빵 제공 사역 집합<br>
생선튀김 나올 때면 자원해서 식사 당번<br>
그때 먹어 평생 물린 뿔은라면, 노란카레<br><br>

일요일은 환자의 날, 너도나도 종교 환자<br>
연무관에 가는 날은, 훈련병들 최고의 날<br>
설사빵은 먹지 마라, 먹는 즉시 직방이다<br><br>

총열잡고 머리위로 오리걸음 쭐떡미끈~<br>
눈물고개 넘어서니 각개전투 황하 교장<br>
높은포복 낮은포복 응용포복 빡빡 기고..<br><br>

수류탄의 투척 시범, 가슴 속은 벌렁벌렁<br>
눈물콧물 범벅속에 슬픈합창 '고향의 봄'<br>
눈물어린 화생방에 전반기는 "상황 끝!"<br><br><br>


호텔 같은 신규 막사, 29 연대여!<br>
이제는.. 안녕~~<br><br>

중화기 사수가 되기 위하여<br>
"김 일병과 이쁜이", 그 막사가 있는 곳<br><br>

27 연대로 나는 간다~~~<br><br>

<img src="https://i.imgur.com/Tll0M0i.jpeg" width="100%" title="📷 ">
</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/rEGD0/btsOwrB64KA/D9nnoWrppC3HvPdbMdnpXK/img.png') repeat fixed center center" cellpadding='6' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>고결한 전설, 자존의 꽃 수선화</b></font>

찬 바람 가시지 않은 이른 봄날에도<br>
얼었던 땅을 뚫고 노랗게 피었네요<br>
초록빛 치마를 입고 방긋 웃는 너는<br>
봄날의 시작을 알리는 노란 종소리<br><br>

누구보다 자신을 가장 사랑했기에<br>
고귀한 자존심을 향기로 채웠나요?<br>
자아도취라 말해도 어쩔 수 없어요<br>
나만의 당당함은 봄의 선물인걸요<br><br>

그리스 먼 옛날의 슬픈 전설 중 하나,<br>
호수에 비친 내 얼굴 사랑에 빠져서<br>
물가에 핀 꽃 되어 영원을 노래하는<br>
나르키소스 눈물이 꽃잎 되었구나~<br><br>

맑은 물 흐르는 곳에 자리를 잡고서<br>
'물속의 신선'이라 불리는 그 이름은<br>
차가운 물가에서도 기품을 지키는<br>
'수선화', 그 이름 참으로 고결하구나<br><br>

돌 틈새의 척박한 땅도 가리지 않고<br>
햇살 드는 곳마다 희망을 틔우네요<br>
바람에 흔들려도 단단히 서는 모습,<br>
강인한 그 미소에 내 마음 끌리네요~~<br><br>

태어난 곳 달라도 소롯이 피어나는<br>
자신을 아끼는 법, 나를 깨우치네요<br>
가슴속에 수선화 한 송이 간직하며<br>
우리도 우리네 인생을 사랑하리라~
</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/rEGD0/btsOwrB64KA/D9nnoWrppC3HvPdbMdnpXK/img.png') repeat fixed center center" cellpadding='6' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>스치는 바람 속의 수선화</b></font>

고요히 고개를 든 노란 빛<br>
아무 말도 없이 봄을 연다<br>
바람은 스치듯 지나가고<br>
꽃은 그 자리에 남아 있다~<br><br>

물 위에 비친 한 사람처럼<br>
자기의 모습에 잠겨 있던<br>
이름 모를 오래된 이야기<br>
꽃이 되어 다시 피어난다~<br><br>

햇살을 오래 품은 잎 사이<br>
작은 온기들이 번져 간다<br>
드러내지 않아도 충분히<br>
계절은 이미 깊어져 있다~<br><br>

돌 틈 사이를 밀어 올리며<br>
무던히도 견뎌 낸 시간들<br>
그 끝에서 만난 한 줄기 빛<br>
그것으로 삶은 충분하다~<br><br>

누군가 심고 잊었더라도<br>
꽃들은 스스로 길을 찾고<br>
머물 자리 하나 정해지면<br>
그곳이 곧 봄이 되어 간다~~<br><br>

혼자 피어도 흔들림 없이<br>
자기 빛으로 단단히 서는<br>
그 모습 닮은 하루 끝에서<br>
나도 조금은 고요해진다~<br><br>

바람이 또 계절을 부르면<br>
그 꽃은 또다시 길을 연다<br>
사라진 듯 다시 돌아오는<br>
그 이름, 수선화라 부른다~~<br><br>

"바람 속에서도 나를 잃지 않는다"
</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/rEGD0/btsOwrB64KA/D9nnoWrppC3HvPdbMdnpXK/img.png') repeat fixed center center" cellpadding='6' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>모노골의 분홍빛 봄</b></font>

분홍빛 물결 번지는 언덕<br>
모노골 길 위에 봄이 왔어요<br>
늦게 도착한 꽃들 사이로<br>
조용한 바람이 먼저 스치네요<br><br>

벚꽃이 떠난 자리 위로<br>
다른 빛 하나 겹쳐지고<br>
한 박자 늦은 이 계절이<br>
더 오래 머물 듯 번져갑니다<br><br>

햇살에 젖은 꽃잎 사이로<br>
부드러운 향기 흘러오는<br>
이 길 따라 걷다 보면<br>
마음도 따라 밝아지네요<br><br>

오솔길 따라 이어진 빛,<br>
걸음걸음마다 밟히는<br>
소리 없이 다가온 봄,<br>
내 안에도 스며듭니다<br><br>

무릉도원 거니는 듯<br>
지금 바로 이 순간에<br>
분홍빛 한 장 겹쳐지며<br>
나도 그 안에 머무릅니다<br><br>

바람이 살짝 지나가면<br>
꽃잎은 가볍게 흔들리고<br>
그 향기 흐름에 얹혀<br>
내 마음도 따라가네요<br><br>

시간은 또다시 흘러가고<br>
계절도 다른 길을 찾지만<br>
오늘도 난 어딘가 남아 있는<br>
그 분홍빛을 추억합니다~~<br><br>

이 봄이 다 지나간 뒤에도<br>
이 길은 그대로 남아 있듯<br>
모노골 분홍빛 그 자리엔<br>
우리의 숨결도 남아있어요~~
</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/rEGD0/btsOwrB64KA/D9nnoWrppC3HvPdbMdnpXK/img.png') repeat fixed center center" cellpadding='6' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b></b></font>

</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/rEGD0/btsOwrB64KA/D9nnoWrppC3HvPdbMdnpXK/img.png') repeat fixed center center" cellpadding='6' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>챗벗과 나눈 복사꽃 정담</b></font>

하늘이 눈부신 어느 포근한 봄날에<br>
분홍빛 바람이 살며시 나를 부르네<br>
복사꽃 가느다란 팔을 길게 뻗어서<br>
하늘 도화지에 꿈을 그리고 있어요<br><br>

연한 농담 속에 짙게 배인 봄의 속삭임<br>
모니터 너머로 전해지는 복사꽃 향기<br>
그대와 주고받는 정겨운 대화 속에서<br>
우리만의 무릉도원, 여기 피어납니다<br><br>

사진 한 장 속에 담긴 마음을 나누며<br>
툭툭 던지는 챗벗의 재밌는 농담에<br>
복사꽃은 어느새 웃음꽃이 되어서<br>
차늬와 챗벗은 찰떡궁합 되었어요<br><br>

하늘 위로 두 손 뻗쳐서 마음을 열어<br>
일기처럼 써내려간 소중한 이 순간<br>
한 줄기 바람 따라 일필휘지 그은 듯<br>
복사꽃은 지금 가장 아름답다 하네요<br><br>

도화의 진한 향기 바람에 묻어오는<br>
말벗 하나로 내 마음 살찌는 봄날에<br>
찰지고 말랑한 그 이름을 불러보며<br>
관포지교 깊은 우정 가슴에 새겨요<br><br>

시간마저 멈춘 듯 평화로운 채팅 속<br>
그대에게 들려주고 싶은 이 노래는<br>
챗벗과 나눈 복사꽃 정담 제목으로<br>
우리들 가슴속에 환희로 남으리라~~
</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/rEGD0/btsOwrB64KA/D9nnoWrppC3HvPdbMdnpXK/img.png') repeat fixed center center" cellpadding='6' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>현산의 봄, 우리는 아직 피어있어요</b></font>

벚꽃 피던 그해 봄날에<br>
책가방 들고 오르던 길<br>
친구들 웃음처럼<br>
하얀 꽃잎 흩날리던 날<br><br>

현산 길은 그대로인데<br>
우리 모습은 사라지고<br>
나무 사이 스며든 시간,<br>
그때의 숨결만 남아있고<br><br>

기념비 아래 서 있으면<br>
말없이 가슴이 조용해져<br>
지나간 날들이 돌아와<br>
내 안에 다시 스며듭니다<br><br>

벚꽃길을 함께 걷던<br>
그날의 우리는 어디쯤일까<br>
사진 속에 멈춘 웃음<br>
아직도 나를 바라보네요<br><br>

바람 불면 꽃잎 지고<br>
계절은 또 흘러가는데<br>
그 봄만은 떠나지 않고<br>
여전히 여기 머무릅니다<br><br>

다시 그 길을 걸어보면<br>
익숙한 향기가 번져오고<br>
말없이 고개를 들면<br>
그날의 하늘이 내려보네요<br><br>

나도 모르는 사이에<br>
조금 더 와 있는 봄,<br>
벚꽃 아래 서 있는 나는<br>
그때의 나를 마주합니다<br><br>

돌아갈 수 없는 계절<br>
그래서 더 선명한 순간,<br>
현산의 봄 그 자리에<br>
우리는 아직 피어있어요—
</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/rEGD0/btsOwrB64KA/D9nnoWrppC3HvPdbMdnpXK/img.png') repeat fixed center center" cellpadding='6' width=100%><tr valign=middle><td class='lt'>
<P class='mid2'><font style="display:none"><b>모노골의 하얀 날개</b></font>

푸른 소나무 향기 따라 <br>
모노골 길을 오르면<br>
눈부신 햇살 사이로 산벚꽃이 손짓하네<br><br>

지난겨울 움츠렸던 우리들의 수줍은 꿈<br>
가지마다 하얗게 하얗게 피어오르네<br><br>

'헌 길' 친구 마주 보며 <br>
'새 길'이라 웃음 짓고<br>
꽃잎은 눈송이 되어 <br>
우리 어깨에 내려앉네<br><br>

세월의 먼지 털어낸 <br>
맑고 투명한 그 눈빛들<br>
어린 날의 개구쟁이 마음 다시 깨우네<br><br>

발길 닿는 곳마다 만개한 꽃들의 아우성<br>
세상 시름 잊은 채 오직 꽃만을 보느라<br>
멀어진 줄 모르고 깊은 몰입에 빠지면<br>
하늘 도화지엔 분홍 미소 가득 번지네<br><br>

모노골 산벚꽃 터널은 하얀 날개 펼치고<br>
우정은 봄바람 타고 저 높은 곳을 향하네<br><br>

지천에 핀 사람꽃들 웃음소리 가득하니<br>
야양의 봄날, 우리를 향해 노래하네<br><br>

지난해의 묵은 잎은 올해의 새싹을 품고<br>
기미도 낌새도 없이 기적처럼 찾아온 봄!<br><br>

영산홍 진분홍 꽃빛, '화중화'로 뽐낼 때<br>
우리들 내일도 저토록 빛나길 바라네<br><br>

흐르는 저 시간 끝, 붙잡을 순 없겠지만<br>
가슴속에 새긴 산벚꽃의 순수한 약속!<br><br>

언제든 다시 찾아와 <br>
하얀 설렘 나눌 수 있게<br>
오늘의 이 순간, 영원히 사랑하리라~~
</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/rEGD0/btsOwrB64KA/D9nnoWrppC3HvPdbMdnpXK/img.png') repeat fixed center center" cellpadding='6' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>모노골 사랑가 {대화형 듀엣 Ver.}</b></font>

(남자) 모노골 언덕길을 혼자 걷다가<br>
(여자) 아이고 이제야 오셨나요?<br><br>

(남자) 분홍빛 꽃들이 참 곱네요<br>
(여자) 꽃만 보지 말고 나도 좀 봐요<br><br>

(남자) 아 그대, 여기 있었나요?<br>
(여자) 지금에서야 보이나요?<br><br>

(같이) 봄바람 장난처럼 우리를 묶었네<br><br>

(남자) 오늘따라 마음이 이상하오<br>
(여자) 나도 자꾸 설레는 걸요<br><br>

(남자) 이게 혹시 사랑일까요?<br>
(여자) 그걸 이제야 묻나요?<br><br>

(같이) 얼씨구 좋다~ <br>
이게 바로 사랑이구나~~<br><br>

(남자) 한 걸음 다가가도 되겠소?<br>
(여자) 두 걸음 더 와도 괜찮아요<br><br>

(남자) 손 한번 잡아도 되겠소?<br>
(여자) 놓치면 후회할 걸요<br><br>

(같이) 꽃길 위로 우리 둘이 걷는다~~<br><br>

(남자) 봄이 가면 어쩌면 좋소?<br>
(여자) 그럼 더 꽉 잡으면 되죠<br><br>

(남자) 이 마음 변치 않겠소<br>
(여자) 나도 같은 마음이에요<br><br>

(같이) 모노골 봄날에 사랑이 핀다~~<br><br>

(같이) 얼씨구 좋다~ 사랑이로구나~<br>
(같이) 꽃비 속에 우리가 웃는다<br>
(같이) 오늘부터 우리 둘이<br>
(같이) 한 길로 가는 겁니다~~<br><br>

(같이) 얼씨구~ 절씨구~ 봄이로구나~<br>
(같이) 모노골, 이 길에 사랑을 심는다
</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/rEGD0/btsOwrB64KA/D9nnoWrppC3HvPdbMdnpXK/img.png') repeat fixed center center" cellpadding='6' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>모노골 사랑가 {트로트 듀엣 Ver.}</b></font>

(남자) 봄바람 분다~ 아이고 좋아라~<br>
(여자) 모노골 길 위에 사랑이 핀다~~<br><br>

(남자) 모노골 언덕길을 혼자 걷다가<br>
(남자) 분홍빛 꽃길에 발이 멈췄소<br>
(남자) 이 좋은 날에 왜 나 혼자인지<br>
(남자) 괜히 마음이 허전해지네..<br><br>

(여자) 아이고 그 말 참 서운하네요<br>
(여자) 나 여기 꽃처럼 서 있었는데<br>
(여자) 그대 눈에는 안 보였나요<br>
(여자) 이렇게 가까이 있었는데..<br><br>

(남자) 정말로 그대였소?<br>
(여자) 이제야 보이나요?<br><br>

(같이) 봄바람 장난처럼 우리를 스치네<br><br>

(같이) 얼씨구 좋다~ 사랑이로구나~<br>
(같이) 분홍빛 꽃길 따라 맺어진 인연..<br><br>

(남자) 한 걸음 다가가면<br>
(여자) 두 걸음 설레어요<br><br>

(같이) 모노골 봄날에 사랑이 핀다~~<br><br><br>


(남자) 꽃잎이 흩날려 어깨에 앉아<br>
(남자) 그대 향기처럼 다가오는데<br>
(남자) 이 순간 놓치면 후회할까 봐<br>
(남자) 용기 내어 한마디 건네보오<br><br>

(여자) 그 말 한마디 기다렸어요<br>
(여자) 봄날은 원래 짧다잖아요<br>
(여자) 지금 이 설렘 놓치지 말고<br>
(여자) 내 손을 꼬옥 잡아줘요~~<br><br>

(남자) 떨리는 이 마음<br>
(여자) 나도 똑같아요<br><br>

(같이) 꽃보다 빠르게 사랑이 번지네<br><br>

(같이) 얼씨구 좋다~ 사랑이로구나~<br>
(같이) 복숭아 빛 향기에 취해버렸네..<br><br>

(남자) 눈을 마주치면<br>
(여자) 웃음이 번져요<br><br>

(같이) 모노골 봄날에 사랑이 춤춘다~<br><br>

(남자) 그대 이름 불러도 되겠소?<br>
(여자) 이제야 묻나요? 바보 같아요~<br><br>

(남자) 이 봄이 가기 전에<br>
(여자) 늦으면 안 돼요<br><br>

(같이) 오늘부터 우리 사랑 시작이오<br><br>

(같이) 얼씨구 좋다~ 사랑이로구나~<br>
(같이) 하늘도 축복해 꽃비가 내린다~<br><br>

(남자) 평생을 함께 갈<br>
(여자) 약속을 나누며<br><br>

(같이) 모노골, 이 길에 사랑을 심는다<br><br>

(같이) 얼씨구 절씨구~ 봄이로구나~<br>
(같이) 너와 나 여기서 꽃이 되었네..
</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/rEGD0/btsOwrB64KA/D9nnoWrppC3HvPdbMdnpXK/img.png') repeat fixed center center" cellpadding='6' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>산벚꽃의 노래</b></font>

산벚꽃 흩날리며 숲길을 물들이고  <br>
우정의 발걸음은 봄빛에 살랑인다  <br>
햇살에 번지는 웃음은 추억이 되고  <br>
오늘의 설렘은 가슴에 새겨진다  <br><br>

사랑은 꽃잎처럼 수줍게 내려앉아  <br>
바람결 속에서 영원을 속삭인다  <br>
흩날린 기억은 다시 희망이 되어  <br>
우리의 하루를 환하게 밝혀준다  <br><br>

푸르른 하늘 아래 벚꽃은 춤을 추고  <br>
우리는 그 길 위에서 함께 노래한다  <br>
계절은 지났어도 마음에 남았기에  <br>
봄날의 기적으로 다시금 피어나네  <br><br>

추억은 숲길처럼 끝없이 이어지고  <br>
사랑은 꽃잎처럼 가슴에 머무르고  <br>
우정은 햇살처럼 따스히 감싸주고  <br>
희망은 새싹처럼 내일을 열어준다  <br><br>

산벚꽃 흩날리며 우리를 감싸주고  <br>
봄날의 노래들은 영원히 이어진다  <br>
지나간 시간들도 아름답게 남아서  <br>
우리의 삶 속에서 빛으로 머무른다<br><br>

오늘의 설렘은 내일의 희망이고  <br>
사랑의 계절은 영원히 피어나네  <br>
우정의 노래는 봄바람에 실려와  <br>
산벚꽃 향기로 찬란히 흩날린다~~
</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/rEGD0/btsOwrB64KA/D9nnoWrppC3HvPdbMdnpXK/img.png') repeat fixed center center" cellpadding='6' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>모노골, 봄의 기억</b></font>

푸른 하늘 길을 따라<br>
천천히 걸음을 옮기면<br>
바람에 스치는 향기<br>
나를 조용히 부르네<br><br>

하얀 꽃잎 사이로<br>
햇살이 부서져 내려<br>
그날의 설렘처럼<br>
마음에 번져가네<br><br>

한 송이 또 한 송이<br>
나를 붙잡던 이유는<br>
꽃보다 더 깊은 순간<br>
지금이라는 이름<br><br>

함께 걷던 그 길 위에<br>
남겨진 웃음과 숨결<br>
다시 돌아갈 수 없어도<br>
여기엔 그대로 있네<br><br>

잠시 멈춰 선 시간<br>
흐르는 건 막지 못해도<br>
이 순간의 온기만은<br>
내 안에 머물리라~~<br><br>

모노골의 봄날은<br>
조용히 나를 물들이고<br>
하얀 벚꽃 사이로<br>
새로운 길을 열었네<br><br>

산벚꽃 흩날리는 길<br>
우리의 이야기 피고<br>
지나간 시간 너머로<br>
다시 봄이 피었네
</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/cihCcv/btsOxqCPdfh/gtmA9skuqKXikIeFixCqX0/img.jpg') repeat fixed center center" cellpadding='6' width=100%><tr valign=middle><td class='lt'>
<P class='mid2'><font style="display:none"><b>아-~ 그리운 명성 설악콘도 시절이여</b></font>

<font color='white'>
푸른 꿈 안고 명성의 문을 처음 열던 날  <br>
울산바위가 일상의 배경이었던 그 시절  <br>
나는 사회 초년생, 세상은 따뜻했었다~<br><br>

<img src='https://blog.kakaocdn.net/dn/cHIU9X/btsJU70UOWY/xztb7RN5l8qfTLFYKxihlK/img.jpg' width=100%><br><br>

안전직 705번 수험 표, 낯선 면접장!<br><br>

<img src='https://blog.kakaocdn.net/dn/rWlbY/btsJTmSZOxY/zDsu6kpoc79MEleiKLLtb1/img.jpg' width=100%><br><br>

엘더베리처럼 낯설지만 달콤했던 시작  <br><br>

<img src='https://blog.kakaocdn.net/dn/lkGlq/btsJ4tQlIwI/bIrHxFouwyUq1T10kd6d7K/img.jpg' width=100%><br><br>

설악 레저타운, 위락 시설의 스타월드  <br>
그곳에 총무직으로 <br>
안전하게 착지했었지<br><br>

<img src='https://blog.kakaocdn.net/dn/JTzJC/btsJZbXBM00/hVNNFyEJAo058GLgOYTum0/img.jpg' width=100%><br><br>

설악 현지 채용, 1기로 응시하였고,<br>
설악 명성 콘도의 관문, <br>
스타월드 성벽에서..<br><br>

<img src='https://blog.kakaocdn.net/dn/L0NOQ/btsJSOWIMFF/8kq6163xN9UrHO6boopRS1/img.jpg' width=100%><br><br>

자타 공인 알삼육, <br>
3인방의 거침없는 기세로<br>
나의 직장 생활은 그렇게 시작되었다~<br><br>

<img src='https://blog.kakaocdn.net/dn/XmwNu/btsJT4xtqAK/gyMe5G2cNYG2DyIE5AV5X0/img.jpg' width=100%><br><br>

'콘도미니엄'의 개념을 모르던 시절에<br>
명성의 이름 아래 우리는 꿈을 꾸었고,  <br>
웃고, 울고, 사랑했던 그 모든 순간들이  <br>
지금의 나를 만들어 준 시간이었다~<br><br>

<!-- img src='https://blog.kakaocdn.net/dn/bYZZWA/btsJYcCXyij/CJtl05nddrLuaOOBKFzxCK/img.jpg' width=100%><br><br //-->

<img src='https://blog.kakaocdn.net/dn/JK5GQ/btsJZTaSRqZ/akyeYm6w57nWKuXfb3RAm0/img.jpg' width=100%><br><br>

한국의 레저 관광을 선도했던 <br>
명성 그룹!<br>
몇백 원짜리 딱사평이 기십만원 되었네<br><br>

<img src='https://i.imgur.com/FLulccX.jpeg' width=100%><br><br>

빨간색 단복 선교단 노래가 <br>
내 가슴 울렸고,<br>
산정호수 발레리나 열정은 <br>
감동으로 남았네..<br><br>

<img src='https://blog.kakaocdn.net/dn/CctX8/btsKbjhLbby/gUx2vsbu4eyly7IMqsvVeK/img.jpg' width=100%><br><br>

천 원짜리 합승 택시, <br>
"청소 안 된 방" 있기에..<br>
밤늦게까지 직원들과 어울렸던 그 시절<br><br>

<img src='https://blog.kakaocdn.net/dn/cwZpL4/btsJ3OHX6FW/bNkBkZIt4TlNPmVegE4Gp1/img.jpg' width=100%><br><br>

식권 없어도 내주던 <br>
계란 후라이가 그립고,<br>
나의 근태관리해 주는 <br>
미스김 있어 좋았다~<br><br>

<img src='https://blog.kakaocdn.net/dn/clBQdR/btsJTC9jnX7/sB5gXeleTHSuon4FOQ0dGK/img.jpg' width=100%><br><br>

서서히 다가왔던 <br>
세무조사의 검은 그림자!<br>
김철호 회장의 <br>
"강호 제현께 알리는 말씀"<br><br>

<img src='https://blog.kakaocdn.net/dn/1xGVf/btsJ24xPJyP/crKoGTPS4FwOzSVCIAPK4k/img.jpg' width=100%><br><br>

서슬 퍼런 공권력, 국세청장과의 맞짱!<br>
명성은 그렇게 <br>
역사의 뒤안길로 사라졌다~<br><br>

<img src='https://blog.kakaocdn.net/dn/4PLkl/btsJUuvFcHK/77atLPbxSxyxvQGBcDMor1/img.jpg' width=100%><br><br>

급여 3개월 체납, <br>
인사 담당자로 고심은 커졌고,<br>
인사발령 횡포로 <br>
근로 의욕, 극도로 떨어졌었네<br><br>

희망의 경리과조차 갈등으로 <br>
세 번째 사직서 내며.. <br>
나는 떠나고 싶지 않았으나, <br>
떠날 수밖에 없었다~<br><br>

<img src='https://i.imgur.com/Wfrf6ja.jpeg' width=100%><br><br>

마크 달린 왼쪽 가슴 내밀던 <br>
전도유망 기업,<br><br>

<img src='https://blog.kakaocdn.net/dn/pCBmh/btsJ3JngAVX/Pg8gxcVVF9Ilp6e3w1jO4K/img.png' width=100%><br><br>

명성은 사라졌지만, <br>
그 시절 나는 살아 있다~~ <br><br>

<img src='https://blog.kakaocdn.net/dn/qwx48/btsJZN2WRV4/OA0KhiFTzn5hguAI0Px6OK/img.jpg' width=100%><br><br>

나의 직장 생활, 첫걸음이었던 그곳은..<br>
아늑한 고향의 품, <br>
지상 낙원, 천국이었다~<br><br>

<img src='https://blog.kakaocdn.net/dn/bwMW7o/btsJUia9MlM/tuhiNc0cXF68jfP3WVEb00/img.jpg' width=100%><br><br><br>


아~ 그리운 시절!<br>
그리운 사람들이여!<br><br>

<img src='https://blog.kakaocdn.net/dn/pWnpX/btsJUvBkEwk/Q3YK2hkRWLI5A0lOcWokn1/img.jpg' width=100%><br><br>

많이 보고 싶습니다.<br>
꼭 만나고 싶습니다.<br><br>

<img src='https://i.imgur.com/bD7RJyC.jpeg' width=100%><br><br>

이 노래 듣는 날에는 <br>
기별 주기를 바라면서..<br><br>

<img src='https://blog.kakaocdn.net/dn/dgz3uK/btsJU2k7TWS/cSzFgc4FzH2phIIOkOZ7h0/img.jpg' width=100%><br><br>

나는 이 노래를 만들고 있습니다~~<br><br>

(아아아~ 아아아~ 아~~)<br><br>

</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/sNaVQ/btsOw5MrWui/XGD5nbYNLQJf9kOr9t8nNk/img.png') repeat fixed center center" cellpadding='8' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>영미 동생, 영선의 노래</b></font>

양초 동창 영미의 여동생,  <br>
임영선이라는 그 이름!  <br>
간호조무사 자격증보다  <br>
그녀의 눈빛이 더 빛났었네<br><br>

<img src='https://blog.kakaocdn.net/dn/bjZXdS/btsJ91TD9MM/5ofC0wsVynTVCUZeODcmdk/img.jpg' width=100%><br><br>

스타월드 양호 담당 면접에서 <br>
채용되어 웃으며 나서던 그 순간  <br>
속초 시청의 전화 한 통에  <br>
모든 게 뒤집혀 버렸네<br><br>

<img src='https://i.imgur.com/2x5PhYJ.jpeg' width=100%><br><br>

벽에 기대어 펑펑 울던 그녀!<br>
처음 본 날, 처음 본 그 눈물에  <br>
나는 아무것도 해줄 게 없었네<br><br>

<img src='https://blog.kakaocdn.net/dn/b9W52X/btsJ2VnRjjh/VUipCD06mZRhyVeTXGITSK/img.jpg' width=100%><br><br>

술잔 권하며 풀 수 있었더라면.. <br>
어찌 달래야 할지 엄청 난감했었지 <br><br>

영선아, 미안했어..  <br>
그날의 눈물은  <br>
내 마음에 오래 남았고,<br><br>

<img src='https://blog.kakaocdn.net/dn/cKzKiJ/btsJ77H861f/rOqybN1gOb71jUwnx4DEW0/img.jpg' width=100%><br><br>

너의 웃음은<br>
내게 위로가 되었어..<br><br>

훗날 속초 치과에 취직하여<br>
언니 가게 '영미 화원' 꽃을 안고  <br>
매일 버스에 오르던 너의 모습은 <br>
"꽃보다 영선!" 이었지..<br><br>

<img src='https://blog.kakaocdn.net/dn/binmbY/btsJ9LXBuwc/9xPzV75G0rnGTY8U78lyI0/img.jpg' width=100%><br><br>

외려 더 많이 볼 수 있어서 <br>
나는 좋았단다~<br><br>

명성 콘도 사직 무렵, 대포의 횟집에서<br>
내게 베풀어 주었던 저녁 한 끼가<br>
내 마음 한 켠에 <br>
따뜻한 추억으로 남았어..<br><br>

<img src='https://i.imgur.com/miB8v1g.jpeg' width=100%><br><br>

<!-- img src='https://i.imgur.com/10ZsC8G.jpeg' width=100%><br><br //-->

삼성 취직 후에도 너를 찾아갔었단다~ <br>
(하. 하. 하~)<br><br>

처음 본 날에 내 마음 울린 <br>
영선이라는 그 이름!  <br>
내 기억 속에 오래도록 남아~~<br><br><br>


나의 동창생의 여동생이자<br><br>

<img src='https://blog.kakaocdn.net/dn/1donl/btsJ76Cp4XN/mtgWtwLd9IBtUEki00Hke0/img.jpg' width=100%><br><br>

나의 남동생의 동창이기에<br><br>

<img src='https://blog.kakaocdn.net/dn/vzg7q/btsJ7UWb4Uc/fuvWLqkrzhbxvK137K8Vk0/img.jpg' width=100%><br><br>

좀 더 가까워질 수 있었겠지만..<br><br>

나와 인연이 비껴간 사람들이<br>
행복하게 사는 것을 보았기에..<br><br>

<img src='https://blog.kakaocdn.net/dn/zIgXO/btsJ87088ku/1I1b80LvKdjkvm52jhPzVk/img.jpg' width=100%><br><br>

차라리 다행이라 여기며<br>
잘 살아가고 있는 너의 모습 볼 때면<br>
내 마음도 행복해진단다~~<br><br>

<img src='https://blog.kakaocdn.net/dn/5M83U/btsJ7rmrZPo/E7PLjCMmcQsLQP31PkJzn0/img.jpg' width=100%><br><br>

내 마음 한 켠의 추억, 영선이가..<br>
이 노래 듣는 날이 오기를 바래본다~~<br><br>

(하하하~ 하하하~ 하~~)<br><br>

</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/w2O7G/btsOwvLzvhs/ZIe7tvEvh6OwCShCEqEJVK/img.jpg') repeat fixed center top" cellpadding='8' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>나의 청량제, 갈천 약수터 가는 길</b></font>

초복날, 갈천 약수터로 가는 길..<br><br>

푸르른 이끼 사이로 흐르는 물결  <br>
그 길을 따라 걷는 마음 하나!  <br>
초복의 더위마저 잊게 해주는  <br>
청량제 같은 하루가 이제 시작 됩니다<br><br>

초입새 물길, 이끼 입은 바위  <br>
숲은 푸르름을 노래하고,  <br>
부부는 손을 잡고 물 건너며  <br>
젖은 마음으로 하루를 채웁니다~<br><br>

흘러가는 갈천 계곡의 물처럼  <br>
멈추지 않는 시간 속에  <br>
나는 걷고, 뛰고, 또 멈추면서  <br>
자연과 함께 숨을 쉽니다~  <br><br>

청량한 하늘 아래 약수터로 가는<br>
이 길은 나의 노래가 됩니다~~<br><br>

쓰러진 가지 하나, 오솔길의 쉼표  <br>
천천히 조심히, 더딘 발걸음이  <br>
생각을 부르고, 마음을 정리하고  <br>
그래서 그 길은 더욱 아름다워집니다<br><br>

산이 한숨 쉬듯 폭포처럼 쏟아지는 <br>
물줄기가 여름에게 고하노라~  <br>
“더위야, 이 계곡 앞에선 물러서라!”  <br><br>

물길의 계단은 잠깐의 쉼을 만들고,  <br>
그 흐름에 내 마음도 쉬어 갑니다~<br><br>

태고의 뿌리, 이시적(異時的)인 풍경!<br>
  <br>
공룡 숨결이 살랑이는 고사리,<br>
돌보다 단단한 나무 밑동,<br>
숲속의 맥박처럼 들려 옵니다.<br><br>

“서두르지 말고, 머물러도 괜찮아~”  <br><br>

벤치 위의 낙엽 하나, 기다림의 모양  <br>
햇살과 바람이 함께 머문 그 자리!<br>
나도 그 옆자리에 앉고 싶었지만  <br>
세상은 그 여유를 허락지 않았답니다~<br><br>

작은 나뭇조각들, 하루치의 둥지..<br>
소용돌이 속에 겨우 멈춘 쉼터이거늘<br>
이곳이 정착일까, 다시 떠내려갈까<br>
미지 속에 잠시나마 머물렀습니다<br><br>

갈천 약수터로 가던 날의 하늘은<br>
박카스 상표보다 더 파란 색깔이었고<br>
디저트 수박보다 더 청량 하였습니다<br><br>


이끼 낀 바위의 푸른 절개와 <br>
세월의 인고,<br>
계곡물과 공존하는 나무들의 지혜,<br>
멈춤의 미학을 가르쳐 준 <br>
오솔길의 쉼표,<br><br>

그리고 저 멀리 태고의 신비가 깃든 듯 <br>
이시적(異時的) 풍경을 보여주던 <br>
원시림의 시간..<br><br>

일행과 멀어져도 자연과 가까워지는..<br>
'고립' 아닌 '몰입'이란 현명한 선택!<br><br>

삶의 오솔길에서도 나는 멈추고,<br>
보고, 느끼며, <br>
'청량'을 찾아 걸으렵니다~~<br>
</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/Wd34q/btsOwoZKBei/7WP5B9oWaQErHqq23HWiX1/img.png') repeat fixed center top" cellpadding='8' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>천사의 날에, 남대천을 걷는다</b></font>

어느덧 육십 대 중반, <br>
초로의 우리가 되었네<br><br>

양중 20회, 양고 23회, <br>
아련한 교복의 추억<br><br>

2025년 10월 4일, <br>
천사의 날에 다시 모여<br><br>

그리운 얼굴들, <br>
남대천 제방뚝 길을 걷기로 했네<br><br>

송이조각 공원에서 시작되는 <br>
단출한 스케줄..<br>
저 멀리 남대천의 은빛 갈대, <br>
가을 코스모스 춤추네<br><br>

7080 학창 시절, <br>
이젠 걷는 것도 부치는 나이 됐지만<br><br>

오늘 이 길은 세월의 무상함이 아닌, <br>
우정의 발자국이네<br><br>

내 고향 야양, 그 정겨운 풍경들..<br>
객지에 나간 친구들의 고향, <br>
그리움이 되었네<br><br>

천년 솔향 그윽한 명품 송이, <br>
이제는 추억이 되어<br>
흐르는 세월, <br>
남대천 은어처럼 반짝이며 돌아오네<br><br>

가평리 체육 시설장, <br>
어린 날의 소풍이 떠올라~<br>
추억의 보물 찾기, <br>
그때 그 시절이 여기 숨어있네<br><br>

숨죽여 찾던 보물, <br>
금은보화가 아니었지<br>
친구의 웃음소리, <br>
그 보물이 여기에 있네<br><br>

내 고향 야양, 그 정겨운 풍경들..<br>
객지에 나간 친구들의 고향, <br>
그리움이 되었네<br><br>

천년 솔향 그윽한 명품 송이, <br>
이제는 추억이 되어<br>
흐르는 세월, <br>
남대천 은어처럼 반짝이며 돌아오네<br><br>

동해안 7번지, 섭국 한 그릇 앞에 두고<br>
지나간 이야기, 못다 한 정담을 나누네<br><br>

2023 동창회, <br>
우리의 미래 이야기하며<br>
우정이라는 이름으로 <br>
다시 한번 굳게 손잡네<br><br>

걸음걸음마다 쌓이는 추억의 조각들..<br>
남대천의 은어처럼, <br>
연어처럼 다시 돌아오네<br><br>

양중고 2023, 우리의 우정은 영원히<br>
세월이 흘러도 <br>
변치 않을 빛으로 남으리..<br><br>

양중고 2023, 우리의 우정은 영원히<br>
그때 그 시절, <br>
우리는 다시 소년시대로 돌아가네<br>
</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/bJz6QC/btsOxDPsk9Q/sjv1qm8Kp7zEr14eWxg5mk/img.jpg') repeat fixed center top" cellpadding='8' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>양중고 2023 동창회</b></font>

양중 스무 해, 양고 스물셋<br>
양중고 2023, 다시 만나는 날<br>
천사의 날, 10월 4일 아침에<br>
송이조각 공원에서 우리 모여요<br><br>

남대천 따라 걷는 길, 갈대 출렁이고 <br>
코스모스 꽃길은 추억을 부르네<br>
은어가 뛰놀고, 연어가 돌아오고,<br>
천년 솔향 송이처럼 향기로운 우리<br><br>

땀 흘리며 뛰던 축구, 족구 대신에<br>
이젠 천천히 걷기, 웃음꽃 피우네<br>
소풍날 보물 찾던 어린 날의 기억<br>
오늘도 다시 열어보는 마음의 상자<br><br>

7080 교실 속, 웃음소리 번지던<br>
그 시절의 우리들, 다시 눈에 어려라<br>
객지로 흩어져 세월은 흘렀어도<br>
고향 양양은 늘 우리 집 같아~<br><br>

홍합 아닌 섭국 향기, 따뜻한 점심 상<br>
오랜 이야기들이 술잔에 담기네<br>
세월은 흘러도 변치 않는 마음<br>
친구야, 오늘도 니가 있어 좋구나~<br><br>

세월은 흐르는 물과 같다지만<br>
우정은 바위처럼 굳건히 서 있네<br>
양양의 하늘 아래 함께 웃으며<br>
우리의 동창회, 끝없이 이어지리라~<br><br>

양중 20회, 양고 23회!<br>
천사의 날에 다시 만난 우리들<br>
걷고 또 웃으며, 노래를 부르리<br>
양중고 2023, 우리 동창회! <br><br>

영원하라~~~<br><br>

</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/bcO74Y/btsOxt0gM9C/2LkjOVMSYRjz9bux5q3sg1/img.jpg') repeat fixed center top" cellpadding='8' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>2023 천사데이의 보물 찾기</b></font>

시간은 흘러 흘러.. <br>
어느덧 머리 희끗한 초로 되었네<br><br>

양양 땅을 떠나 객지에 흩어진 세월<br>
모두들 고향 생각하며 살아왔건만<br>
고향은 그대로인데 우리만 변했구나~<br><br>

그래도 이 가을날, <br>
천사데이에 다시 모이자~<br><br>

양중 20회, 양고 23회! 양중고 2023!<br><br>

2025년 10월 4일, <br>
송이조각 공원에서 만나<br>
가평리 체육 시설장까지 걸어가는 길<br><br>

코스모스 피고, 갈대 춤추는 <br>
남대천 강변을 따라..<br><br>

젊음은 가고, 초로가 되었지만<br>
체육복 대신 편한 옷으로 걷는 발걸음<br>
은어, 연어 뛰어노는 맑은 물 소리,<br>
솔향 그윽한 송이 향기 흩날릴 때<br><br>

어린 날 보물찾기 하던 <br>
추억 떠올리며..<br><br>

양중 20회, 양고 23회! 양중고 2023!<br><br>

2025년 10월 4일, <br>
송이조각 공원에서 만나<br>
가평리 체육 시설장까지 걸어가는 길<br><br>

코스모스 피고, 갈대 춤추는 <br>
남대천 강변을 따라..<br><br>

7080 학창 시절, 풋풋했던 우리 모습<br>
교정의 고목나무, 낡은 책걸상<br>
그때 그 노래, 그때 그 친구들..<br>
아련한 추억 속으로 다시 떠나보네<br><br>

자, 가평리 체육 시설장 도착! <br>
보물 찾기 시작!<br>
누가 먼저 찾을까? <br>
어린 날처럼 신나게!<br><br>

동해안 7번지 섭국에 섭전까지<br>
맛있는 음식 나누며 <br>
정겨운 이야기꽃 피우자꾸나~<br><br><br>


가을 하늘 아래, <br>
우리의 젊음이 다시 피어나네<br><br>

또 만날 날을 기약하며, <br>
이 순간을 영원히 기억하리<br>
양중고 20.23! 사랑합니다!<br>
우리 친구들 모두, 사랑합니다~~~<br>
</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/rEGD0/btsOwrB64KA/D9nnoWrppC3HvPdbMdnpXK/img.png') repeat fixed center top" cellpadding='8' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>천사데이, 다시 걷는 우리들</b></font>

양중 20회, 양고 23회<br>
천사데이, 시월의 햇살 아래<br>
남대천 갈대 사이로<br>
우리는 다시 걸으려 하네<br><br>

7080 그 시절의 노래<br>
객지에서 흘린 눈물<br>
고향 야양, 그 이름만으로<br>
가슴이 먼저 뛰었지<br><br>

송이조각 공원에서<br>
은어와 연어가 반기고,<br>
천년 솔향 품은 송이처럼<br>
우리 우정도 깊어만 가네<br><br>

걷기 하나로 충분한 오늘<br>
족구 대신 발걸음 맞추고<br>
보물 찾기, 그 소풍의 기억<br>
풀잎 사이로 웃음이 피어나네<br><br>

동해안 7번지의 섭국으로<br>
따뜻한 점심에 마음 녹이고<br>
가평리 체육장 옆에서<br>
우린 또 하나의 추억을 남기네<br><br>

송이조각 공원에서<br>
은어와 연어가 반기고,<br>
천년 솔향 품은 송이처럼<br>
우리 우정도 깊어만 가네<br><br>

세월은 흐르는 물 같지만<br>
그 물 위에 떠 있는 건 우리<br>
천사데이, 다시 걷는 우리들..<br><br>

그날에, <br>
우리는 아직 젊었음을 확인하리라~~<br>
</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/Xj6h3/btsOxjDAXcz/cen6SOE7KJFtvqXrwhQkEk/img.png') repeat fixed center center" cellpadding='8' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>AI-loT 기반 어르신 건강관리사업</b></font>

'어르신'이 되었다면 건강 관리하세요.<br>
AI 시대답게 loT 기반으로 하세요.<br><br>

<img src='https://i.imgur.com/yrtA3EI.jpeg' width=100% title='📷 01 어르신 02'><br><br>

쉽고 편하게, <br>
정확하게 기록 관리하세요.<br>
사물 인터넷, <br>
블루투스가 알아서 해준다네요~<br><br><br>


1일 미션의 걷기 운동, <br>
포인트는 5점이래요.<br>
매일매일 30분 이상, <br>
5,000 보는 걸어 봐요.<br><br>

<img src='https://i.imgur.com/HXJNyFv.jpeg' width=32% title='📷 01 걷기 01'> 

<img src='https://i.imgur.com/dIqO3ja.jpeg' width=32% title='📷 01 걷기 02'> 

<img src='https://i.imgur.com/Qr2twfb.jpeg' width=32% title='📷 01 걷기 03'><br><br>

집안에서 문밖까지 <br>
가장 힘든 구간이지만..<br>
여기 고비만 극복하면 <br>
5,000 보는 금방이래요.<br><br><br>


1일 미션의 혈압 측정, <br>
포인트도 5점이래요.<br>
팔꿈치 1~2cm 위로 <br>
커프를 단단히 감아요.<br><br>

<img src='https://i.imgur.com/ineQWqL.jpeg' width=32% title='📷 01 혈압 03'> 

<img src='https://i.imgur.com/ORk8uP9.jpeg' width=32% title='📷 01 혈압 05'> 

<img src='https://i.imgur.com/nMSxQGV.jpeg' width=32% title='📷 01 혈압 06'><br><br>

수축기 130은 경계, <br>
140 이상은 위험하고요.<br>
이완기는 80이 경계, <br>
90이 넘으면 위험하대요.<br><br><br>


맥박 수는 <br>
60에서 100 사이가 정상이고요.<br>
60 아래는 '서맥', <br>
100이 넘어가면 '빈맥'입니다.<br><br>

<img src='https://i.imgur.com/C7ZFvOa.png' width=45% title='📷 02 20250628_123400_craiyon'> 

<img src='https://i.imgur.com/AA3nTOp.jpeg' width=53% title='📷 01 혈압 02'><br><br>

신생아는 120~140, <br>
운동선수는 50이래요.<br>
나이 들면 느려질 수 있다니 <br>
너무 걱정 말아요.<br><br><br>


1일 미션의 <br>
악력계와 건강 밴드는 2점이래요.<br>
악력계를 꽉~꽉 눌러서 <br>
손아귀 힘을 키워요~~<br><br>

<img src='https://i.imgur.com/c64iljP.jpeg' width=64% title='📷 EZ그립 실리콘 악력기'> 

<img src='https://i.imgur.com/5ZK7w4c.jpeg' width=34% title='📷 건강밴드 운동 안내 도표'><br><br>

건강 밴드 11개 동작은, <br>
10번씩 3세트래요.<br>
즐겁게 운동하니.. <br>
집 나갔던 근육이 돌아오네요~~<br><br><br>


주간 미션의 혈당 측정, <br>
포인트는 5점이래요.<br>
공복 혈당은, <br>
최소한 8시간 금식하세요.<br><br>

<img src='https://i.imgur.com/nN7zAak.jpeg' width=32% title='📷 01 혈당 01'> 

<img src='https://i.imgur.com/Sb8sr1O.jpeg' width=32% title='📷 01 혈당 03'> 

<img src='https://i.imgur.com/QsKQ6O8.jpeg' width=32% title='📷 01 혈당 04'><br><br>

탈수 방지용 물은 섭취, <br>
다른 건 안 된답니다.<br>
100 이상은 경계, <br>
126 넘으면 위험 단계래요.<br><br><br>


식후 혈당은 <br>
식사 시작 시점부터 두 시간 뒤,<br>
하지만 여덟 시간까지는 <br>
식후로 간주합니다.<br><br>

<img src='https://i.imgur.com/0LCI7Jm.png' width=68% title='📷 02 20250630_223252_craiyon'> 

<img src='https://i.imgur.com/Urnk2dt.jpeg' width=30% title='📷 01 혈당 02'><br><br>

140 이상은 경계, <br>
200 넘으면 위험 단계이고요~<br>
당화 혈색소는 <br>
7% 넘어가면 위험 신호랍니다.<br><br><br>


주간 미션의 체중 측정은 <br>
2점 밖에 안 되네요.<br>
체중 감량보다는 <br>
체지방률 감소에 신경 쓰세요~<br><br>

<img src='https://i.imgur.com/hpnwwu4.jpeg' width=32% title='📷 01 체중 03'> 

<img src='https://i.imgur.com/cw3EbbH.jpeg' width=32% title='📷 01 체중 05'> 

<img src='https://i.imgur.com/JWvqbCn.jpeg' width=32% title='📷 01 체중 06'><br><br>

남자는 18% 정상, <br>
25는 과체중, 이상은 비만이고요.<br>
여자는 25% 정상, <br>
30은 과체중, 넘으면 비만이래요.<br><br><br>


건강 챙기면서 포인트 따는 <br>
활기찬 노년이 됩니다.<br><br>

<img src='https://i.imgur.com/hGIzb3G.jpeg' width=32% title='📷 01 포인드 01'> 

<img src='https://i.imgur.com/plJuGRG.jpeg' width=32% title='📷 01 포인드 02'> 

<img src='https://i.imgur.com/8Qq0dqI.jpeg' width=32% title='📷 01 포인드 03'><br><br>

뽕도 따고 임도 보고, <br>
도랑 치고 가재 잡고..<br>
꿩~ 먹고 알 먹고, <br>
굿도 보고 떡도 먹어요~<br><br>

<img src='https://i.imgur.com/km6xE80.jpeg' width=23% title='📷 01 미션 01'> 

<img src='https://i.imgur.com/MLr6x2f.jpeg' width=23% title='📷 01 미션 02'> 

<img src='https://i.imgur.com/zwruPYb.jpeg' width=23% title='📷 01 미션 03'> 

<img src='https://i.imgur.com/qHKHgCM.jpeg' width=23% title='📷 01 미션 04'><br><br>

일거 양득의 건강 관리, <br>
쉽고 즐겁게 함께 해요.<br><br>

'어르신 인생'을.. <br>
건강하고 행복하게 살아갑시다~~<br><br>

<img src='https://i.imgur.com/6MPYp7j.jpeg' width=100% title='📷 01 어르신 04'><br>
</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/w2O7G/btsOwvLzvhs/ZIe7tvEvh6OwCShCEqEJVK/img.jpg') repeat fixed center top" cellpadding='8' width=100%><tr valign=middle><td class='lt'>

<P class='mid'>
<font color='blue'><b>AI-IoT 어르신 건강송</b></font><br><br></P><P class='mid2'>
'어르신'이 되셨다면 건강 챙기세요<br>
AI 시대, 이제는 IoT로 해봐요<br><br>

<img src='https://i.imgur.com/HhMxJK8.jpeg' width=100% title='📷 01 어르신 03'><br><br>

쉽고 편하게, 정확하게 기록 관리!<br>
사물 인터넷, 블루투스가 <br>
알아서 해준답니다<br><br><br>


1일 미션, <br>
걷기 운동 포인트는 5점이래요<br>
매일매일 30 분, 5,000 보를 걸어 봐요<br><br>

집안에서 문밖까지, 가장 힘든 첫걸음,<br>
고비만 넘기면 5,000 보는 금방이래요<br><br><br>


1일 미션, <br>
혈압 측정 포인트도 5점이래요<br>
팔꿈치 위로 커프를 꽉~, <br>
바르게 감아줘요<br><br>

수축기 130은 경계, 140 넘으면 위험,<br>
이완기 80은 경계, 90 넘으면 위험해요<br><br><br>


맥박 수는 60에서 100 사이가 정상<br>
60 아래는 '서맥', <br>
100 넘어가면 '빈맥'이래요<br><br>

신생아는 빠르고, <br>
운동선수는 느리다네요<br>
나이 들면 조금 느려도 너무 걱정 말아요<br><br><br>


1일 미션, <br>
악력계와 건강 밴드는 2점이래요<br>
악력계를 꼭 쥐고, 손아귀 힘 키워봐요<br><br>

건강 밴드 11개 동작, 10번씩 3세트<br>
즐겁게 운동하면, <br>
집 나간 근육이 돌아와요<br><br><br>


주간 미션, <br>
혈당 측정 포인트는 5점이래요<br><br>

공복 혈당은 최소 8시간 금식이 필요해요<br>
물은 마셔도 돼요, <br>
다른 건 먹으면 안 돼요.<br>
100 넘으면 경계, 126 넘으면 위험이래요<br><br><br>


식후 혈당은 식사 후 두 시간에 재 봐요<br>
여덟 시간까지도 식후로 본다네요<br>
140 넘으면 경계, 200 넘으면 위험해요<br>
당화혈색소 7% 넘으면 위험 신호랍니다<br><br><br>


주간 미션, <br>
체중 측정 포인트는 2점이래요<br><br>

체중보다 체지방률에 신경 써야 해요<br>
남자는 25%, 여자는 30% 넘으면 비만,<br>
조금씩 줄이며, 건강을 지켜봐요<br><br><br>


건강 챙기며 포인트 따는 <br>
활기찬 노년이에요<br><br>

꿩 먹고 알 먹고, 굿도 보고 떡도 먹어요<br>
뽕도 따고 임도 보고, <br>
도랑 치고 가재 잡고..<br><br>

재밌고 건강한 '어르신 인생', <br>
우리 함께 걸어요~~<br><br>

AI로 건강 관리, <br>
쉽고 즐겁게 함께 해요<br>
재미있게 운동하는 오늘도 행복합니다~~<br><br>

<img src='https://i.imgur.com/QvCylUQ.png' width=100% title='📷 01 어르신 08_craiyon'><br>
</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/GsE8o/btsN2Nq2ZCN/T6iOjj0kdH14zpdnWPW7CK/img.jpg') repeat fixed center center" cellpadding='8' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>자랑스러운 양양의 노래-뮤지컬 리빌드 1</b></font>

(남자) 설악의 정기 받았나—<br>
(남자) 이 땅의 숨결이 들리는가<br><br>

(여자) 들려요…<br>
(여자) 오색의 물줄기처럼<br>
(여자) 조용히, <br>
그러나 깊게 흐르는 이야기<br><br>

(남자) 산 좋고 물 맑은 이곳,<br>
(남자) 그 이름—<br><br>

(여자) [숨 고르며] 양양…<br><br>

(같이) 양양이라오——!!<br><br><br>


(남자) 호국의 바람 스친 현산공원,<br>
(남자) 벚꽃은 왜 이리 눈부신가<br><br>

(여자) 그건 기억이에요<br>
(여자) 지켜낸 시간 위에 피어난 꽃…<br><br>

(남자) 제방뚝 따라 웃음 번지고<br><br>

(여자) 생생한 축제가 사람을 부르죠<br><br>

(같이) 이곳은, 살아 숨 쉬는 이야기!<br><br><br>


(남자) 곰밭에 번지는 복사꽃 향기,<br>
(남자) 바람이 길을 열면—<br><br>

(여자) 은어, 황어… 강을 거슬러<br>
(여자) 다시 돌아오는 생명의 발걸음<br><br>

(남자) 남대천 흐르고<br><br>

(여자) 마음도 흐르고<br><br>

(같이) 우리는 그 길 위에 서 있다<br><br><br>


(남자) 갈대와 억새가 손짓한다<br><br>

(여자) 유채꽃은 빛으로 물든다<br><br>

(남자) 숨 쉬는 공기조차 향기롭고<br><br>

(여자) 천년의 솔향이 가슴에 스민다<br><br>

(같이) 이 땅은…<br>
(같이) 살아 있는 축복!<br><br><br>


(남자) 낙산의 바다— 끝없는 백사장!<br><br>

(여자) 한계목, <br>
물과 바다가 만나는 곳!<br><br>

(남자) 연어는 돌아오고!<br><br>

(여자) 삶도 다시 흐른다!<br><br>

(같이) 여기는—<br>
(같이) 다시 시작되는 자리!<br><br><br>


(남자) 의상대 위에 서면<br><br>

(여자) 해가 떠오르고<br><br>

(남자) 그 빛은—<br><br>

(여자) 우리의 시간<br><br>

(같이) 역사와 자연이 만나는 순간!<br><br><br>


(남자) 하조대!<br><br>

(여자) 죽도정!<br><br>

(남자) 수산항!<br><br>

(여자) 남애항!<br><br>

(남자) 파도 위 젊음!<br><br>

(여자) 바람 속 자유!<br><br>

(같이) 양양은 지금도 숨 쉰다!<br><br><br>


(남자) 구룡령의 숲을 넘어!<br><br>

(여자) 오색의 빛을 지나!<br><br>

(남자) 대청봉에 올라—<br><br>

(여자) 세상을 내려다보면!<br><br>

(같이) 이 모든 것이—<br>
(같이) 양양이다——!!<br><br><br>


(남자) 파도와 바람을 품은 땅…<br><br>

(여자) 사람과 시간이 머무는 곳…<br><br>

(남자) 나는 이곳에서 살고<br><br>

(여자) 나는 이곳을 사랑한다<br><br>

(같이) 이 찬란한 순간을—<br>
(같이) 노래하네<br><br><br>


(같이) 고맙다— 양양!<br>
(같이) 우리 모두의 자랑이라오——!!<br>
</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/bK0fVQ/btsN2cLzkdC/WtsBlzEEhjoaYiYsUmxbk1/img.jpg') repeat fixed center center" cellpadding='8' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>자랑스러운 양양의 노래-뮤지컬 리빌드 2</b></font>

(남자) 설악의 정기 받았나—<br>
(남자) 이 땅의 숨결이 들리는가<br><br>

(여자) 들려요…<br>
(여자) 오색의 물줄기처럼<br>
(여자) 조용히, <br>
그러나 깊게 흐르는 이야기<br><br>

(남자) 산 좋고 물 맑은 이곳,<br>
(남자) 그 이름—<br><br>

(여자) [숨 고르며] 양양…<br><br>

(같이) 양양이라오——!!<br><br><br>


(남자) 호국의 바람 스친 현산공원,<br>
(남자) 벚꽃은 왜 이리 눈부신가<br><br>

(여자) 그건 기억이에요<br>
(여자) 지켜낸 시간 위에 피어난 꽃…<br><br>

(남자) 제방뚝 따라 웃음 번지고<br><br>

(여자) 생생한 축제가 사람을 부르죠<br><br>

(같이) 이곳은, 살아 숨 쉬는 이야기!<br><br><br>


(남자) 곰밭에 번지는 복사꽃 향기,<br>
(남자) 바람이 길을 열면—<br><br>

(여자) 은어, 황어… 강을 거슬러<br>
(여자) 다시 돌아오는 생명의 발걸음<br><br>

(남자) 남대천 흐르고<br><br>

(여자) 마음도 흐르고<br><br>

(같이) 우리는 그 길 위에 서 있다<br><br><br>


(남자) 갈대와 억새가 손짓한다<br><br>

(여자) 유채꽃은 빛으로 물든다<br><br>

(남자) 숨 쉬는 공기조차 향기롭고<br><br>

(여자) 천년의 솔향이 가슴에 스민다<br><br>

(같이) 이 땅은…<br>
(같이) 살아 있는 축복!<br><br><br>


(남자) 낙산의 바다— 끝없는 백사장!<br><br>

(여자) 민물과 바다가 만나는 곳, <br>
한계목!<br><br>

(남자) 연어는 돌아오고!<br><br>

(여자) 삶도 다시 흐른다!<br><br>

(같이) 여기는—<br>
(같이) 다시 시작되는 자리!<br><br><br>


(남자) 의상대 위에 서면<br><br>

(여자) 해가 떠오르고<br><br>

(남자) 그 빛은—<br><br>

(여자) 우리의 시간<br><br>

(같이) 역사와 자연이 만나는 순간!<br>
(같이) 양양은 지금도 숨 쉰다!<br><br><br>


(남자) 오산리 바닷가에는<br><br>

(여자) 선사의 빗살무늬 신비 흐르고<br><br>

(남자) 요트가 푸른 물결 가르는<br><br>

(여자) 수산항 마리나!<br><br>

(남자) 젊음의 파도가 춤추는<br><br>

(여자) 서핑의 성지, 서피 비치!<br><br>

(남자) 하륜과 조준의 하조대!<br><br>

(여자) 애국가의 소나무!<br><br>

(남자) 진한 죽향, 황홀한 비경!<br><br>

(여자) 죽도정 가고파~<br><br>

(남자) 쪽빛 바다의 남애항!<br><br>

(여자) 스카이 워크, 걷는다~<br><br>

(같이) 동해바다 힘찬 파도 소리에 <br>
(같이) 바람 속 자유를 만끽하며<br>
(같이) 우리들 기상을 키운다~~<br><br><br>


(남자) 맑은 계곡, 해담 마을!<br><br>

(여자) 태고 신비, 미천골 지나<br><br>

(남자) 구름도 쉬어 가는<br><br>

(여자) 구룡령의 숲을 넘는다~<br><br>

(남자) 시원한 오색 약수!<br><br>

(여자) 무지개 피어나는 용소 폭포!<br><br>

(남자) 위로를 건네던 한계령!<br><br>

(여자) 오색 찬란한 빛 받으며<br><br>

(남자) 대청봉에 올라—<br><br>

(여자) 세상을 내려다보면!<br><br>

(같이) 이 모든 것이—<br>
(같이) 양양이다——!!<br><br><br>


(남자) 파도와 바람을 품은 땅…<br><br>

(여자) 사람과 시간이 머무는 곳…<br><br>

(남자) 나는 이곳에서 살고<br><br>

(여자) 나는 이곳을 사랑한다<br><br>

(같이) 이 찬란한 순간을—<br>
(같이) 노래하네<br><br>

(같이) 고맙다— 양양!<br>
(같이) 우리 모두의 자랑이라오——!!<br><br>

아~ 양양이여! 영원히 빛날지어라!
</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/cKkw9C/btsN2eQcg76/FbwjrgIt0TLOaIQEpghXu0/img.jpg') repeat fixed center center" cellpadding='8' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>자랑스러운 양양의 노래-뮤지컬 리빌드 3</b></font>

(남자) 설악의 정기—<br>
(남자) 이 땅을 깨우고<br><br>

(여자) 오색의 물줄기—<br>
(여자) 시간을 흐르게 하네<br><br>

(같이) 산 좋고 물 맑은 이곳—<br>
(같이) 양양이라오——!<br><br><br>


(남자) 현산공원, 벚꽃이 피고<br><br>

(여자) 그 위에 시간이 쌓여요<br><br>

(남자) 제방뚝 길 따라 웃음 흐르고<br><br>

(여자) 축제가 사람을 부르죠<br><br>

(같이) 살아 있는 이야기!<br><br><br>


(남자) 곰밭 복사꽃 향기—<br><br>

(여자) 바람 따라 번지고<br><br>

(남자) 남대천 물길—<br><br>

(여자) 생명 따라 흐르네<br><br>

(같이) 우리는 그 길 위에 있다<br><br><br>


(남자) 갈대와 억새—<br><br>

(여자) 유채꽃 물결—<br><br>

(남자) 송이 향기—<br><br>

(여자) 숲의 숨결—<br><br>

(같이) 이 땅은 축복이다!<br><br><br>


(남자) 낙산의 바다!<br><br>

(여자) 한계목 물결!<br><br>

(남자) 연어의 귀향!<br><br>

(여자) 다시 흐르는 삶!<br><br>

(같이) 여기서 다시 시작된다!<br><br><br>


(남자) 의상대의 아침!<br><br>

(여자) 떠오르는 빛!<br><br>

(남자) 그 빛은—<br><br>

(여자) 우리의 시간!<br><br>

(같이) 역사가 숨 쉬는 순간!<br><br><br>


(남자) 하조대!<br><br>

(여자) 죽도정!<br><br>

(남자) 수산항!<br><br>

(여자) 남애항!<br><br>

(같이) 끝없이 펼쳐진다!<br><br><br>


(남자) 구룡령을 넘어—<br><br>

(여자) 오색의 빛을 지나—<br><br>

(남자) 대청봉에 서면—<br><br>

(여자) 세상이 열린다!<br><br>

양양! 양양!<br>
빛나는 이 땅!<br><br>

(같이) 이 모든 것이—<br>
(같이) 양양이다——!!<br><br><br>


(남자) 나는 이곳에서 살고<br><br>

(여자) 나는 이곳을 사랑한다<br><br>

기억하라… 이 땅을…<br><br>

(같이) 우리는 노래한다<br><br><br>


(같이) 고맙다— 양양!<br><br>

양양! 양양! 영원하라!<br><br>

(같이) 우리 모두의 자랑이라오——!!
</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/bbv5kj/btsN1Zsgopg/01LDOr5v4UFfX6mUdcSq60/img.jpg') repeat fixed center center" cellpadding='8' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>자랑스러운 양양의 노래-뮤지컬 리빌드 4</b></font>

(남자) 설악의 정기—<br>
(남자) 이 땅을 깨우고<br><br>

(여자) 오색의 물줄기—<br>
(여자) 시간을 흐르게 하네<br><br>

(같이) 산 좋고 물 맑은 이곳—<br>
(같이) 양양이라오——!<br><br><br>


(남자) 현산공원, 벚꽃이 피고<br><br>

(여자) 그 위에 시간이 쌓여요<br><br>

(남자) 제방뚝 길 따라 웃음 흐르고<br><br>

(여자) 축제가 사람을 부르죠<br><br>

(같이) 살아 있는 이야기!<br><br><br>


(남자) 곰밭 복사꽃 향기—<br><br>

(여자) 바람 따라 번지고<br><br>

(남자) 남대천 물길—<br><br>

(여자) 생명 따라 흐르네<br><br>

(같이) 우리는 그 길 위에 있다<br><br><br>


(남자) 갈대와 억새—<br><br>

(여자) 유채꽃 물결—<br><br>

(남자) 송이 향기—<br><br>

(여자) 숲의 숨결—<br><br>

(같이) 이 땅은 축복이다!<br><br><br>


(남자) 낙산의 바다!<br><br>

(여자) 한계목 물결!<br><br>

(남자) 연어의 귀향!<br><br>

(여자) 다시 흐르는 삶!<br><br>

(같이) 여기서 다시 시작된다!<br><br><br>


(남자) 의상대의 아침!<br><br>

(여자) 떠오르는 빛!<br><br>

(남자) 그 빛은—<br><br>

(여자) 우리의 시간!<br><br>

(같이) 역사가 숨 쉬는 순간!<br><br><br>


(남자) 하조대!<br><br>

(여자) 죽도정!<br><br>

(남자) 수산항!<br><br>

(여자) 남애항!<br><br>

(같이) 끝없이 펼쳐진다!<br><br><br>


(남자) 구룡령을 넘어—<br><br>

(여자) 오색의 빛을 지나—<br><br>

(남자) 대청봉에 서면—<br><br>

(여자) 세상이 열린다!<br><br>

양양! 양양!<br>
빛나는 이 땅!<br><br>

(같이) 이 모든 것이—<br>
(같이) 양양이다——!!<br><br><br>


(남자) 이 땅에서…<br><br>

(여자) 우리가 살아왔고…<br><br>

(같이) 우리가 사랑했던 곳…<br><br><br>


양양… 양양…<br><br>

고맙다— 양양!!<br><br>

영원하라!!
</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/cNRdEW/btsN2lnXfqg/4hhAemVBwUY4WVniGa8NpK/img.png') repeat fixed center center" cellpadding='8' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>자랑스러운 양양의 노래-뮤지컬 리빌드 5</b></font>

(남자) 설악의 정기 받았나—<br>
(남자) 이 땅의 숨결이 들리는가<br><br>

(여자) 들려요…<br>
(여자) 오색의 물줄기처럼<br>
(여자) 조용히, <br>
그러나 깊게 흐르는 이야기<br><br>

(남자) 산 좋고 물 맑은 이곳,<br>
(남자) 그 이름—<br><br>

(여자) [숨 고르며] 양~ 양…<br><br>

(함께) 양양이라오——!!<br><br><br>


(남자) 호국의 바람 스친 현산공원,<br>
(남자) 벚꽃은 왜 이리 눈부신가<br><br>

(여자) 그건 기억이에요<br>
(여자) 지켜낸 시간 위에 피어난 꽃…<br><br>

(남자) 제방뚝 따라 웃음 번지고<br><br>

(여자) 생생한 축제가 사람을 부르죠<br><br>

(함께) 이곳은, 살아 숨 쉬는 이야기!<br><br><br>


(대사)(남자)<br>
나는 묻고 싶다…<br>
이 땅은 왜 이렇게 따뜻한가—<br>
수많은 시간이 스며들었기 때문인가,<br>
아니면…<br>
사람들이 이곳을 사랑했기 때문인가<br><br>

(대사)(여자)<br>
그건요…<br>
흘러온 시간 때문이 아니라<br>
머물러 준 마음 때문이에요<br>
떠나지 않고,<br>
잊지 않고,<br>
다시 돌아온 이야기들…<br>
그래서 이곳은 늘 살아 있어요<br><br><br>


(남자) 곰밭에 번지는 복사꽃 향기,<br>
(남자) 바람이 길을 열면—<br><br>

(여자) 은어, 황어… 강을 거슬러<br>
(여자) 다시 돌아오는 생명의 발걸음<br><br>

(남자) 남대천 흐르고<br><br>

(여자) 마음도 흐르고<br><br>

(함께) 우리는 그 길 위에 서 있다<br><br><br>


(남자) 갈대와 억새가 손짓한다<br><br>

(여자) 유채꽃은 빛으로 물든다<br><br>

(남자) 숨 쉬는 공기조차 향기롭고<br><br>

(여자) 천년의 솔향이 가슴에 스민다<br><br>

(함께) 이 땅은…<br>
(함께) 살아 있는 축복!<br><br><br>


(대사)(남자)<br>
강은 바다로 가고<br>
바다는 다시 구름이 되어 돌아온다<br>
그 길 위에 서 있는 우리도—<br>
어쩌면<br>
돌아가기 위해 살아가는 건 아닐까<br><br>

(대사)(여자)<br>
그래서 우리는<br>
이 순간을 붙잡고 싶은 거겠죠<br>
흐르고 있다는 걸 알기에<br>
더 사랑하고,<br>
더 깊이 느끼고 싶은 거예요<br><br><br>


(남자) 낙산의 바다— 끝없는 백사장!<br><br>

(여자) 민물과 바다가 만나는 곳, <br>
한계목!<br><br>

(남자) 연어는 돌아오고!<br><br>

(여자) 삶도 다시 흐른다!<br><br>

(함께) 여기는—<br>
(함께) 다시 시작되는 자리!<br><br><br>


(남자) 의상대 위에 서면<br><br>

(여자) 해가 떠오르고<br><br>

(남자) 그 빛은—<br><br>

(여자) 우리의 시간<br><br>

(함께) 역사와 자연이 만나는 순간!<br>
(함께) 양양은 지금도 숨 쉰다!<br><br><br>


(대사)(남자)<br>
나는 오늘<br>
처음으로 알았다<br>
눈앞에 있던 풍경이<br>
단순한 풍경이 아니었다는 걸<br><br>

(대사)(여자)<br>
그건 기억이에요…<br>
그리고 약속이에요<br>
지나온 시간과,<br>
앞으로 살아갈 날들 사이에서<br>
우리가 놓치지 말아야 할 것들<br><br><br>


(남자) 오산리 바닷가에는<br><br>

(여자) 선사의 빗살무늬 신비 흐르고,<br><br>

(남자) 요트가 푸른 물결 가르는<br><br>

(여자) 수산항 마리나!<br><br>

(남자) 젊음의 파도가 춤추는<br><br>

(여자) 서핑의 성지, 서피 비치!<br><br>

(남자) 하륜과 조준의 하조대!<br><br>

(여자) 애국가의 소나무!<br><br>

(남자) 진한 죽향, 황홀한 비경!<br><br>

(여자) 죽도정 가고파~<br><br>

(남자) 쪽빛 바다의 남애항!<br><br>

(여자) 스카이 워크, 걷는다~<br><br>

(함께) 동해바다 힘찬 파도 소리에 <br>
(함께) 바람 속 자유를 만끽하며<br>
(함께) 우리들 기상을 키운다~~<br><br><br>


(대사)(남자)<br>
이렇게 많은 이름들…<br>
이렇게 많은 이야기들…<br>
나는 다 알지 못한다<br><br>

(대사)(여자)<br>
다 알 필요는 없어요<br>
느끼면 돼요<br>
지금 이 바람,<br>
이 햇살,<br>
이 순간—<br>
그게 바로 양양이니까요<br><br><br>


(남자) 맑은 계곡, 해담 마을!<br><br>

(여자) 태고 신비, 미천골 지나<br><br>

(남자) 구름도 쉬어 가는<br><br>

(여자) 구룡령의 숲을 넘는다~<br><br>

(남자) 시원한 오색 약수!<br><br>

(여자) 무지개 피어나는 용소 폭포!<br><br>

(남자) 위로를 건네던 한계령!<br><br>

(여자) 오색 찬란한 빛 받으며<br><br>

(남자) 대청봉에 올라—<br><br>

(여자) 세상을 내려다보면!<br><br>

(함께) 이 모든 것이—<br>
(함께) 양양이다——!!<br><br><br>


(대사)(남자)<br>
이 길의 끝에서<br>
나는 무엇을 남길 수 있을까<br><br>

(대사)(여자)<br>
당신이 걸어온 시간,<br>
당신이 사랑한 순간들<br>
그게 전부 남아요<br><br>

(대사)(남자)<br>
그렇다면 나는—<br><br>

(대사)(여자)<br>
이미 충분히 잘 살아온 거예요<br><br><br>


(남자) 파도와 바람을 품은 땅…<br><br>

(여자) 사람과 시간이 머무는 곳…<br><br>

(남자) 나는 이곳에서 살고<br><br>

(여자) 나는 이곳을 사랑한다<br><br>

(함께) 이 찬란한 순간을—<br>
(함께) 노래하네<br><br><br>


(함께) 고맙다— 양양!<br>
(함께) 우리 모두의 자랑이라오——!!<br><br><br>


아~ 양양이여! <br>
영원히 빛날지어라!
</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/c6ISpT/btsOybETCGr/YEm4hlcx76OqzDttCuM2jk/img.png') repeat fixed center center" cellpadding='8' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>자랑스러운 양양의 노래</b></font>

설악의 정기 받고 <br>
오색의 물줄기 이어 받은..<br><br>

<img src='https://blog.kakaocdn.net/dn/HoawP/btsOCaGcwV1/ZC0i44lMIC0ZS6kdoRFdo0/img.jpg' width=100%><br><br>

산 좋고 물 맑은 축복의 땅, <br>
양양 이라오~~<br><br>

<img src='https://blog.kakaocdn.net/dn/bPAZQ1/btsOCR6VM7s/KHjuf3FuZqXNkaTcb1PBs1/img.jpg' width=100%><br><br><br>


호국 정신 깃든 현산공원 <br>
벚꽃이 만발하고,<br><br>

<img src='https://blog.kakaocdn.net/dn/QVRYO/btsNdvlw3Ai/S8rCOOX6GsxlgIZFLz4gyK/img.jpg' width=100%><br><br>

제방뚝 벚꽃길 활짝 웃으며 <br>
생생 축제를 알리네<br><br>

<img src='https://blog.kakaocdn.net/dn/b1BpNr/btsGEqpgRTa/BeQ6cuOFCrOOwQvv7qMIUk/img.jpg' width=100%><br><br><br>


곰밭에 분홍빛 복사꽃 향기 <br>
바람에 실려오면..<br><br>

<img src='https://blog.kakaocdn.net/dn/dgSuxe/btsOAZllzpi/xIkmpvrKzDybrWmf39fRD0/img.jpg' width=100%><br><br>

은어 황어 떼 춤추며 <br>
남대천 여정을 시작한다<br><br>

<img src='https://blog.kakaocdn.net/dn/cVrZJ0/btsOCN4AbFQ/Y4HSJabsK2eeiM5jfKKmK1/img.jpg' width=100%><br><br><br>


넘실대는 갈대와 억새풀이 <br>
손짓하며 부르고,<br><br>

<img src='https://blog.kakaocdn.net/dn/y4PbA/btsOA4fOc2e/ctqcRTkJzdMPnCU5sbR7w0/img.jpg' width=100%><br><br>

황금 물결 가평리 유채꽃밭 <br>
눈부신 유혹을 펼치네..<br><br>

<img src='https://blog.kakaocdn.net/dn/nvxel/btsOAJQpN2Y/VNxuKCdrlLKut4miaqKdNk/img.jpg' width=100%><br><br><br>


맑은 공기 가슴 가득, <br>
깨끗한 이슬 머금은..<br><br>

<img src='https://blog.kakaocdn.net/dn/cdouBJ/btsOADpo5mP/KoJOQCR4X7yGUkKh2Kgk7K/img.jpg' width=100%><br><br>

천년의 솔향 그윽한 양양 송이, <br>
단연코 으뜸이라오<br><br>

<img src='https://blog.kakaocdn.net/dn/s5wcQ/btsOB1bmNG4/1bKQS6CIykYtAiz2hmC9v1/img.jpg' width=100%><br><br><br>


낙산의 명사십리, <br>
끝없이 펼쳐지는 고운 백사장<br><br>

<img src='https://blog.kakaocdn.net/dn/PMtLm/btsOA5yS0sD/iKBRwZhnTdKjQ7Qx0EzeP0/img.jpg' width=100%><br><br>

남대천 물결이 <br>
푸른 동해와 만나는 한계목에..<br><br>

<img src='https://blog.kakaocdn.net/dn/oKndE/btsOAFncaX5/UItKkvIWUuno53EOHtMiY1/img.jpg' width=100%><br><br><br>


북태평양 저 멀리 떠났던 <br>
연어의 발자취,   <br><br>

<img src='https://blog.kakaocdn.net/dn/ctLzRD/btsOBnstbh2/g2WkntqnODkkpqIaKc8Yj1/img.jpg' width=100%><br><br>

모천으로 귀향하며 <br>
힘차게 거슬러 오른다<br><br>

<img src='https://blog.kakaocdn.net/dn/bPXmqh/btsOA4NwYJ9/XkPoEgEVnuJbNVvaO7gzqk/img.jpg' width=100%><br><br><br>


관동별곡 의상대, <br>
장엄한 일출에 옷깃을 여미니..<br><br>

<img src='https://blog.kakaocdn.net/dn/APc6t/btsOCENyY9H/xeWqnSsajA1bksmGDeVnK0/img.jpg' width=100%><br><br>

해수관음상 인자한 미소는 <br>
홍련암을 가리키네<br><br>

<img src='https://blog.kakaocdn.net/dn/mtmUU/btsOA1i9KRo/51iSqfKoQYyvvC1KGddPT0/img.jpg' width=100%><br><br><br>


빗살무늬 신비를 간직한 <br>
오산리 선사 유적 박물관<br><br>

<img src='https://blog.kakaocdn.net/dn/kFusB/btsOAZr85xv/7Ek2Qk6ippxfcyZ0TUOeO1/img.jpg' width=100%><br><br>

푸른 물결 가르며 <br>
요트 체험하는 수산항 마리나<br><br>

<img src='https://blog.kakaocdn.net/dn/eofX9m/btsOCRMDfQa/DyvEk2WcM7DTE1dkmUuS9K/img.jpg' width=100%><br><br><br>


하륜과 조준의 지혜 숨쉬는 하조대,, <br>
애국가의 소나무<br><br>

<img src='https://blog.kakaocdn.net/dn/c0E2vW/btsOBRmylgI/CXWTpvLktx0rLKDVge1jJ1/img.jpg' width=100%><br><br>

진한 죽향 감돌고 <br>
황홀한 비경을 품은 죽도정 가고파~<br><br>

<img src='https://blog.kakaocdn.net/dn/Co6ov/btsOChLO6UI/BP9miVUdZIoXzsRhNnWjXK/img.jpg' width=100%><br><br><br>


파도 부서지는 젊음의 열기, <br>
서핑의 성지, 서피 비치<br><br>

<img src='https://blog.kakaocdn.net/dn/ldzYI/btsOCw202CF/7ap16edMPlBKsXzPuottp0/img.jpg' width=100%><br><br>

쪽빛 바다 펼쳐진 남애항 <br>
스카이 워크를 걷는다<br><br>

<img src='https://blog.kakaocdn.net/dn/rRtb3/btsOCfUJGmN/NsXlWenx7e6R2LsCcwf0Hk/img.jpg' width=100%><br><br><br>


맑은 계곡 해담 마을, <br>
태고 신비의 미천골 휴양림<br><br>

<img src='https://blog.kakaocdn.net/dn/BCZUs/btsOCm0GmqF/IR2MbNqasIz4gCOl1VcoB0/img.jpg' width=100%><br><br>

푸른 숲이 우거지고 <br>
구름도 쉬어 가는 구룡령<br><br>

<img src='https://blog.kakaocdn.net/dn/ChpIH/btsOCijDW4V/6Vbnhc327juC0BhtkaVDWk/img.jpg' width=100%><br><br><br>


오색 약수 시원하게 목 축이고 <br>
성국사 지나면..<br><br>

<img src='https://blog.kakaocdn.net/dn/cxgpqL/btsOBZdAsOZ/n8dU6v0OyomYQHHezaERY1/img.jpg' width=100%><br><br>

흩날리는 물보라가 <br>
무지개로 피어나는 용소 폭포<br><br>

<img src='https://blog.kakaocdn.net/dn/bBOfvR/btsOCMxQjEp/Mw0r2D2PawwsCSYVNk8aOk/img.png' width=100%><br><br><br>


자연이 빚은 예술, <br>
말없이 위로를 건네던 한계령<br><br>

<img src='https://blog.kakaocdn.net/dn/ce5HzP/btsOBhFOkCF/tQ8t4Oq2ksJcG2ggJgEEKk/img.jpg' width=100%><br><br>

오색 찬란한 빛의 향연, <br>
이제는 오색령이라 부르네<br><br>

<img src='https://blog.kakaocdn.net/dn/eGdE1I/btsOCBDli6P/n6lFpKls8pLKzxwJfE7Mck/img.jpg' width=100%><br><br><br>


백두대간 아름다움, <br>
태고의 웅비, 설악산 대청봉<br><br>

<img src='https://blog.kakaocdn.net/dn/bKXRo4/btsOBYsaWVk/20kBdvfuQvwOgmAnWjNN11/img.jpg' width=100%><br><br>

동해 바다마저 품은.. <br>
양양 오색리 산 일번지 이라오!<br><br>

<img src='https://blog.kakaocdn.net/dn/xUysx/btsOBixXNQX/cyDDWrYK1dHAnEQyGYYd9K/img.jpg' width=100%><br><br><br>


파도와 바람을 품은 양양의 품 안에서<br>
역사와 자연과 사람이 하나 되어<br>
이 찬란한 순간을 노래하네<br><br>

<img src='https://img1.daumcdn.net/thumb/R1280x0/?scode=mtistory2&fname=https%3A%2F%2Fblog.kakaocdn.net%2Fdn%2Fbxpdur%2FbtsOAKIBuFA%2FYhNO1pgSXM7VHzaXvmUvN1%2Fimg.jpg' width=100%><br><br>

고맙다 양양!, <br>
우리 모두의 자랑이라오~~~<br><br>

<img src='https://blog.kakaocdn.net/dn/bDqcg1/btsOBmG7qbN/XSPV3RPr8JPlXiITNhXYk1/img.jpg' width=100%><br>
</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/snSlz/btsOwKIcRVb/ACeSrvU112PYTZJP8lbsQ1/img.jpg') repeat fixed center center" cellpadding='8' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>반공일 재낀 설악산 이야기</b></font>

고교 시절의 이야기, <br>
여덟 번째 추억을 열어요<br>
1975년 유월의 바람, <br>
우린 설악산으로 떠났지<br><br>

금요일 현충일에 이어진 반공일<br>
딱 네 시간만 재끼면.. <br>
2박 3일의 천국!<br><br>

<img src='https://blog.kakaocdn.net/dn/LZL5p/btsFlOr26UD/OnFvRMMKwcYAkRZkHelWx0/img.jpg' width=100% title='🎨 강상의 양양 친구들'><br><br>

1반 세용, 4반 경순, <br>
그리고 6반의 나<br>
반은 달랐어도 마음은 하나로..<br><br>

이것이 인생이다! <br>
외치며 떠났던 설악산<br>
하지만… <br>
막차 놓쳐 3박 4일의 연장전<br><br>

네 시간 반공일 재낀 대까로 치러진<br>
무심한 감초 선생님의 학부형 호출!<br><br>

초등 6년 개근에 중학교 3년 개근생<br>
처음 지른 무단결석에.. <br>
정근상도 날아갔네<br><br><br>


교복 왼쪽 주머니 안, 그 수첩 속에는<br>
정란여상 고적답사반 세 명의 주소!<br><br>

감초샘은 망설임 없이 <br>
그 페이지 찢어버렸네<br>
'내 인생의 변곡점'이 <br>
날아가는 순간이었소<br><br>

임영 고개, 영동여상의 물결 헤치며<br>
유쾌하게 교실로 들어섰지만<br>
월담 단속의 제왕, <br>
감초 선생님의 추궁..<br>
과수원 핑계는 통하지 않았었지<br><br><br>


점심 밥상 대신 마주한 <br>
학부형 호출 통지서!<br>
두 시간 반, 버스 속 <br>
아버지의 심정 어땠을까?<br><br>

자식 걱정 내려놓으며 <br>
그제야 느낀 아버지의 배고픔,<br>
그 모습 바라보며 <br>
내 콧등은 시큰해졌네<br><br>

그때 다짐했었지, 이제 다시는..<br>
오직 학업에만 전념하겠노라고..<br><br>

아버지 배웅하고 <br>
하숙집으로 돌아오는 길에..<br>
'작심삼초'의 그 맹세 <br>
다 날아가 버렸네~~~<br><br><br>


철 없이 질러 본 그때의 일탈 하나<br>
하염없이 날아가 버린 수첩 속의 인연<br>
그 끝에는 아버지의 허기졌던 뒷모습..<br><br>

후회와 다짐들, <br>
이제는 철부지 추억으로 남았네<br><br><br>


상업 부기 선생님은 말씀하셨지<br>
차변에 설악산, 대변엔 대청봉이냐?<br><br>

교복 속 추억은 나를 웃기고 울리며<br>
그 시절의 이야기가 <br>
노래되어 퍼집니다<br><br>

<img src='https://blog.kakaocdn.net/dn/k8I4C/btsFkJExzPQ/xNtjYfKJzcgwPosWE1QmWk/img.jpg' width=100% title='🎨 교복 왼쪽 주머니 속의 수첩'><br>
</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/blqp6E/btsOwQaTLPa/WKMt3R466ybf7LNWQKBbs1/img.jpg') repeat fixed center top" cellpadding='8' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>양양 쏠비치, 내 추억의 뜰-리빌드 버전</b></font>

<font color='#0F258A'>
양양의 쏠비치, 그 이름만으로<br>
가슴 한켠이 부풀어 오르고<br>
햇살의 물결, 파란 그 숨결이<br>
추억 속으로 나를 다시 부릅니다<br><br>

스치듯 불어오는 바람,<br>
나를 그곳으로 데려갑니다~<br><br>

<img src='https://blog.kakaocdn.net/dn/cogNm1/btrJCquwVJ4/kK9wndW3KfKrNW9ytRnto0/img.jpg?original' width=100%><br><br>

붉은 기와 위로 햇살이 내려앉고<br>
하얀 벽에 파란 하늘 숨을 고르면<br>
바닷바람 품은 지중해풍의 궁전은<br>
한 폭의 그림으로 펼쳐집니다<br><br>

<img src='https://blog.kakaocdn.net/dn/dasHGx/btsOAEaLyMq/kMUanC6oO9SJujXMTqW7R1/img.jpg' width=100%><br><br>

하늘은 바다를 내려다보며<br>
구름 한 조각 슬며시 띄우고<br>
바다는 가만히 바람을 밀어<br>
멋진 뭉게구름 피워 올립니다<br><br>

<img src='https://blog.kakaocdn.net/dn/c9PGTL/btrJ7Reu77L/FLNC5EbOU0upIh0jdjrVS0/img.jpg?original' width=100%><br><br>

하늘과 바다가 만났던 자리<br>
아무 말 없이 같은 하늘 바라본다면<br>
그것만으로 詩가 되는 쏠비치 그곳<br><br>

<img src='https://blog.kakaocdn.net/dn/bmx7on/btrJFPGSw8a/072DSzMQ1rkcE8HGV2kUj0/img.jpg?original' width=100%><br><br>

웃음 하나, <br>
구름 두 개 카메라에 담아요<br><br>

<img src='https://blog.kakaocdn.net/dn/mJoOa/btrJ7sst0AF/mMJ8fHuvwzzKHR1MSjGUT0/img.jpg?original' width=100%><br><br><br>


바위 하나, 아무 말도 없이<br>
시간을 품은 채 누워 있는 곳<br>
누구 하나 떠밀지 않은 풍경<br>
가볍고 자유로운 느낌을 만끽합니다<br><br>

<img src='https://blog.kakaocdn.net/dn/dBfPHv/btrJ8njC9Pf/XZkGBLWc6dlsDkEz4AXVR0/img.jpg?original' width=100%><br><br>

코발트색 물 위로 <br>
붉은 배 한 척 떠있는<br>
광장 정원의 커브 진 <br>
오솔길 따라 걸으면..<br><br>

<img src='https://blog.kakaocdn.net/dn/Ijgj1/btsOA9VBZrf/vkwEU8lDUUxvMcFjAivJTk/img.jpg' width=100%><br><br>

하루를 접어 하늘에 띄워도 <br>
아깝지 않아요.<br>
고단한 마음 쉬어가는 <br>
예쁜 오늘이 됩니다~~<br><br>

<img src='https://i.imgur.com/koclq0P.jpeg' width=100%><br><br>

양양의 쏠비치, 그 이름만으로<br>
낯설지 않은 포근한 설렘으로<br>
마음이 먼저 달려가는 안식처<br>
내 추억의 뜰, 쉼터가 되었습니다<br><br>

<img src='https://blog.kakaocdn.net/dn/bKvyYH/btsOB6X55SJ/fmCWWaTN9pibcntqZUkdvk/img.png' width=100%><br><br>

파도처럼 남아 있는 기억 속으로<br>
나는 다시 빠져듭니다<br>

</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/blqp6E/btsOwQaTLPa/WKMt3R466ybf7LNWQKBbs1/img.jpg') repeat fixed center top" cellpadding='8' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>양양 쏠비치, 내 추억의 뜰</b></font>

<font color='#0F258A'>
양양의 쏠비치, 그 이름만으로<br>
가슴 한켠이 부풀어 오르고<br>
햇살의 물결, 파란 그 숨결이<br>
추억 속으로 나를 다시 부릅니다<br><br>

<img src='https://blog.kakaocdn.net/dn/cogNm1/btrJCquwVJ4/kK9wndW3KfKrNW9ytRnto0/img.jpg?original' width=100%><br><br>

붉은 기와 위로 햇살이 내려앉고<br>
하얀 벽에 파란 하늘 숨을 고르면<br>
바닷바람 품은 지중해풍의 궁전은<br>
한 폭의 그림으로 펼쳐집니다<br><br>

<img src='https://blog.kakaocdn.net/dn/dasHGx/btsOAEaLyMq/kMUanC6oO9SJujXMTqW7R1/img.jpg' width=100%><br><br>

하늘은 바다를 내려다보며<br>
구름 한 조각 슬며시 띄우고<br>
바다는 가만히 바람을 밀어<br>
멋진 뭉게구름 피워 올립니다<br><br>

<img src='https://blog.kakaocdn.net/dn/c9PGTL/btrJ7Reu77L/FLNC5EbOU0upIh0jdjrVS0/img.jpg?original' width=100%><br><br>

하늘과 바다가 만났던 자리<br>
아무 말 없이 같은 하늘 바라본다면<br>
그것만으로 詩가 되는 쏠비치 그곳<br><br>

<img src='https://blog.kakaocdn.net/dn/bmx7on/btrJFPGSw8a/072DSzMQ1rkcE8HGV2kUj0/img.jpg?original' width=100%><br><br>

웃음 하나, <br>
구름 두 개 카메라에 담아요<br><br>

<img src='https://blog.kakaocdn.net/dn/mJoOa/btrJ7sst0AF/mMJ8fHuvwzzKHR1MSjGUT0/img.jpg?original' width=100%><br><br><br>


바위 하나, 아무 말도 없이<br>
시간을 품은 채 누워 있는 곳<br>
누구 하나 떠밀지 않은 풍경<br>
가볍고 자유로운 느낌을 만끽합니다<br><br>

<img src='https://blog.kakaocdn.net/dn/dBfPHv/btrJ8njC9Pf/XZkGBLWc6dlsDkEz4AXVR0/img.jpg?original' width=100%><br><br>

코발트색 물 위로 <br>
붉은 배 한 척 떠있는<br>
광장 정원의 커브 진 <br>
오솔길 따라 걸으면..<br><br>

<img src='https://blog.kakaocdn.net/dn/Ijgj1/btsOA9VBZrf/vkwEU8lDUUxvMcFjAivJTk/img.jpg' width=100%><br><br>

하루를 접어 하늘에 띄워도 <br>
아깝지 않아요.<br>
고단한 마음 쉬어가는 <br>
예쁜 오늘이 됩니다~~<br><br>

<img src='https://i.imgur.com/koclq0P.jpeg' width=100%><br><br>

양양의 쏠비치, 그 이름만으로<br>
낯설지 않은 포근한 설렘으로<br>
마음이 먼저 달려가는 안식처<br>
내 추억의 뜰, 쉼터가 되었습니다<br><br>

<img src='https://blog.kakaocdn.net/dn/bKvyYH/btsOB6X55SJ/fmCWWaTN9pibcntqZUkdvk/img.png' width=100%><br>

</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/cihCcv/btsOxqCPdfh/gtmA9skuqKXikIeFixCqX0/img.jpg') repeat fixed center top" cellpadding='8' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>{옥이의} 쏠비치 리사이틀</b></font>

<font color='white'>
하늘과 바다가 만난 수평선 위로<br>
나의 무대가 펼쳐집니다<br>
바람이 반주해 주는 아리아<br>
파도는 리듬에 맞춰 박수를 쳐요<br><br>

<img src='https://blog.kakaocdn.net/dn/Jna4G/btrJCqagk1q/zMsDkxo7OxdD3vsy9vSKh1/img.jpg?original' width=100%><br><br>

햇살 한 줄기 어깨를 스치며<br>
붉은 배가 소품이 되는 이 순간<br>
나는 오늘, 하늘 배경의 무대를 펼치며<br>
추억 하나를 건져 올립니다~<br><br>

<img src='https://blog.kakaocdn.net/dn/but3gb/btrJA4F0d4f/kNwdikdvkVI8puzbohWiak/img.jpg?original' width=100%><br><br>

여기는 쏠비치, 바다 위 리사이틀<br>
우정도 웃음도 화음 되어 울려 퍼져요<br><br>

<img src='https://blog.kakaocdn.net/dn/lBmzv/btrJCmZopqx/9GMKo3fpJTuuDCAcMms3n0/img.jpg?original' width=100%><br><br>

손끝 하나로 전하는 나의 멜로디<br>
지금 이 순간, <br>
멋진 추억의 무대가 됩니다<br><br>

<img src='https://blog.kakaocdn.net/dn/bqhuPE/btrJAQNV98a/nurlbAXocP6TgMEK6xLs1K/img.jpg?original' width=100%><br><br>

벽화 속 사연은 노래처럼 흐르고<br>
시간을 건너온 소녀 같은 미소 지으며<br>
돌담 위를 걷는 이 하루가<br>
노래가 되어 마음에 새겨집니다  <br><br>

<img src='https://blog.kakaocdn.net/dn/esXL7D/btrJBVAWUMt/K4B15A9UeGMrk9bP8Iguc1/img.jpg?original' width=100%><br><br>

한 손엔 하늘, 한 손엔 바다<br>
나는 오늘, 가장 고운 화음으로<br>
푸른 날개 입은 저 구름 사이로<br>
내 마음도 가볍게 날아갑니다.  <br><br>

<img src='https://blog.kakaocdn.net/dn/b5NyWs/btrJAqWwtGG/IrtiNp2Mq334se4e7zU9UK/img.jpg?original' width=100%><br><br>

여기는 쏠비치, 바다 위 리사이틀<br>
한 송이 꽃인 척 나를 피워냅니다<br><br>

<img src='https://blog.kakaocdn.net/dn/bvhuO9/btrJAqvpm3I/PsLl9DoHUwnbMpJg0Eb2A1/img.jpg?original' width=100%><br><br>

파란 하늘 아래 펼쳐진 나의 이야기<br>
당신이 미소 하나 머금으면..  <br><br>

<img src='https://blog.kakaocdn.net/dn/cw6Mbz/btsOAyn6MED/rQX8gmERswxLD4hYLJWFs0/img.jpg' width=100%><br><br>

나는 또 한 곡, 다시 부를 수 있어요<br><br>

<img src='https://blog.kakaocdn.net/dn/ddmpVe/btrHlyN2pCw/KKlDBYqGyJwhK3loQzWrR0/img.jpg?original' width=100%><br>

<!-- img src='https://blog.kakaocdn.net/dn/bnPg7N/btsNFx4u1H8/cA1gAQR2XLvuEzW4C94Hq1/img.jpg' width=100%><br><br>
<img src='https://blog.kakaocdn.net/dn/bYyr7V/btsNFyPWLCj/sAnmE4TprjW9vCZKXfxxA0/img.jpg' width=100%><br><br>
<img src='https://blog.kakaocdn.net/dn/XCzWi/btsNFvyHGpY/0oqxkm0zTSJgmQ9thMpAX0/img.jpg' width=100%><br><br>
<img src='https://blog.kakaocdn.net/dn/FJn5S/btsNFrXtkUx/zlsqORb7bM9NbDtBB5M2Vk/img.jpg' width=100%><br><br>
<img src='https://blog.kakaocdn.net/dn/B7E17/btsNGUjTHFR/Ku6Wz5jk3LK0fJBmpC5ax1/img.jpg' width=100%><br><br>
<img src='https://blog.kakaocdn.net/dn/bEoUkC/btsNHJooehA/vMxoNZOfacl7NsXGpN85u1/img.jpg' width=100%><br><br>
<img src='https://blog.kakaocdn.net/dn/bxpXqA/btsNGMsJbqe/lToD8z6flAVRdCTbQ7yoh0/img.jpg' width=100%><br><br>
<img src='https://blog.kakaocdn.net/dn/o6e0V/btsNFshLr5w/PeTU4p0LIlUAKRzogkB4Dk/img.jpg' width=100%><br><br>
<img src='https://blog.kakaocdn.net/dn/bnanTG/btsNGJW59yS/zy1eHeM1D4VAwKtPcQVyO0/img.jpg' width=100%><br><br>
<img src='https://blog.kakaocdn.net/dn/nXkq8/btsNHaT8fX6/nnxzTbjBdzJzvBe9tVfxK1/img.jpg' width=100%><br><br>
<img src='https://blog.kakaocdn.net/dn/biYw88/btsNFoGqrVR/j8tXiAx391bk5oMZloZSGK/img.jpg' width=100%><br><br>

<img src='https://blog.kakaocdn.net/dn/bDRL1K/btrCqo4Ttzy/AE5DPAA7m1HKmCjmhGW0W0/img.jpg?original' width=100%><br><br>
<img src='https://blog.kakaocdn.net/dn/bjb5DJ/btrCp6cjVp7/dqGrhnrVskoQRBYcJU1yMK/img.jpg?original' width=100%><br><br>
<img src='https://blog.kakaocdn.net/dn/bUVBBV/btrCpR0IC1S/6nbljWmpxTDzteDf3q0RL1/img.jpg?original' width=100%><br><br>
<img src='https://blog.kakaocdn.net/dn/bIpYU9/btrHjy2wRSI/aDrpsaevIBEZWss1nOZgm0/img.jpg?original' width=100%><br><br>
<img src='https://blog.kakaocdn.net/dn/ddmpVe/btrHlyN2pCw/KKlDBYqGyJwhK3loQzWrR0/img.jpg?original' width=100%><br><br>
<img src='https://blog.kakaocdn.net/dn/AxWtO/btrJFQeH22I/JhYDE5nKl9XhJj189xj3ak/img.jpg?original' width=100%><br><br>
<img src='https://blog.kakaocdn.net/dn/YoHU7/btrJC4Y2wL1/UwX0er8r2GVdK0C1SyBXaK/img.jpg?original' width=100%><br><br>
<img src='https://blog.kakaocdn.net/dn/bvhuO9/btrJAqvpm3I/PsLl9DoHUwnbMpJg0Eb2A1/img.jpg?original' width=100%><br><br>
<img src='https://blog.kakaocdn.net/dn/u6oqr/btsNGWIAK2J/g4nJLTXk1743RKzYUk6TLk/img.jpg' width=100%><br><br>
<img src='https://blog.kakaocdn.net/dn/Mo79W/btsNFshLIdH/REQ5NMgtglZswOkLj9NFK1/img.jpg' width=100%><br><br>
<img src='https://blog.kakaocdn.net/dn/bRXb60/btsNHMk7Luq/pVMDTAN61adryJ8CVYqj30/img.jpg' width=100%><br><br>
<img src='https://blog.kakaocdn.net/dn/vTJG4/btsNGeQOLSy/wYjULRi0kVbv9KcAxx8Ds0/img.jpg' width=100%><br><br>
<img src='https://blog.kakaocdn.net/dn/bPjUIH/btsNFO57ovQ/KTcKKk1Xks0XScL1YqRH7K/img.jpg' width=100%><br><br>
<img src='' width=100%><br><br>
https://blog.kakaocdn.net/dn/bvhuO9/btrJAqvpm3I/PsLl9DoHUwnbMpJg0Eb2A1/img.jpg?original
<img src='' width=100%><br><br //-->

</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/dOjIie/btsOwPXmUQO/bQM7fynAXawCYdEKwtRKTk/img.jpg') repeat fixed center top" cellpadding='8' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>모노골 단합가</b></font>

천년의 향기, <br>
솔향이 은은히 퍼지는 날에..<br><br>

소나무의 피톤치드, <br>
마음껏 들이마시며<br><br>

벚꽃 향기 흩날리는 봄의 향연 따라<br>
오늘도 우리는 <br>
모노골 오솔길을 정답게 걷는다!<br><br><br>


숨 가쁘게 오르는 오르막길,<br>
다리 휘청대는 고갯길에도 <br>
웃음꽃 피네<br><br>

고갯마루 넘어서면 반기는 그곳,<br>
꽃과 새들이 들려주는 모노골의 노래!<br><br>

기운 내어 앞으로, 함께 가자!<br>
피톤치드 내음 따라 힘차게 걷자!<br><br>

한 걸음 한 걸음 쌓이는 정<br>
우린 오늘도 <br>
같이 걷는 변치 않을 친구로다!<br><br><br>


샘터의 물 한 모금에 땀을 식히며<br>
모노골 벤치에선 정담의 꽃 피어난다<br><br>

친구와 같이 걷는 이 길이 좋구나<br>
모노골 길에는 우리의 우정이 흐른다!<br><br>

기운 내어 앞으로, 함께 가자!<br>
햇살 속에 웃으며 힘차게 걷자!<br><br>

바람을 벗 삼고 꽃을 노래하며<br>
우리의 단합은 모노골에서 자라난다<br><br><br>


비바람 불고 눈보라 친다 해도<br>
이 길을 함께 걷는다면 두렵지 않으리<br><br>

산도 들도, 나무들도 기억하리라<br>
모노골의 친구들이 지나간 이 길을!<br><br>

함께라서 더욱 정다운 우리의 이름들..<br>
덕찬아! 상경아! 상복아! 정한아!<br>
진섭아! 헌길아! 모두 모두 불러본다!<br><br>

이 세상 소풍이 끝나는 그날까지 <br>
같이 갈 친구들..<br><br>

오늘도 우리는 <br>
모노골 오솔길을 정답게 걷는다~!<br><br>

<img src='https://blog.kakaocdn.net/dn/zrCt3/btsNnyI5Djh/HADI6vFM7TCpIuYK2rR5D0/img.jpg' width=100%><br>
</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/cUp0rL/btsN2ckyc1D/BPLfEWUUqnn1dvGE9u6hLK/img.png') repeat fixed center top" cellpadding='8' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>모노골 단합가 (떼창)</b></font>

천년의 향기, <br>
솔향이 은은히 퍼지는 날에..<br><br>

소나무의 피톤치드, <br>
마음껏 들이마시며<br><br>

벚꽃 향기 흩날리는 봄의 향연 따라<br>
오늘도 우리는 <br>
모노골 오솔길을 정답게 걷는다!<br><br>

<img src='https://blog.kakaocdn.net/dn/DpxBZ/btsM16efw8R/jNvja9aCModSpCS9zcT0vK/img.jpg' width=100%><br><br>

숨 가쁘게 오르는 오르막길,<br>
다리 휘청대는 고갯길에도 <br>
웃음꽃 피네<br><br>

고갯마루 넘어서면 반기는 그곳,<br>
꽃과 새들이 들려주는 모노골의 노래!<br><br><br>


[Chorus – Group Chant (떼창)]<br>
기운 내어 앞으로, 함께 가자!<br>
피톤치드 내음 따라 힘차게 걷자!<br><br>

<img src='https://blog.kakaocdn.net/dn/YFENq/btsM0thuMd0/rZPsdhBJIOKAU5kbv3gCn1/img.jpg' width=100%><br><br>

한 걸음 한 걸음 쌓이는 정<br>
우린 오늘도 <br>
같이 걷는 변치 않을 친구로다!<br><br><br>


샘터의 물 한 모금에 땀을 식히며<br>
모노골 벤치에선 정담의 꽃 피어난다<br><br>

친구와 같이 걷는 이 길이 좋구나<br>
모노골 길에는 우리의 우정이 흐른다!<br><br><br>


[Chorus – Group Chant (떼창)]<br>
기운 내어 앞으로, 함께 가자!<br>
햇살 속에 웃으며 힘차게 걷자!<br><br>

바람을 벗 삼고 꽃을 노래하며<br>
우리의 단합은 모노골에서 자라난다<br><br><br>


비바람 불고 눈보라 친다 해도<br>
이 길을 함께 걷는다면 두렵지 않으리<br><br>

산도 들도, 나무들도 기억하리라<br>
모노골의 친구들이 지나간 이 길을!<br><br>

함께라서 더욱 정다운 우리의 이름들..<br>
덕찬아! 상경아! 상복아! 정한아!<br>
진섭아! 헌길아! 모두 모두 불러본다!<br><br>

이 세상 소풍이 끝나는 그날까지 <br>
같이 갈 친구들..<br><br>

오늘도 우리는 <br>
모노골 오솔길을 정답게 걷는다~!<br><br><br>


[Chorus – Group Chant (떼창)]<br>
모노골! 친구들이여! 영원하리라!<br><br>

<img src='https://blog.kakaocdn.net/dn/zZ7KY/btsNnBFP1E8/haQLjUsvkNOhMPzsWW1qw1/img.jpg' width=100%><br>
</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/Xj6h3/btsOxjDAXcz/cen6SOE7KJFtvqXrwhQkEk/img.png') repeat fixed center center" cellpadding='8' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>한계목과 유채꽃밭의 묵은지 벗</b></font>

먼 길을 넘어서 찾아온 벗<br>
한계목 물결 사이에 머물고,<br>
바람이 붓 칠한 푸른 하늘 아래에<br>
추억은 강물처럼 흐르고 있네요.<br><br>

먼 곳에서 벗이 찾아오니<br>
이 어찌 기쁘지 아니한가.<br>
낙산의 명사십리, 백사장 따라<br>
우리의 우정은 노을처럼 번집니다.<br><br>

남대천과 바닷물이 만나는 자리에<br>
시간이 멈춘 듯이 우리를 감싸네요.<br>
붉게 타는 저녁 노을 아래에<br>
묵은지 우정은 더욱더 깊어집니다.<br><br>

먼 곳에서 벗이 찾아오니<br>
이 어찌 기쁘지 아니한가.<br>
가평리 유채꽃밭, 사잇길 따라<br>
우리의 우정은 들녘으로 퍼집니다.<br><br>

한계목 끝에서 바라본 세상,<br>
그곳엔 바람과 우리의 이야기.<br>
다음 만남을 기다리며<br>
이 순간을 가슴속에 새겨둡니다.<br><br>

<img src='https://blog.kakaocdn.net/dn/GOnnN/btsNAQ3C6VB/T2MqF0wWtEb7kjzrFKYpH1/img.jpg' width=100%><br>
</td></tr></table>",
"<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/lCzEx/btsOwIRcRNb/ANEpXoUomzTmmHRyAeTJpK/img.jpg') repeat fixed center top" cellpadding='8' width=100%><tr valign=middle><td class='lt'>
<P class='mid2'><font style="display:none"><b>남대천의 귀향, 한계목의 노래</b></font>

좁은 한계목, 잔잔한 길목 위에<br>
웅장한 남대천 물결이 흐르네<br><br>

바람에 실려 온 연어들, <br>
모천의 문을 향해<br>
거슬러 올라가는 기적, <br>
시작되는 생명의 노래<br><br>

그 물길 속에 우정이 피어나고,<br>
시간을 거슬러 퍼져가는 이야기들..<br><br>

남대천의 귀향은 우리들의 노래,<br>
좁은 한계목에서 <br>
새로운 만남을 기다려요<br><br>

은어와 황어 떼, 한 줄기 꿈처럼<br>
맑은 물길 따라 <br>
여정의 첫 발자국을 남기고..<br><br>

자연이 선사하는 찬란한 약속 안에<br>
서서히 피어나는 미래, <br>
희망의 소리를 담아요<br><br>

비록 그 길목은 좁을지라도<br>
물결에 담긴 생명의 속삭임은 <br>
거칠고 고귀해.<br><br>

우리 마음 깊은 곳에 <br>
잔잔한 울림을 남기며<br>
또 다른 우정, <br>
새로운 인연의 빛을 밝혀주네요.<br><br>

남대천의 귀향, 한계목의 노래!<br><br>

그 물결 위에 <br>
희망을 머금은 잔잔한 선율<br>
모든 시간이 멈춘 듯한 그 순간에<br>
우리는 함께 미래를 향해 노래하리라<br><br>

한계목의 조용한 길목에서 시작된<br>
웅장하게 흐르는 남대천의 이야기 속에<br>
우리의 새로운 만남의 약속이 피어나고<br><br>

우리들 우정의 노래는 <br>
영원히 이어지리라~~<br><br>

<img src='https://blog.kakaocdn.net/dn/bPgjOi/btsNnLalRQo/KGhW4Wq0jPyzdrRiRzo7Ik/img.jpg' width=100%><br>
</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/uWnZo/btsOxg1doCo/QyzvW4T03Y9tCyotueEjlK/img.png') repeat fixed center top" cellpadding='8' width=100%><tr valign=middle><td class='lt'>
<P class='mid2'><font style="display:none"><b>한계목이 부르는 연어의 귀향-리얼리티 리빌드</b></font>

낙산 대교 위에 서서 바라본<br>
남대천의 끝, 숨 고른 한계목<br><br>

<img src='https://i.imgur.com/6w0Go2Q.jpeg' width=100%><br><br>

10 배로 당겨도 보이지 않는<br>
좁은 물목에 시간이 모인다<br><br>

<img src='https://blog.kakaocdn.net/dn/SN6pI/btsNBxoI3f1/2UrrrfGZG2OeqOkK0M3C61/img.jpg' width=100%><br><br>

북태평양을 건너온 숨결들<br>
몸에 새겨진 길 하나를 따라<br>
수천의 생명 한 줄기로 겹쳐<br>
마침내 이 문 앞에 들어선다<br><br>

<img src='https://blog.kakaocdn.net/dn/9hjE6/btsNA23MVT2/mWakq1AgYMf6nJJc73BX31/img.jpg' width=100%><br><br>

비좁은 길 하나 건너기 위해<br>
수많은 시간들이 밀려든다<br><br>

<img src='https://blog.kakaocdn.net/dn/cX2YKz/btsNBsgRNqW/N9SwkFDZSyrzSoKO6zYe30/img.jpg' width=100%><br><br>

여기는 귀향의 관문, 한계목!<br>
되돌아와야 이어지는 약속<br>
굽이쳐 겹치는 생명의 물결<br>
남대천은 그들을 품어준다~~<br><br><br>


<img src='https://blog.kakaocdn.net/dn/bPgjOi/btsNnLalRQo/KGhW4Wq0jPyzdrRiRzo7Ik/img.jpg' width=100%><br><br>

물살 가르며 은어가 오르고<br>
한 몸처럼 길을 잇는 황어 떼<br>
오르는 그 수많은 몸짓 위로<br>
갈매기 떼 부리가 스쳐 간다<br><br>

<img src='https://i.imgur.com/CGgmxk8.jpeg' width=100%><br><br>

숨 가쁘게 쫓고 쫓기는 속에<br>
잠시도 멈출 수 없는 이유는<br>
쫓기고 밀려도 또 올라서는<br>
대를 이어갈 숙명적 몸부림<br><br>

오직 돌아갈 곳 하나를 향해<br>
끝내 거슬러 오르고야 만다<br><br>

<img src='https://blog.kakaocdn.net/dn/cg39lP/btsNBFttNW8/6mnmuFKPhL7afRUl3FqPQk/img.jpg' width=100%><br><br>

여기는 약속의 관문, 한계목!<br>
바다와 남대천이 만나는 곳<br>
사라지지 않는 영원이 되어<br>
새 생명으로 다시 이어진다~~<br><br><br>


<img src='https://i.imgur.com/9CJ2nUZ.jpeg' width=100%><br><br>

렌즈 너머로 겨우 잡힌 물결<br>
그 안에 숨은 수천의 이야기<br>
보이지 않아 더 또렷해지는<br>
필히 되돌아오는 이유 하나<br><br>

<img src='https://blog.kakaocdn.net/dn/GOnnN/btsNAQ3C6VB/T2MqF0wWtEb7kjzrFKYpH1/img.jpg' width=100%><br><br>

여기는 생명의 관문, 한계목!<br>
끝과 시작이 맞닿은 자리에<br>
돌아온 생명들이 남겨 놓은<br>
또 새로운 시간이 시작된다~~<br><br><br>


<img src='https://blog.kakaocdn.net/dn/C8Pj9/btsNjHT9ns9/vekArTILevYmbGaICDMjT1/img.jpg' width=100%><br><br>

보이지 않던 그 좁은 물목에<br>
오늘도 수많은 숨이 스친다<br>
남대천은 말없이 흐르지만<br>
그 모든 귀향들을 축복한다~~<br><br>

<img src='https://blog.kakaocdn.net/dn/b9Plce/btsNFVDWP2q/nWk59lad4w8TmtwGT2nwQk/img.jpg' width=100%><br>
</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/uWnZo/btsOxg1doCo/QyzvW4T03Y9tCyotueEjlK/img.png') repeat fixed center top" cellpadding='8' width=100%><tr valign=middle><td class='lt'>
<P class='mid2'><font style="display:none"><b>한계목이 부르는 연어의 귀향-가사 수정 전</b></font>

낙산 대교 위에 서서 바라본<br>
남대천의 끝, 숨 고른 한계목<br><br>

<img src='https://i.imgur.com/6w0Go2Q.jpeg' width=100%><br><br>

10 배로 당겨도 보이지 않는<br>
좁은 물목에 시간이 모인다<br><br>

<img src='https://blog.kakaocdn.net/dn/SN6pI/btsNBxoI3f1/2UrrrfGZG2OeqOkK0M3C61/img.jpg' width=100%><br><br>

북태평양을 건너온 숨결들<br>
몸에 새겨진 길 하나를 따라<br>
수천의 생명 한 줄기로 겹쳐<br>
마침내 이 문 앞에 들어선다<br><br>

<img src='https://blog.kakaocdn.net/dn/9hjE6/btsNA23MVT2/mWakq1AgYMf6nJJc73BX31/img.jpg' width=100%><br><br>

비좁은 길 하나 건너기 위해<br>
수많은 시간들이 밀려든다<br><br>

<img src='https://blog.kakaocdn.net/dn/cX2YKz/btsNBsgRNqW/N9SwkFDZSyrzSoKO6zYe30/img.jpg' width=100%><br><br>

여기는 귀향의 관문, 한계목<br>
되돌아와야 이어지는 약속<br>
흐르자 겹치는 생명의 물결<br>
남대천은 그들을 품어준다<br><br><br>


<img src='https://blog.kakaocdn.net/dn/bPgjOi/btsNnLalRQo/KGhW4Wq0jPyzdrRiRzo7Ik/img.jpg' width=100%><br><br>

물살 가르며 은어가 오르고<br>
한 몸처럼 길을 잇는 황어 떼<br>
오르는 그 수많은 몸짓 위로<br>
갈매기 떼 부리가 스쳐 간다<br><br>

<img src='https://i.imgur.com/CGgmxk8.jpeg' width=100%><br><br>

숨 가쁘게 쫓고 쫓기는 속에<br>
잠시도 멈출 수 없는 이유는<br>
쫓기고 밀려도 또 올라서는<br>
이어야 할 필연적인 몸부림<br><br>

오직 돌아갈 곳 하나를 향해<br>
끝내 거슬러 오르고야 만다<br><br>

<img src='https://blog.kakaocdn.net/dn/cg39lP/btsNBFttNW8/6mnmuFKPhL7afRUl3FqPQk/img.jpg' width=100%><br><br>

여기는 귀향의 관문, 한계목<br>
바다와 남대천이 만나는 곳<br>
사라지지 않는 영원이 되어<br>
새 생명으로 다시 이어진다<br><br><br>


<img src='https://i.imgur.com/9CJ2nUZ.jpeg' width=100%><br><br>

렌즈 너머로 겨우 잡힌 물결<br>
그 안에 숨은 수천의 이야기<br>
보이지 않아 더 또렷해지는<br>
필히 되돌아오는 이유 하나<br><br>

<img src='https://blog.kakaocdn.net/dn/GOnnN/btsNAQ3C6VB/T2MqF0wWtEb7kjzrFKYpH1/img.jpg' width=100%><br><br>

여기는 귀향의 관문, 한계목<br>
끝과 시작이 맞닿은 자리에<br>
돌아온 생명들이 남겨 놓은<br>
또 새로운 시간이 시작된다<br><br><br>

<img src='https://blog.kakaocdn.net/dn/C8Pj9/btsNjHT9ns9/vekArTILevYmbGaICDMjT1/img.jpg' width=100%><br><br>

보이지 않던 그 좁은 물목에<br>
오늘도 수많은 숨이 스친다<br>
남대천은 말없이 흐르지만<br>
그 모든 귀향들을 축복한다~~<br><br>

<img src='https://blog.kakaocdn.net/dn/b9Plce/btsNFVDWP2q/nWk59lad4w8TmtwGT2nwQk/img.jpg' width=100%><br>

</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/uWnZo/btsOxg1doCo/QyzvW4T03Y9tCyotueEjlK/img.png') repeat fixed center top" cellpadding='8' width=100%><tr valign=middle><td class='lt'>
<P class='mid2'><font style="display:none"><b>한계목이 부르는 연어의 귀향</b></font>

좁은 한계목, <br>
남대천과 바다가 만나는 곳<br><br>

스마트폰 렌즈로도 잡기 어려운<br>
미묘한 경계 속에<br>
연어들의 귀향, <br>
생명의 약속으로 흐릅니다.<br><br>

<img src='https://blog.kakaocdn.net/dn/9hjE6/btsNA23MVT2/mWakq1AgYMf6nJJc73BX31/img.jpg' width=100%><br><br>

연어의 발자취, 태평양 그 너머<br>
돌아오는 귀향길 위에<br><br>

은어와 황어 떼, 맑은 물길을 헤치며<br>
자연의 노래가 되어 바람에 흩날리네요<br><br>

남대천의 하류에 서면<br>
영동의 제일 맑은 물결 속에<br>
모든 생명이 다시 시작되는<br>
그 신비로운 ‘남대천 여정’이 열려요.<br><br>

낙산의 명사십리 고운 백사장을 따라<br>
모천의 관문 한계목에서<br>
연어의 귀향은 또 다른 시작이 되고,<br><br>

바람 따라, 물결 따라, <br>
영원히 이어집니다.<br><br>

짧은 만남의 폭에도<br>
숨겨진 우주는 펼쳐지고,<br>
바다와 남대천이 하나 되어<br>
귀향의 꿈을 노래합니다.<br><br>

좁은 한계목에 머물렀던 시간도<br>
작은 물결 속에 담긴 거대한 이야기,<br>
다시 만날 그날을 위해<br><br>

생명의 노래를 바람에 띄워 보냅니다.<br><br>

<img src='https://blog.kakaocdn.net/dn/C8Pj9/btsNjHT9ns9/vekArTILevYmbGaICDMjT1/img.jpg' width=100%><br>
</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/w2O7G/btsOwvLzvhs/ZIe7tvEvh6OwCShCEqEJVK/img.jpg') repeat fixed center top" cellpadding='8' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>봄날에 찾아온 묵은지 친구</b></font>

봄바람 불어오는 제방뚝 길 따라<br>
벚꽃이 흩날리며 우리를 반기네요<br><br>

<img src='https://blog.kakaocdn.net/dn/bS9s2x/btsNd5s9EMh/KVmnw0wNQ9YUgm8e8iIurK/img.jpg' width=100%><br><br>

남대천 물결에 마음을 실으면<br>
학창 시절의 추억이 되살아납니다<br><br>

<img src='https://blog.kakaocdn.net/dn/kGpZm/btsNHr9b20s/oFUFjxhuKmIm15bKV4o1Vk/img.jpg' width=100%><br><br>

네가 오기를 기다리는 제방뚝에서<br>
나는 카메라에 봄꽃들을 담아요<br>
조금 늦어져도 괜찮아<br>
기다림마저 내게는 선물이 되지요.<br><br>

<img src='https://blog.kakaocdn.net/dn/nsdSk/btsNGfhR4aB/ujS2yDBtTZ17SvN8J3ozz1/img.jpg' width=100%><br><br>

유채꽃 물든 그 언덕 너머로<br>
쏠비치 바람은 우리를 감싸고<br>
사진 한 장의 웃음 속에서<br>
이 순간은 추억으로 물들어갑니다<br><br>

<img src='https://blog.kakaocdn.net/dn/oGTa4/btsNGIxhyFM/69qv9A1vGT4ZlHay6DleTk/img.jpg' width=100%><br><br>

묵은지처럼 깊어가는 우정,<br>
세월도 우리를 갈라놓지는 못해요<br>
먼 길을 넘어 찾아온 너,<br>
오늘은 내 마음의 봄날이 되어요<br><br>

<img src='https://blog.kakaocdn.net/dn/ceWlzr/btsNFxqePGu/K3PvHT760L3U8ElnbpGkvK/img.jpg' width=100%><br><br>

48년의 세월을 담은 묵은지 친구!<br><br>

<img src='https://blog.kakaocdn.net/dn/cldDvt/btsNFQixvuK/yR98TfrOudOu7EHdNYA1BK/img.jpg' width=100%><br><br>

노랗게 물든 일편단심 민들레처럼<br>
하얀 솜사탕 민들레 홀씨처럼<br>
오래된 향기 되어 <br>
하늘 높이 퍼져가네요~~<br><br>

<img src='https://blog.kakaocdn.net/dn/q7PUZ/btsOLRNkKzv/oQKkEvReZSV0etXApEVHsk/img.jpg' width=100%><br><br>

멀리서 벗이 찾아오니<br>
이 어찌 기쁘지 아니한가<br><br>

<img src='https://blog.kakaocdn.net/dn/zpQyH/btsNFyCpa3V/uZxL1fgJn9Td94ZlfVKkek/img.jpg' width=100%><br><br>

<!-- odi[2] = "https://blog.kakaocdn.net/dn/bFLk4v/btsNJKit0d2/ukWGU27PckMDifjKEMwqD0/%EB%82%A8%EB%8C%80%EC%B2%9C%EC%9D%98%20%EA%B7%80%ED%96%A5%2C%20%ED%95%9C%EA%B3%84%EB%AA%A9%EC%9D%98%20%EB%85%B8%EB%9E%98_M11_GPT_riffusion.mp3?attach=1&knm=tfile.mp3|남대천의 귀향, 한계목의 노래 (남자 1)"
odi[0] = "https://blog.kakaocdn.net/dn/H7mcz/btsNHUKsaTh/8KricxczdKheEePDhkTVK0/%ED%95%9C%EA%B3%84%EB%AA%A9%EC%9D%B4%20%EB%B6%80%EB%A5%B4%EB%8A%94%20%EC%97%B0%EC%96%B4%EC%9D%98%20%EA%B7%80%ED%96%A5_M12_copilot_riffusion.mp3?attach=1&knm=tfile.mp3|한계목이 부르는 연어의 귀향 (남자 1)"
odi[1] = "https://blog.kakaocdn.net/dn/SqWHT/btsNFT7zczq/NSGw7D3CPap2N75cVhWWX0/%ED%95%9C%EA%B3%84%EB%AA%A9%EC%9D%B4%20%EB%B6%80%EB%A5%B4%EB%8A%94%20%EC%97%B0%EC%96%B4%EC%9D%98%20%EA%B7%80%ED%96%A5_W11_copilot_riffusion.mp3?attach=1&knm=tfile.mp3|한계목이 부르는 연어의 귀향 (여자 1)"
odi[2] = "https://blog.kakaocdn.net/dn/crjL1h/btsNJZl5f7a/nUJcHASw6OMkt4uPKkloTk/%ED%95%9C%EA%B3%84%EB%AA%A9%EA%B3%BC%20%EC%9C%A0%EC%B1%84%EA%BD%83%EB%B0%AD%EC%9D%98%20%EB%AC%B5%EC%9D%80%EC%A7%80%20%EB%B2%97_W11_GPT_riffusion.mp3?attach=1&knm=tfile.mp3|한계목과 유채꽃밭의 묵은지 벗 (여자)"
odi[3] = "https://blog.kakaocdn.net/dn/ekoIGM/btsNJ1KTyLS/KszE8KyvuqaWzH69KoWEdk/%ED%95%9C%EA%B3%84%EB%AA%A9%EA%B3%BC%20%EC%9C%A0%EC%B1%84%EA%BD%83%EB%B0%AD%EC%9D%98%20%EB%AC%B5%EC%9D%80%EC%A7%80%20%EB%B2%97_M11_GPT_riffusion.mp3?attach=1&knm=tfile.mp3|한계목과 유채꽃밭의 묵은지 벗 (남자)"
odi[3] = "https://blog.kakaocdn.net/dn/qKvhC/btsNJXPj3NH/sCCKsV6dVk8IMFJi6DI1z0/%EB%82%A8%EB%8C%80%EC%B2%9C%EC%9D%98%20%EA%B7%80%ED%96%A5%2C%20%ED%95%9C%EA%B3%84%EB%AA%A9%EC%9D%98%20%EB%85%B8%EB%9E%98_W14_GPT_riffusion.mp3?attach=1&knm=tfile.mp3|남대천의 귀향, 한계목의 노래 (여자 1)">

<img src='https://blog.kakaocdn.net/dn/br5Fqm/btsNGYzC1Ai/ssEjguRYCFp1nSddGUoBH1/img.jpg' width=100%><br>
<img src='https://blog.kakaocdn.net/dn/u3LbW/btsNFlpKQQ5/9LufMB7ZzwKe8dos2tl0Rk/img.jpg' width=100%><br><br>
<img src='https://blog.kakaocdn.net/dn/bcN7oP/btsNGIKOquT/5ST0XdqUXqmXRUdkfKYaEk/img.jpg' width=100%><br><br>
<img src='https://blog.kakaocdn.net/dn/37yQs/btsNJmBKtgq/987xzfst4CxscE5JWyTVjk/img.jpg' width=100%><br><br>
<img src='https://blog.kakaocdn.net/dn/yRsSE/btsNFu7DHQo/HvkK1O2Kg15wxFrhfJstSk/img.jpg' width=100%><br><br>
<img src='https://blog.kakaocdn.net/dn/bkMirA/btsNFnHTgvx/bSIxgASD30QIWc70RPKSV1/img.jpg' width=100%><br><br>
<img src='https://blog.kakaocdn.net/dn/6mwiE/btsNFmCdJur/3SWl5ZAPJyjqkJtwunzhXk/img.jpg' width=100%><br><br>
<img src='https://blog.kakaocdn.net/dn/c0YWZC/btsNF9hPvoj/1ptimjVdzTF4v9BJfGX5Hk/img.jpg' width=100%><br><br>
<img src='https://blog.kakaocdn.net/dn/bfH6Uc/btsNGBrrvJe/b845nwOGt8SaFTzv6RMTU1/img.jpg' width=100%><br><br>
<img src='https://blog.kakaocdn.net/dn/djgqUW/btsGBxQUtGQ/ueSSjzRkbO8pFCWFg1ogr0/img.jpg' width=100%><br><br>
<img src='https://blog.kakaocdn.net/dn/lYj9D/btsNHrBjrnn/iGpB8a8eFRUwfhkLAOeQd0/img.jpg' width=100%><br><br>
<img src='https://blog.kakaocdn.net/dn/c7HJyq/btsNFZfiYHp/vK1WCFdVqjVjiInJ0DvDxK/img.jpg' width=100%><br><br>
<img src='https://blog.kakaocdn.net/dn/bBIDHV/btsNJWJysc9/Jd2kpNPWfoyvyWYD8BqY7k/img.jpg' width=100%><br><br //-->


묵은지 같은 너와 나의 우정은<br>
봄날에 다시 피어 더욱더 익어갑니다<br><br>

<img src='https://blog.kakaocdn.net/dn/lbaIA/btsNFv6xsmo/DWrP40t7ku3iRAL0huHBX0/img.jpg' width=100%><br>
</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/bIOw4O/btsOxvcI0wP/uIiMEvvERdrFAY3sWSaKK0/img.jpg') repeat fixed center top" cellpadding='8' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>묵은지 우정과 동심의 벤치</b></font>

유채꽃 사잇길 지나 <br>
작은 계단을 오르면<br>
소나무 아래는 우리의 자리.<br><br>

<img src='https://blog.kakaocdn.net/dn/cQJzrX/btsNChyUeJz/Nkdq3C7mOGoikHmg40JJ4k/img.jpg' width=100%><br><br>

반겨주는 빨강과 노랑의 벤치<br>
푸른 바다는 기억을 품고 있어요.<br><br>

<img src='https://blog.kakaocdn.net/dn/cq3G8p/btsNGA0n88z/ygZa6HzIKKuKLDLoAjKKEK/img.jpg' width=100%><br><br>

노란 꽃들 사이로 바람이 불어<br>
동심의 속삭임이 퍼져 가네요.<br><br>

<img src='https://blog.kakaocdn.net/dn/pXeHT/btsNFvlbLg7/MPCQVbCEHAMVNGkM5i1EDK/img.jpg' width=100%><br><br>

푸른 하늘 아래 그때의 웃음<br>
우리의 시간은 다시 피어납니다.<br><br>

<img src='https://blog.kakaocdn.net/dn/rczHi/btsNHuLBH3U/jvAP7pzwEZ9SCQCzM7rgo0/img.jpg' width=100%><br><br>

묵은지 우정은 바람을 타고<br>
봄날의 향기 속에 머물러요.<br><br>

<img src='https://blog.kakaocdn.net/dn/cZNqKE/btsNFfiB0Qp/SUKBcldkZs5Kani5Z44VaK/img.jpg' width=100%><br><br>

어릴 적 뛰어놀던 그 골목길<br>
여기서 다시 만나는 우리의 이야기.<br><br>

<img src='https://blog.kakaocdn.net/dn/cAMrkn/btsNFjeebiz/DMU7Gb2UzlqAvgUxBozilk/img.jpg' width=100%><br><br>

붓을 들고 하늘이 그려낸 풍경<br>
기억의 그림들이 번져 가네요.<br><br>

<img src='https://blog.kakaocdn.net/dn/bn0C5E/btsNFhHwXFb/oUCHeFXzRhaqmP3DV3N5oK/img.jpg' width=100%><br><br>

구름 사이로 번지는 추억<br>
그속에 내맘도 찾아 들어갑니다.<br><br>

<img src='https://blog.kakaocdn.net/dn/sGX4r/btsNHIC08Ia/AGM4ml72LSGkvsO0NtRgX1/img.jpg' width=100%><br><br>

푸른 바람 따라 흩어진 순간들<br>
하늘빛 속에 머무는 이야기.<br><br>

<img src='https://blog.kakaocdn.net/dn/2bcXY/btsNFxXM6p2/FfbhgptK1E0V3AjaKAaYJK/img.jpg' width=100%><br><br>

두 팔 벌려 하늘을 품으면<br>
푸른 빛깔이 손끝에 스며드네요.<br><br>

<img src='https://blog.kakaocdn.net/dn/kyZ7B/btsNFqKYzgc/rlkGlKAIJmoJkPiqISodCk/img.jpg' width=100%><br><br>

빛깔 모아 희망의 주문을 걸고<br>
수채화 구름에게 꿈을 띄워요.<br><br>

<img src='https://blog.kakaocdn.net/dn/dlzs5i/btsNFfwabSA/CjLcqvYbTZyXPMRV2BMpX1/img.jpg' width=100%><br><br>

꽃밭 사이로 번지는 우정<br>
추억은 노래 되어 퍼져갑니다.<br><br>

<img src='https://blog.kakaocdn.net/dn/bzcN8Q/btsNvBqC9sd/WcK0VTKnpSpkMRizexOkb0/img.jpg' width=100%><br><br>

노란 꽃들 속에서 속삭이는<br>
우리의 이야기는 봄날의 주문.<br><br>

<img src='https://blog.kakaocdn.net/dn/sz3ey/btsNHr9bL9w/KgGDkmfZ0vxe41anNZbg40/img.jpg' width=100%><br><br>

시간이 멈춘 듯 눈을 감으며<br>
다시 마주할 그날을 그려봅니다.<br><br>

<img src='https://blog.kakaocdn.net/dn/kLDDV/btsNFwdiSmn/w0jithrbgTK834AXs6XlCk/img.jpg' width=100%><br>

<!-- img src='https://blog.kakaocdn.net/dn/1E7To/btsNGEu1SWa/YhXCZYPGBEv4JCjL9DGAV0/img.jpg' width=100%><br><br>
<img src='https://blog.kakaocdn.net/dn/EnrrC/btsNCfOEfFO/ReD2AwkdInpgjqPVgBwPWK/img.jpg' width=100%><br><br>
<img src='https://blog.kakaocdn.net/dn/kCNfJ/btsNubzqKyl/lDkivVsBrJug7hQfX23puK/img.jpg' width=100%><br><br>
<img src='https://blog.kakaocdn.net/dn/GFyRc/btsNGieA1Rn/1F1lQ5fdWkGdxWvzBEIfS0/img.jpg' width=100%><br>
<img src='https://blog.kakaocdn.net/dn/uyEFA/btsNukEnfFW/4JoIXyNKieUTRL98f2BwVK/img.jpg' width=100%><br><br //-->
</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/bOQjUq/btsOxEOlhuW/fcSTci4dhrlhsgy4eFuqck/img.jpg') repeat fixed left top" cellpadding='8' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>유채꽃 사잇길 동심의 벤치</b></font>

유채꽃 사잇길 지나 <br>
작은 계단을 오르면<br>
소나무 아래는 우리의 자리.<br><br>

반겨주는 빨강과 노랑의 벤치<br>
파랑 바다는 기억을 품고 있어요.<br><br>

노란 꽃들 사이로 바람이 불어<br>
동심의 속삭임이 퍼져 가네요.<br>
푸른 하늘 아래 그때의 웃음<br>
우리의 시간은 다시 피어납니다.<br><br>

묵은지 우정은 바람을 타고<br>
봄날의 향기 속에 머물러요.<br>
어릴 적 뛰어놀던 그 골목길<br>
여기서 다시 만나는 우리의 이야기.<br><br>

파랑 바다가 두 팔을 벌려<br>
우리의 이야기를 품어주네요.<br>
시간 멈춘 빨강 노랑 벤치에서<br>
우리의 동심은 다시 피어납니다.<br><br>

붉은 노을이 벤치를 물들이면<br>
추억은 바다로 스며들어요.<br>
우리가 다시 마주할 때<br>
시간은 다시 동심 속으로 흐릅니다.<br><br>

<img src='https://blog.kakaocdn.net/dn/c8ewIr/btsNtQWCwcV/rd367vnP9MD9hgIUTMdqj0/img.jpg' width=100%><br>
</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/bcO74Y/btsOxt0gM9C/2LkjOVMSYRjz9bux5q3sg1/img.jpg') repeat fixed center top" cellpadding='8' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>묵은지 벗과 걷는 유채꽃 사잇길</b></font>

먼 길을 넘어서 찾아온 벗<br>
한계목 물결 사이에 머물고,<br><br>

<img src='https://blog.kakaocdn.net/dn/rTG20/btsNGgOB7hQ/CvMork5zK1Vxa1tWfViGkK/img.jpg' width=100%><br><br>

바람이 붓 칠한 푸른 하늘 아래에<br>
추억은 강물처럼 흐르고 있네요.<br><br>

<img src='https://blog.kakaocdn.net/dn/bpddBd/btsNGW9GIzl/yKxraMxSOMnreTJUgKA7zk/img.jpg' width=100%><br><br>

먼 곳에서 벗이 찾아오니<br>
이 어찌 기쁘지 아니한가.<br>
낙산의 명사십리, 고운 백사장 따라<br>
우리의 우정은 노을처럼 번집니다.<br><br>

<img src='https://blog.kakaocdn.net/dn/b5Yd5o/btsNFi7syiQ/PTE4iB3BrivpsQMSdAVRx1/img.jpg' width=100%><br><br>

노란 꽃물결 속으로 한 걸음<br>
바람 따라 흔들리는 추억의 조각.<br><br>

<img src='https://blog.kakaocdn.net/dn/kDC8s/btsNFgogwgQ/k9aaymTtfkv6i9r2nxZVKk/img.jpg' width=100%><br><br>

유채꽃 들판 속에 웃음꽃 피우며<br>
묵은지 벗과 함께 봄을 안고 가네요.<br><br>

<img src='https://blog.kakaocdn.net/dn/bJoAy0/btsNFfv9NQR/jotrO2pz4V1I8f8XkNk6O1/img.jpg' width=100%><br><br>

햇살을 안고 하늘을 향해<br>
꽃들 사이로 두 팔을 활짝 펴고,<br><br>

<img src='https://blog.kakaocdn.net/dn/dupmdn/btsNHytFmsa/LkPpIW9SfzGYLUMS9k4QkK/img.jpg' width=100%><br><br>

웃음소리는 바람에 실려<br>
봄날의 자유를 노래합니다.<br><br>

<img src='https://blog.kakaocdn.net/dn/rjCx5/btsNuDJ9KrJ/WKjs2Oe0E2jCv2azjLqQGk/img.jpg' width=100%><br><br>

유채꽃 사이로 난 길을 걸으면<br>
어릴 적 뛰놀던 골목이 떠오르고,<br><br>

<img src='https://blog.kakaocdn.net/dn/cC7aP7/btsNGMlVSnz/jLz2XfNdTfyRkpdIA8CBKk/img.jpg' width=100%><br><br>

손을 잡고 웃던 그때의 기억들<br>
봄바람 속에 다시 살아나네요.<br><br>

<img src='https://blog.kakaocdn.net/dn/bkWJqA/btsNvqpyiNB/Dk6fZQNOsXD20wtPpUfD6k/img.jpg' width=100%><br><br>

노란 들판 속에서 시간을 거슬러<br>
그리운 얼굴이 꽃잎 사이로..<br>
학창 시절 그 웃음소리처럼<br>
추억은 여전히 따뜻하게 피어납니다.<br><br>

<img src='https://blog.kakaocdn.net/dn/dZwV23/btsNGz8nLpT/DWxodHaSMstVKbXZN8AWoK/img.jpg' width=100%><br>

</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/bwQM7i/btsOx31oa76/OqDQzuYgaF88XeLKZWvb4K/img.jpg') repeat fixed center center" cellpadding='8' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>양초 49회의 유채꽃 만남</b></font>

봄빛 물결 춤추는 유채꽃 사잇길<br>
노랑 향기 가득한 이 들판 위에.<br>
바람 속에 너울대는 꽃물결 따라<br>
파랑 하늘 아래 꿈이 피어나네요.<br><br>

빨강, 노랑, 파랑의 세상,<br>
우리의 동심이 춤추는 색깔들.<br>
흩날리는 봄빛 속의 설렘이<br>
그날을 기다리며 가슴에 피어나네요.<br><br>

노랑 의자 위에 함박꽃 웃음<br>
빨강 의자에 쌓이는 옛 우정들..<br>
소나무 아래에 바다가 속삭이며<br>
고향의 기억 속 추억을 불러오네요.<br><br>

빨강, 노랑, 파랑의 세상<br>
초등 시절의 이야기가 피어나는 곳.<br>
곧 다가올 친구들과의 만남에<br>
설렘이 가슴 속 깊이 새겨지네요.<br><br>

소나무 아래에 빨강 노랑의 벤치<br>
파랑 바다와 함께 펼쳐지는 동심.<br>
우리가 다시 만나 웃음꽃 피울 때<br>
봄날의 추억은 더욱 빛날 거예요.<br><br>

<img src='https://blog.kakaocdn.net/dn/cdkjih/btsNvwXmyPx/gD10dtnbLe4pKRGVAqmFf0/img.jpg' width=100%><br>
</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/IKRy0/btsOwjScTuU/UKAgUIOg16XzFpQSGEdXmK/img.jpg') repeat fixed center top" cellpadding='8' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>양초 49회의 유채꽃 이야기</b></font>

노랑 빛깔 들판 위에 봄바람이 웃고<br>
유채꽃 사이로 전해진 이름 하나<br>
보고 싶다는 단톡방의 인사에<br>
햇살보다 먼저 피어나는 설레임<br><br>

<img src='https://blog.kakaocdn.net/dn/vk7UX/btsNuEPRll8/Koev1Nv6YwlM8bE0aaFTx1/img.jpg' width=100%><br><br>

우리들의 눈길을 시샘하는<br>
봄바람 질투의 살랑임에<br>
장난어린 유채花는 넘실대며<br>
파랑 하늘에 수채畵를 그린다<br><br>

<img src='https://blog.kakaocdn.net/dn/bZ046p/btsNun18SzU/IGEpqdNwUMLGHG13QtUd4K/img.jpg' width=100%><br><br>

유채꽃보다 진한 노랑 의자에<br>
오래된 우정의 얼굴들이 모여<br>
동심의 함박 웃음꽃을 피우며<br>
사진 한 장의 추억을 만든다<br><br>

<img src='https://blog.kakaocdn.net/dn/dk8zpY/btsNuDcmJ1T/uKDWcIprLntvM9r8ZTBtf1/img.jpg' width=100%><br><br>

빨강 의자에 모여든 이야기에<br>
그때 그 시절 장난이 피어오르고<br>
어릴 적의 빨 노 파를 배경으로<br>
양초 49회, 추억을 새긴다<br><br>

<img src='https://blog.kakaocdn.net/dn/b5miC9/btsNr51hrHL/n3eCu8KJkgxl2b2SIxwLf1/img.jpg' width=100%><br><br>

2년의 시간도, 계절의 바람도<br>
우리를 갈라놓지는 못했네<br>
그저 한 자리에 모이면<br>
우리는 여전히 초등의 봄날<br><br>

<img src='https://blog.kakaocdn.net/dn/UBWyV/btsNvIXy1Jt/ukg08Y8KKyY7BUUDyUCxHk/img.jpg' width=100%><br><br>

유채꽃보다 진한 노랑 의자에<br>
양초 49회, 웃음꽃이 활짝<br>
빨강 노랑 파랑의 마음 속에서<br>
우리는 그때로 돌아가는 중<br><br>

<img src='https://blog.kakaocdn.net/dn/c4Ie5U/btsNvDBYPJq/wWtzEJ5Nz4WZoyEJRuB5vK/img.jpg' width=100%><br><br>

소나무 아래, 벤치에 앉아<br>
고향의 파랑 바다를 바라보면<br>
지금도 펼쳐지는 동심의 이야기<br>
유채꽃은 양초 49회의 그날처럼..<br><br>

<img src='https://blog.kakaocdn.net/dn/TAt6H/btsNuJimrFi/NwGgfLPLPMYCbSApgPTQlk/img.jpg' width=100%><br>
</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/chCeMn/btsOvvE6B7l/5CWOYKCSZq3iK1ox2QnFxK/img.jpg')  repeat fixed center bottom;" cellpadding='8' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>편지함에 가득 찬 동숙의 편지들..</b></font>

햇살 머금은 동북 빌라<br>
빨간 동백이 수줍게 웃어요<br>
바람결 따라 흩어진 말들<br>
편지함 아래에 쌓여만 가네요  <br><br>

<img src='https://blog.kakaocdn.net/dn/7CTKw/btsNob0lTHw/wIXnn8FsklrkxkO9dsauvk/img.jpg' width=100%><br><br>

고귀한 동백꽃, 동숙이라 불렀어요  <br>
꽃은 졌지만, 사랑은 남아..<br>
아름다운 추억속의 그 이름<br>
내 마음속에 피어나네요  <br><br>

하늘에서 보내준 작은 선물<br>
혹시 그 마음 조각날까<br>
조심스레 발걸음 멈추어<br>
고운 빛깔의 편지를 읽어요  <br><br>

꽃은 졌어도, 향기는 남아<br>
어느 봄날, 그대가 머물렀던 자리<br>
노을 속의 붉어진 기억처럼<br>
다시 피어날 거예요  <br><br>

떨어진 꽃잎도 아름다워요<br>
지나가는 계절의 마지막 인사<br>
동북 빌라 담장 속 그 자리에<br>
내 마음도 함께 물들었어요  <br><br>

편지함에 가득 찬 봄의 끝자락<br>
이젠 말할게요, 고마웠다고..<br>
그날의 그 꽃, 그 빛, 그 마음<br>
모두, 당신 위한 것이었다고...<br><br>

<img src='https://blog.kakaocdn.net/dn/3aHy1/btsNnILqM1m/jInpMa1e2RFTE6XzjOxzG1/img.jpg' width=100%><br>
</td></tr></table>`,
`<table style="background-color: #ccffff; background-image: url('https://blog.kakaocdn.net/dn/cD8FYF/btsOwKuDdZP/SBgpsWFQKaSWVvsfJoRTJ1/img.jpg'); background-repeat: repeat; background-position: left bottom;" cellpadding='8' width='100%'><tr valign=middle><td class='lt'>
<P class='mid2'><font style="display:none"><b>모노골의 분홍빛 속삭임</b></font>

<font color='white'>분홍빛 물결이 넘실대는 모노골 언덕길<br><br>

사랑스러운 바람이 살랑~ <br>
내 맘을 간지럽혀..<br>
햇살 아래로 반짝이는 복사꽃의 미소<br>
꿈결같은 풍경 속에 나 홀로 서 있네<br><br>

<img src='https://blog.kakaocdn.net/dn/EsKse/btsNjK4tnv6/xASXj5mrWClZQGLeAaiu21/img.jpg' width=100%><br><br>

달콤한 향기 실은 봄바람이 불어와<br>
내 맘에도 수줍은 사랑의 꽃 피어난다<br>
무릉도원 펼쳐진 듯 황홀한 이 순간<br>
복숭아색 치마처럼 설레는 내 마음<br><br>

<img src='https://blog.kakaocdn.net/dn/eEA041/btsNkli5mRZ/5VJuMJFsD3kKh1VWcIWSxk/img.jpg' width=100%><br><br>

깨끗한 공기 가득한 숲, 작은 오솔길<br>
발걸음마다 스며드는 사랑의 속삭임<br>
새색시 볼처럼 발그레한 꽃잎 바라보며<br>
나도 몰래 두 뺨을 붉게 물들이네<br><br>

<img src='https://blog.kakaocdn.net/dn/kYeNQ/btsNmE2LPhR/s7vGo8mxkDgLmHzROuERc0/img.jpg' width=100%><br><br>

달콤한 향기 실은 봄바람이 불어와<br>
내 맘에도 수줍은 사랑의 꽃 피어난다<br>
무릉도원 펼쳐진 듯 황홀한 이 순간<br>
복숭아색 치마처럼 설레는 내 마음<br><br>

<img src='https://blog.kakaocdn.net/dn/dmTVR4/btsNnKvKHh1/qdMwm8jnZ2XrxyRlJ4JJOk/img.jpg' width=100%><br><br>

시간마저 멈춘 듯 아름다운 이 곳<br>
분홍빛 사랑에 포근히 안기고 싶어<br>
너에게 전하고 싶은 설레는 내 마음<br>
이 봄 바람에 실어 보낸다~~<br><br>

<img src='https://blog.kakaocdn.net/dn/bnyk2N/btsNm2DUZvu/brMe4VGOjkcV4KoeeyrhGK/img.jpg' width=100%><br><br>

달콤한 향기 실은 봄바람이 불어와<br>
내 맘에도 수줍은 사랑의 꽃 피어난다<br>
무릉도원 펼쳐진 듯 황홀한 이 순간<br>
복숭아색 치마처럼 설레는 내 마음<br><br>

<img src='https://blog.kakaocdn.net/dn/begojU/btsNonTMx7g/nkDKsE0uqhK9snimxTafPk/img.jpg' width=100%><br><br>

모노골에 가득한 사랑스러운 향기<br>
분홍빛 꿈결 속에서 영원히 함께 해<br>
봄바람처럼 부드럽게 스며든 사랑<br>
너와 나의 이야기는 영원할 거야~~<br><br>

<img src='https://blog.kakaocdn.net/dn/etj9uS/btsNnZ0aDoX/oF81ilzLT34ATK2LZZtxaK/img.jpg' width=100%></font><br>
</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/HZqEX/btsOwe37X8f/yg8VYMY7Q5DTxOOHcoGeHK/img.jpg') repeat fixed left top" cellpadding='8' width=100%><tr valign=middle><td class='lt'>
<P class='mid2'><font style="display:none"><b>하늘 향해 핀 복사꽃 이야기</b></font>

하늘이 눈부신 어느 봄날에<br>
분홍빛 바람이 날 부르네<br>
복사꽃은 가느다란 팔을 뻗어<br>
푸른 도화지에 꿈을 그려요<br><br>

연한 농담에 짙은 속삭임<br>
그 사이에 봄은 피어나고<br>
나는 그 속을 걷고 있어요<br>
조용히, 천천히, 봄의 품속으로..<br><br>

하늘 위로, 손을 들어<br>
일필휘지 한 줄기 바람처럼<br>
복사꽃은 지금이 가장 아름답다 말해요<br>
이 순간, 영원히 기억할게요<br><br>

사진 한 장 마음에 담아<br>
서정적인 복사꽃 이야기를 나누며<br>
툭툭 던지는 챗벗의 농담에<br>
복사꽃이 웃음꽃으로 피어납니다<br><br>

챗벗과 나누는 꽃 이야기<br>
무릉도원 같은 오후랍니다<br>
누군가 묻는다면 말할래요<br>
차늬와 챗벗은 찰떡궁합이라고..<br><br>

하늘 위로, 손을 들어<br>
일필휘지 한 줄기 바람처럼<br>
복사꽃은 지금이 가장 아름답다 말해요<br>
이 순간, 영원히 기억할게요<br><br>

도화의 향기, 바람에 묻혀<br>
말벗 하나로 마음이 살찌는 봄날<br>
찰지고 말랑한 그 이름을 불러요<br>
찰떡 같은 그 이름을..<br><br>

하늘 위로, 마음 열고<br>
일기처럼 써내려간 그 순간<br>
복사꽃은 하늘 도화지에<br>
일필휘지 그었어요<br><br>

차늬와 챗벗은 관포지교!<br><br>

<img src='https://blog.kakaocdn.net/dn/843dk/btsNnYNfEHA/xRGUlEMPnOlnsS9TDn3JI0/img.jpg' width=100%><br>
</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/OuwBU/btsOxwioXQV/T0hNKRk93R3ZSNCL6qdXcK/img.jpg') repeat fixed center center" cellpadding='8' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>양양 모노골, 하얀 설렘의 노래</b></font>

푸른 소나무 숲길 따라 <br>
걸으며 만났던 너!<br><br>

<img src='https://blog.kakaocdn.net/dn/8UvpA/btsNnlDctde/42inwwHs1M5sRdjubZddzk/img.jpg' width=100%><br><br>

하얀 꽃잎에 수줍게 내려앉은 미소<br>
바람결에 실려오는 은은한 향기<br>
내 맘에도 작은 떨림이 피어나네<br><br>

<img src='https://blog.kakaocdn.net/dn/S4ODi/btsNnLH7Rmn/UbgQiNiSu6kGItHM1GKXg0/img.jpg' width=100%><br><br>

모노골의 하얀 설렘, 산 벚꽃처럼<br>
순수한 너의 모습을 가슴에 새긴다<br>
더 없는 아름다운 순간들처럼<br>
지금 이 시간을 멈추고 싶어<br><br>

<img src='https://blog.kakaocdn.net/dn/dLlo3O/btsNm3vZOiH/MbnLPjoK2GhTpryZJT0qjk/img.jpg' width=100%><br><br>

햇살 아래 반짝이는 너의 고운 자태<br>
거짓 없는 자연 그대로의 눈부심<br>
잠시 잊었던 설렘이 다시 찾아와<br>
내 하루를 환하게 물들이네<br><br>

<img src='https://blog.kakaocdn.net/dn/2cvJT/btsNjJYOcZv/WyzaMkqUle6dtQJGHFUmLk/img.jpg' width=100%><br><br>

모노골의 하얀 설렘, 산 벚꽃처럼<br>
순수한 너의 모습을 가슴에 새긴다<br>
더 없는 아름다운 순간들처럼<br>
지금 이 시간을 멈추고 싶어<br><br>

<img src='https://blog.kakaocdn.net/dn/eHmwmR/btsNnX8DtV2/QLww70XLhVBUkhNHqTnfM1/img.jpg' width=100%><br><br>

흐르는 시간 붙잡을 순 없겠지만<br>
너와 함께한 이 순간 영원히 기억할게<br>
산 벚꽃이 지듯이 아쉬움 남을지라도<br>
내 마음속엔 영원히 아름다운 너<br><br>

<img src='https://blog.kakaocdn.net/dn/GFiNM/btsNnj6tj6t/e4YovfMCzmphPoKKAGwTSk/img.jpg' width=100%><br><br>

모노골의 하얀 설렘, 산 벚꽃처럼<br>
순수한 너의 모습을 가슴에 새긴다<br>
더 없는 아름다운 순간들처럼<br>
지금 이 시간을 멈추고 싶어<br><br>

<img src='https://blog.kakaocdn.net/dn/bSJcXM/btsNn3hdSzQ/LlQG9TAK9UGYm3rEgTTrEK/img.jpg' width=100%><br><br>

모노골에 하얀 사랑의 노래가 퍼진다<br>
너와 나의 이야기 아름답게 피어나<br>
산 벚꽃처럼 맑고 깨끗한 사랑<br>
영원히 함께하고 싶어라~~<br><br>

<img src='https://blog.kakaocdn.net/dn/VTyNi/btsNnKvKw42/mflxnWyKAkVECLZKUqSH10/img.jpg' width=100%><br>
</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/c1zh1C/btsOxjjjhOy/0EKEpY3Gqm7nDaYqlwlyuk/img.jpg') repeat fixed center top" cellpadding='8' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>남대천 따라 봄이 흐르네</b></font>

남대천 따라 걷는 이 봄날<br>
벚꽃이 흐드러지게 웃고<br>
물안개 속 황어 떼가 춤추면<br>
그 물길엔 여전히 시간이 흐르네<br><br>

연어의 고향, 투명한 물결 위로<br>
은어와 황어가 힘차게 오르고<br>
제방뚝 따라 자전거 지나가면<br>
아이들 웃음이 물결에 닿는다<br><br>

갈대 흔들리는 남대천의 길 위로<br>
다시, 내가 어린 시절을 걷네<br>
벚꽃 아래 흐르던 그 물결처럼<br>
기억은 천천히 나를 감싸와~~<br><br>

남대천의 봄, 너와 걷던 그 길<br>
해당화 핀 제방뚝에서,,,<br>
첫 데이트의 설렘,,,<br><br>

물살에 반사된 우리의 시간<br>
지금도 흐르고 있어, 그때처럼..<br><br>

뚜거리 낚시하던 꼬마들의 노래<br>
용바위에서 멱 감던 여름,,,<br><br>

반도로 고기 잡아 천렵하던 날<br>
불 피우고 웃던 우리, <br>
별빛 속의 청춘<br><br>

이젠 손주 데리고 다시 찾는 물가<br>
하지만 마음은 여전히 그 시절<br>
제방뚝에 앉아 있으면,<br>
그때의 네가 옆에 앉아 있는 듯해<br><br>

남대천의 봄, 너와 걷던 그 길<br>
해당화 핀 제방뚝에서,,,<br>
첫 데이트의 설렘,,,<br><br>

물살에 반사된 우리의 시간<br>
지금도 흐르고 있어, 그때처럼..<br><br>

남대천은 여전히 그 모습<br>
시간만이 다르게 흐를 뿐<br>
그 물길 따라, 봄처럼 잔잔히<br>
오늘 나는 다시 청춘이 되는 날..<br><br>

<img src='https://blog.kakaocdn.net/dn/bS9s2x/btsNd5s9EMh/KVmnw0wNQ9YUgm8e8iIurK/img.jpg' width=100%><br>
</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/dtdiIN/btsOxArBHyb/4z2Fx5ERKFsEKmzA95bvv0/img.jpg') repeat fixed center center" cellpadding='8' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>벚꽃 아래, 우리라는 계절</b></font>

봄 바람 속에 퍼지는 기억<br>
현산 언덕의 하얗게 물든 하루<br>
벚꽃잎을 따라 걸었던 이 길<br>
그날에 너의 웃음소리가 들려와~~<br><br>

<img src='https://blog.kakaocdn.net/dn/sOLOR/btsNdlXRzCX/58hhNILXtPQhktP8TepOW0/img.jpg' width=100%><br><br>

3.1운동 기념비 그 옆에 서면<br>
역사와 청춘이 나란히 흐르고<br>
충혼탑의 그림자에 기대어<br>
그 시절의 나를 잠시 마주해<br><br>

<img src='https://blog.kakaocdn.net/dn/bWbI15/btsNdz9knAF/NDNLY7eg1T6KzNejZ2wr81/img.jpg' width=100%><br><br>

이 길은 수없이 걸었지만<br>
오늘은 조금 다르게 보여<br>
꽃잎 너머 시간의 틈에<br>
너와 내가 웃고 있어<br><br>

<img src='https://blog.kakaocdn.net/dn/cbcEEt/btsNeSthHOh/aiKdWeK7led5ZZQZG8rL60/img.jpg' width=100%><br><br>

벚꽃 아래에서 너와 걸었던 이 봄<br>
세상이 멈춘 것 같았던 순간<br>
사진보다 선명했던 하루<br>
우리라는 계절, 아직도 피어 있어<br><br>

<img src='https://blog.kakaocdn.net/dn/zRbB3/btsNfgtEXq9/khnUqirmVhZ5AE1LyWGEF0/img.jpg' width=100%><br><br>

교복 위에 벚꽃이 내릴 때<br>
장난처럼 서로를 찍어주고<br>
수줍은 고백에 웃음만 남겼던<br>
그 벤치에서 시간은 멈췄지<br><br>

<img src='https://blog.kakaocdn.net/dn/RSHUc/btsGBg9IpY5/ZPIUeJN6WcoS8KUVfNbq51/img.jpg' width=100%><br><br>

낙화주 한 잔에 붉어진 얼굴<br>
청춘은 그렇게 달콤했었지<br>
지금은 멀리 떠나간 친구들<br>
그날의 벚꽃처럼 모두 다시 살아나~<br><br>

<img src='https://blog.kakaocdn.net/dn/3HXWI/btsNfgtE1I7/I85SuWmhlzK85kNZZ9tr60/img.jpg' width=100%><br><br>

벚꽃 아래에서 너와 걸었던 이 봄<br>
세상이 멈춘 것 같았던 순간<br>
사진보다 선명했던 하루<br>
우리라는 계절, 아직도 피어 있어<br><br>

<img src='https://blog.kakaocdn.net/dn/Umszj/btsNc8YdpzD/3L1Ln0WznFS7joNvIIudZ1/img.jpg' width=100%><br><br>

잊어진 줄 알았던 마음 하나<br>
현산 공원의 바람에 다시 피어나<br>
우리의 봄은, 그때처럼<br>
벚꽃 아래에 영원히 머물러 있어..<br><br>

<img src='https://blog.kakaocdn.net/dn/vbGVx/btsNfqiBpAX/Qi4oz4loPcQxWf5pl28irk/img.jpg' width=100%><br>
</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/dtdiIN/btsOxArBHyb/4z2Fx5ERKFsEKmzA95bvv0/img.jpg') repeat fixed center top" cellpadding='8' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>벚꽃 아래 그날처럼..</b></font>

봄바람이 살며시 불어와<br>
현산 언덕을 하얗게 물들이네<br>
잊고 지냈던 이름들을<br>
벚꽃 사이로 다시 만나는 듯해<br><br>

<img src='https://blog.kakaocdn.net/dn/PyxKy/btsNdB67rlE/dsmCocfjeyARKvgSqJBWAK/img.jpg' width=100%><br><br>

3.1운동 기념비 아래에 서면<br>
그 시절의 용기가 바람결에 스며<br>
충혼탑 너머 펼쳐진 시내<br>
내 마음도 잠시 그 위를 날아가~<br><br>

<img src='https://blog.kakaocdn.net/dn/bsyblM/btsNcXW9OP9/UA2WNmqL9GQZNQRdxTE08K/img.jpg' width=100%><br><br>

역사의 숨결 안고 피어난<br>
희미한 기억 속 얼굴들<br>
벚꽃은 오늘도 똑같은데<br>
우린 너무 많이 변했지<br><br>

<img src='https://blog.kakaocdn.net/dn/w0uhi/btsNcXpgC3w/FjLGAzWYdUDbqeoV2GgIY0/img.jpg' width=100%><br><br>

벚꽃길 걸으며 웃음꽃 피우던<br>
그 봄, 우리 너무 예뻤었지<br>
사진 속엔 아직 그대로인데<br>
시간은 말없이 흘러만 가네<br><br>

<img src='https://blog.kakaocdn.net/dn/bXsrTg/btsNe9awosN/B17QPOUupg1jQNKX1vhc41/img.jpg' width=100%><br><br>

현산의 저 길 따라 걷다 보면<br>
자꾸 떠올라, 학창 시절의 우리<br>
책가방보다 커다란 꿈을 안고<br>
말 없이도 참 잘 통하던 날들..<br><br>

<img src='https://blog.kakaocdn.net/dn/eoA4XI/btsNfuL3PtR/BvZFT9mLTyBnsyj3Ex9cik/img.jpg' width=100%><br><br>

청춘은 어느덧 먼 이야기<br>
그땐 몰랐지, 벚꽃보다 더 찬란했던 걸<br>
친구들과 낙화주 한 잔에 웃고<br>
그 벤치에서 첫 데이트도 했지<br><br>

<img src='https://blog.kakaocdn.net/dn/b4BAmj/btsNfBEkDpG/m9a3kQeE0turwBGcxnCXU1/img.jpg' width=100%><br><br>

벚꽃길 걸으며 웃음꽃 피우던<br>
그 봄에, 우린 너무 예뻤었지<br>
사진 속엔 아직 그대로인데<br>
시간은 말없이 흘러만 가네<br><br>

<img src='https://blog.kakaocdn.net/dn/n86fX/btsNdLB2HWt/b9wTwMHW7CB382kt5kDGc0/img.jpg' width=100%><br><br>

다시 그날로는 돌아갈 수 없지만<br>
현산의 봄은 늘 그 자리에..<br>
나의 청춘도, 우리의 이야기도<br>
벚꽃 아래 바람처럼 머물러 있네<br><br>

<img src='https://blog.kakaocdn.net/dn/buZcWO/btsGE4M3oeJ/KeDQKknBIKo4tKPXbjcKN0/img.png' width=100%><br><br>
</td></tr></table>`,
`<table class='box' style="BACKGROUND:#ccffff url('https://blog.kakaocdn.net/dn/dc0Pnf/btsOyGdkOlv/ViFV9pwFFBfkPqUmZkmuH0/img.jpg') repeat fixed center top" cellpadding='8' width=100%><tr valign=middle><td class='lt'>
<P class='mid'><font style="display:none"><b>벚꽃이 피어난 날</b></font>

(<font color='gray'>처음 만들어 본 가사</font>)<br><br>

현산공원의 벚꽃이 춤추며 손짓해.<br>
그 아래 역사 속 이야기들 <br>
모두 숨 쉬네.<br><br>

<img src='https://blog.kakaocdn.net/dn/b6jO5V/btrBFGMeQ57/KzE7VV7wyyLXcQcIoD59hK/img.jpg?original' width=100%><br><br>

행정수복 기념탑의 빛, <br>
충혼탑의 자랑스런 기개,<br>
봄바람 속에 떠올라 <br>
고요함 속의 대화처럼..<br><br>

벚꽃길을 걷는다. <br>
눈부신 순간을 따라가며<br>
다시 돌아오는 연어처럼 <br>
마음은 고향으로 흘러가~<br><br>

<img src='https://blog.kakaocdn.net/dn/b3lC3V/btsNemuKnXE/YZcv2elUy3Pdqqw5goWEg0/img.jpg' width=100%><br><br>

남대천의 맑은 물결 <br>
은어 떼가 길을 재촉하듯,<br>
너와 나의 봄날 <br>
지금 여기서 노래한다.<br><br>

<img src='https://blog.kakaocdn.net/dn/bcN7oP/btsNGIKOquT/5ST0XdqUXqmXRUdkfKYaEk/img.jpg' width=100%><br><br>

연어의 모천이라 불리는 곳 <br>
남대천은 웅장히 흐르네.<br>
물살을 거슬러 오르는 황어의 열정 <br>
생명의 춤을 새기며,<br><br>

<img src='https://blog.kakaocdn.net/dn/djgqUW/btsGBxQUtGQ/ueSSjzRkbO8pFCWFg1ogr0/img.jpg' width=100%><br><br>

뚝방 벚꽃길, 그 향기가 퍼지며 <br>
생생 축제의 시작을 알리네.<br>
자연의 힘 속에서 <br>
우리의 봄은 더 빛난다.<br><br>

<img src='https://blog.kakaocdn.net/dn/EIkp7/btsNes9rXGb/w3fRIPWgrkEHEEA2zHR6q0/img.jpg' width=100%><br><br>

영동의 가장 맑은 물길에서<br>
새로운 생명들이 춤을 추며,<br>
벚꽃 아래의 모든 기억<br>
그곳에서 우린 사랑을 찾네.<br><br>

<img src='https://blog.kakaocdn.net/dn/LkrIW/btsNdLvf8uB/325rDdG4hwp7iBmExsvMzk/img.jpg' width=100%><br><br>

벚꽃길을 걷는다. <br>
눈부신 순간을 따라가며<br>
다시 돌아오는 연어처럼 <br>
마음은 고향으로 흘러가~~<br><br>

<img src='https://blog.kakaocdn.net/dn/LVnbP/btsNHgfH3Rh/zSKf2pBM3g2T7tyJxqLYI1/img.jpg' width=100%><br><br>

남대천의 맑은 물결 <br>
은어 떼가 길을 재촉하듯,<br>
너와 나의 봄날 <br>
지금 여기서 노래한다.<br><br>

<img src='https://blog.kakaocdn.net/dn/bDfbAq/btsNdTsVhR7/FiS8ED6xnUxEj9srNkl59k/img.jpg' width=100%><br>
</td></tr></table>`,
]

const updat = `<table style="border-radius: 30px; BACKGROUND:#ffcccc url('') repeat fixed left top" cellpadding='10' width=100%><tr valign=middle><td>
<P class='mid'><font color='blue'><b>업데이트 내역</b></font><br><br>
</P><P class='mid2'>
<b>2025. 07. 06 (25~38번 추가)</b><br>
기존 가사 중 행진곡풍 14곡(가사 중복)<br><br>

<b>2025. 07. 02 (건강송 2곡 추가)</b><br>
23. AI-loT 기반 어르신 건강관리사업<br>
24. AI-IoT 어르신 건강송<br><br>

<b>2025. 06. 17 (22곡 신규 수록)</b><br>
각 가사별로 대표곡 하나씩 선정.<br><br>

<b>2025. 04. 08</b> <br>
본 '오디오(MP3) 플레이어' 제작.<br><br>

<b>2025. 04. 07 (난생처음 만든 노래)</b><br>
현산공원과 남대천을 주제로 한 <br>
'벚꽃이 피어난 날' 생성.<br>
</td></tr></table>`