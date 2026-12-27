// 파닉스: [이름, 영어 이름, "패턴|소리|단어 그림 뜻|단어 그림 뜻", ...]  [ ]=빨간 모음, *=같은 글자의 두 번째 소리
const PH=[
["단모음","Short Vowels","a|애|c[a]t 🐱 고양이|m[a]p 🗺️ 지도","e|에|b[e]d 🛏️ 침대|p[e]n 🖊️ 펜","i|이|p[i]g 🐷 돼지|s[i]t 🪑 앉다","o|아|d[o]g 🐶 개|h[o]t 🔥 뜨거운","u|어|c[u]p 🥤 컵|s[u]n ☀️ 해"],
["장모음","Magic e","a_e|에이|c[a]k[e] 🍰 케이크|g[a]m[e] 🎮 게임","e_e|이-|P[e]t[e] 👦 피트(이름)|th[e]s[e] 👇 이것들","i_e|아이|b[i]k[e] 🚲 자전거|k[i]t[e] 🪁 연","o_e|오-|h[o]m[e] 🏠 집|r[o]s[e] 🌹 장미","u_e|유-/ /우-|c[u]b[e] 🧊 정육면체|fl[u]t[e] 🎶 플루트"],
["모음팀","Vowel Teams","ai|에이|r[ai]n 🌧️ 비|t[ai]l 🐕 꼬리","ay|에이|d[ay] 🌞 낮, 날|pl[ay] ⚽ 놀다","ea|이-|s[ea] 🌊 바다|[ea]t 🍽️ 먹다","ee|이-|tr[ee] 🌳 나무|b[ee] 🐝 벌","ie|아이|p[ie] 🥧 파이|t[ie] 👔 넥타이","oa|오-|b[oa]t ⛵ 배|r[oa]d 🛣️ 길","oe|오-|t[oe] 🦶 발가락|g[oe]s 🚶 가다(he, she)","ue|유-/ /우-|c[ue] 🎬 신호|gl[ue] 🧴 풀","ui|우-|fr[ui]t 🍎 과일|s[ui]t 🤵 정장"],
["이중모음","Diphthongs","oi|오이|c[oi]n 🪙 동전|[oi]l 🛢️ 기름","oy|오이|b[oy] 👦 소년|t[oy] 🧸 장난감","oo|우-|m[oo]n 🌙 달|f[oo]d 🍱 음식","oo|우|b[oo*]k 📖 책|l[oo*]k 👀 보다","ou|아우|h[ou]se 🏡 집|[ou]t 🚪 밖으로","ow|아우|c[ow] 🐄 암소|n[ow] 🕐 지금","au|어-|s[au]ce 🥫 소스|P[au]l 🧑 폴(이름)","aw|어-|s[aw] 🪚 톱|dr[aw] ✏️ 그리다","ew|유-/ /우-|f[ew] 🤏 거의 없는|n[ew] ✨ 새로운","ow|오-|sn[ow*] ❄️ 눈|sl[ow*] 🐢 느린"],
["R통제 ①","R-Controlled","ar|알r|c[ar] 🚗 자동차|st[ar] ⭐ 별","er|얼r|h[er] 👩 그녀의|teach[er] 🧑‍🏫 선생님","ir|얼r|b[ir]d 🐦 새|g[ir]l 👧 소녀","ur|얼r|n[ur]se 🧑‍⚕️ 간호사|t[ur]tle 🐢 거북","or|올r|c[or]n 🌽 옥수수|f[or]k 🍴 포크"],
["R통제 ②","R-Controlled","air|에얼r|ch[air] 🪑 의자|h[air] 💇 머리카락","are|에얼r|c[are] 🤲 돌봄|sh[are] 🤝 나누다","ear|이얼r|n[ear] 📍 가까운|y[ear] 📅 해, 년","ear|에얼r|b[ear*] 🐻 곰|p[ear*] 🍐 배(과일)","eer|이얼r|d[eer] 🦌 사슴|ch[eer] 📣 응원하다","ire|아이얼r|f[ire] 🔥 불|t[ire] 🛞 타이어","ore|오얼r|m[ore] ➕ 더 많은|st[ore] 🏪 가게","ure|유얼r|p[ure] 💧 순수한|c[ure] 💊 치료하다"],
["Y 모음","Y as a Vowel","y|아이|fl[y] 🪽 날다|cr[y] 😭 울다","y|이|bab[y*] 👶 아기|happ[y*] 😄 행복한","ey|이|k[ey] 🔑 열쇠|monk[ey] 🐒 원숭이"],
["-le 끝소리","Consonant -le","ble|블|ta[ble] 🍽️ 식탁|bub[ble] 🫧 거품","cle|클|cir[cle] ⭕ 동그라미|un[cle] 👨 삼촌","dle|들|can[dle] 🕯️ 양초|pud[dle] 💦 웅덩이","fle|f플|waf[fle] 🧇 와플|ri[fle] 🎯 소총","gle|글|jun[gle] 🌴 정글|ea[gle] 🦅 독수리","ple|플|ap[ple] 🍎 사과|pur[ple] 🟣 보라색","tle|틀|lit[tle] 🐥 작은|tur[tle] 🐢 거북","zle|z즐|puz[zle] 🧩 퍼즐|driz[zle] 🌦️ 이슬비"],
["특별 패턴","Special","igh|아이|n[igh]t 🌃 밤|l[igh]t 💡 빛","ild|아일드|ch[ild] 🧒 아이|w[ild] 🐯 야생의","ind|아인드|k[ind] 🤗 친절한|f[ind] 🔍 찾다","old|올-드|c[old] 🥶 추운|g[old] 🥇 금","ost|오-스트|m[ost] 💯 대부분의|p[ost] 📮 우편","all|얼(올)|b[all] ⚾ 공|t[all] 🦒 키가 큰","alk|어(오)-크|w[alk] 🚶 걷다|t[alk] 💬 말하다"],
["불규칙","Irregular","ought|어(오)-트|b[ought] 🛍️ 샀다|th[ought] 💭 생각했다","aught|어(오)-트|t[aught] 🧑‍🏫 가르쳤다|d[aught]er 👧 딸","ea|에|h[ea*]d 🙂 머리|br[ea*]d 🍞 빵","ou|우-|s[ou*]p 🍲 수프|y[ou*] 🫵 너, 당신"],
["자음 짝 소리","Consonant Teams","sh|쉬|[sh]ip 🚢 큰 배|fi[sh] 🐟 물고기","ch|취|[ch]ip 🍟 감자튀김|lun[ch] 🍱 점심","th|쓰(혀끝을 이 사이에)|[th]in 📄 얇은|ba[th] 🛁 목욕","th|드(혀끝을 이 사이에)|[th*]is 👇 이것|[th*]at 👉 저것","wh|우|[wh]en ⏰ 언제|[wh]at ❓ 무엇","ck|크|du[ck] 🦆 오리|so[ck] 🧦 양말","ng|응|ki[ng] 🤴 왕|so[ng] 🎵 노래","ph|f프|[ph]one 📱 전화기|[ph]oto 📷 사진"]
];
const OPP=`
🐘|b[i]g|큰|🐭|sm[all]|작은
🦒|t[all]|키가 큰|🐧|sh[or]t|키가 작은
🐍|l[o]ng|긴|🐛|sh[or]t|짧은
🔥|h[o]t|뜨거운|❄️|c[old]|차가운
🧣|warm|따뜻한|🍃|c[oo]l|시원한
🚀|f[a]st|빠른|🐢|sl[ow*]|느린
😄|happ[y*]|행복한|😢|s[a]d|슬픈
👴|[old]|나이 든|👶|young|어린
🏚️|[old]|오래된|🏠|n[ew]|새로운
🏋️|h[ea*]vy|무거운|🪶|l[igh]t|가벼운
🍱|full|배부른|🤤|hungr[y*]|배고픈
📖|open|열린|📕|cl[o]s[e]d|닫힌
⬆️|[u]p|위로|⬇️|d[ow]n|아래로
🚁|above|위에|🐟|bel[ow*]|아래에
👀|aw[a]k[e]|깨어 있는|😪|asl[ee]p|잠든
🌞|d[ay]|낮|🌃|n[igh]t|밤
☕|m[or]ning|아침|🌆|evening|저녁
🏖️|summ[er]|여름|⛄|wint[er]|겨울
💦|w[e]t|젖은|🏜️|dr[y]|마른
🧽|cl[ea]n|깨끗한|💩|d[ir]ty|더러운
💰|r[i]ch|부유한|🥺|poor|가난한
💪|str[o]ng|강한|🐥|w[ea]k|약한
📢|l[ou]d|시끄러운|🔇|quiet|조용한
🥥|h[ar]d|딱딱한|🧸|s[o]ft|부드러운
📚|th[i]ck|두꺼운|📄|th[i]n|얇은
🐷|f[a]t|뚱뚱한|🦩|th[i]n|마른
🛣️|w[i]d[e]|넓은|🚪|narr[ow*]|좁은
🐋|d[ee]p|깊은|🦆|shall[ow*]|얕은
🏔️|h[igh]|높은|🏕️|l[ow*]|낮은
🏡|n[ear]|가까운|🗻|f[ar]|먼
🐓|early|이른|⏰|l[a]t[e]|늦은
🥇|f[ir]st|첫 번째의|🏁|l[a]st|마지막의
🎬|beg[i]n|시작하다|🎉|f[i]nish|끝내다
🚦|st[ar]t|출발하다|🛑|st[o]p|멈추다
🙋|come|오다|🏃|go|가다
🛒|push|밀다|🧲|pull|당기다
🎁|give|주다|🤲|t[a]k[e]|가져가다
🛍️|buy|사다|🏷️|s[e]ll|팔다
🏆|w[i]n|이기다|😞|lose|지다
😂|laugh|웃다|😭|cr[y]|울다
🛏️|go to b[e]d|잠자리에 들다|🌅|get [u]p|일어나다
🪑|s[i]t|앉다|🕴️|st[a]nd|서다
🚶|w[alk]|걷다|🏃|r[u]n|뛰다
🔒|l[o]ck|잠그다|🔓|unl[o]ck|잠금을 풀다
❓|[a]sk|묻다|💬|answ[er]|대답하다
❤️|love|사랑하다|💔|h[a]t[e]|싫어하다
📝|rememb[er]|기억하다|🤷|forg[e]t|잊다
⚾|thr[ow*]|던지다|🧤|c[a]tch|잡다
📨|s[e]nd|보내다|📬|receive|받다
🚪|ent[er]|들어가다|🔚|ex[i]t|나가다
🛬|arr[i]v[e]|도착하다|🛫|l[ea]ve|떠나다
➕|[a]dd|더하다|➖|subtr[a]ct|빼다
📈|incr[ea]se|늘다|📉|decr[ea]se|줄다
🎈|r[i]s[e]|오르다|🍂|f[all]|떨어지다
⛵|fl[oa]t|뜨다|⚓|s[i]nk|가라앉다
🎩|app[ear]|나타나다|💨|disapp[ear]|사라지다
🏗️|build|짓다|💥|destr[oy]|파괴하다
🔍|f[ind]|찾다|🙈|h[i]d[e]|숨기다
📗|borr[ow*]|빌리다|🤝|l[e]nd|빌려주다
🍎|t[ea]ch|가르치다|✏️|learn|배우다
🆗|[ea]sy|쉬운|😵|d[i]fficult|어려운
✅|r[igh]t|옳은|❌|wr[o]ng|틀린
⭕|tr[ue]|진실의|✖️|false|거짓의
👯|s[a]m[e]|같은|🔀|d[i]fferent|다른
😇|g[oo*]d|착한|😈|b[a]d|나쁜
🤗|k[ind]|친절한|😠|m[ea]n|못된
🦁|br[a]v[e]|용감한|🙀|sc[are]d|겁먹은
🧠|sm[ar]t|똑똑한|🙃|f[oo]lish|어리석은
🐝|bus[y*]|바쁜|🛋️|fr[ee]|한가한
😩|t[ire]d|피곤한|⚡|energ[e]tic|활기찬
🤒|s[i]ck|아픈|🥦|h[ea*]lthy|건강한
🛡️|s[a]f[e]|안전한|⚠️|dangerous|위험한
🪙|ch[ea]p|싼|💎|exp[e]nsive|비싼
🍭|sw[ee]t|단|🍋|s[ou]r|신
🍕|delicious|맛있는|🤢|yuck[y*]|맛없는
🌸|beautiful|아름다운|👹|ugl[y*]|못생긴
🧘|calm|차분한|😡|angr[y*]|화난
🤡|funn[y*]|재미있는|😑|b[or]ing|지루한
🔆|br[igh]t|밝은|🌚|d[ar]k|어두운
🔪|sh[ar]p|날카로운|🥄|d[u]ll|무딘
🥚|sm[oo]th|매끄러운|🪵|rough|거친
📏|str[ai]ght|곧은|🌀|c[ur]ly|곱슬곱슬한
⚽|r[ou]nd|둥근|🟦|squ[are]|네모난
👖|l[oo]se|헐렁한|🩳|t[igh]t|꽉 끼는
👔|n[ea]t|단정한|🧦|mess[y*]|지저분한
🙇|pol[i]t[e]|예의 바른|😝|r[u]d[e]|무례한
✋|honest|정직한|🤥|dishonest|정직하지 않은
🐠|al[i]v[e]|살아 있는|💀|d[ea*]d|죽은
💍|real|진짜의|🎭|f[a]k[e]|가짜의
📜|p[a]st|과거|🔮|future|미래
🏛️|p[u]blic|공공의|🔐|private|개인의
🏠|ins[i]d[e]|안쪽|🌳|[ou]tside|바깥쪽
😀|front|앞|🔙|b[a]ck|뒤
⬅️|l[e]ft|왼쪽|➡️|r[igh]t|오른쪽
🔝|t[o]p|꼭대기|⏬|b[o]ttom|바닥
🧭|n[or]th|북쪽|🌴|s[ou]th|남쪽
🌅|[ea]st|동쪽|🌇|w[e]st|서쪽
📍|here|여기|🗺️|there|저기
♾️|alw[ay]s|항상|⛔|nev[er]|절대 ~않는
⏮️|bef[ore]|전에|⏭️|aft[er]|후에
🙆|y[e]s|네|🙅|no|아니요
👦|b[oy]|소년|👧|g[ir]l|소녀
👨|m[a]n|남자|👩|woman|여자
🤴|k[i]ng|왕|👸|qu[ee]n|여왕
🧔|fath[er]|아버지|👩‍🍼|moth[er]|어머니
🤵|h[u]sband|남편|👰|w[i]f[e]|아내
🫂|friend|친구|👿|enem[y*]|적
🧑‍🏫|teach[er]|선생님|🎒|student|학생
🩺|doctor|의사|🤕|patient|환자
👪|parent|부모|🧒|ch[ild]|아이
☀️|s[u]n|해|🌙|m[oo]n|달
☁️|sk[y]|하늘|🌍|earth|땅
🏝️|l[a]nd|육지|🌊|s[ea]|바다
🤯|pr[o]blem|문제|💡|solution|해결책
🌱|beg[i]nning|처음|🔚|[e]nd|끝
⚔️|war|전쟁|🕊️|p[ea]ce|평화
🎊|j[oy]|기쁨|😿|sorr[ow*]|슬픔
🎯|succ[e]ss|성공|💥|failure|실패
⚖️|truth|진실|🤥|l[ie]|거짓말
👼|angel|천사|😈|devil|악마
💡|t[ur]n on|켜다|🔌|t[ur]n off|끄다
🤏|p[i]ck up|줍다|👇|put d[ow]n|내려놓다
🧥|put on|입다|👚|t[a]k[e] off|벗다
✊|h[old]|잡다|🖐️|rel[ea]se|놓다
🚰|f[i]ll|채우다|🗑️|empt[y*]|비우다
🎓|p[a]ss|합격하다|📛|f[ai]l|떨어지다
👌|acc[e]pt|받아들이다|✋|ref[u]s[e]|거절하다
🤝|agr[ee]|동의하다|🙅|disagr[ee]|반대하다
🟢|all[ow]|허락하다|🔴|forb[i]d|금지하다
🗡️|att[a]ck|공격하다|🛡️|def[e]nd|방어하다
🐖|s[a]v[e]|저축하다|💸|sp[e]nd|쓰다
💵|earn|벌다|💳|p[ay]|지불하다
📣|sh[ou]t|소리치다|🤫|whisp[er]|속삭이다
🙂|sm[i]l[e]|미소 짓다|😣|fr[ow]n|찡그리다
👏|pr[ai]se|칭찬하다|🗯️|sc[old]|꾸짖다
🙌|j[oi]n|참여하다|🏳️|qu[i]t|그만두다
🧺|incl[u]d[e]|포함하다|🚫|excl[u]d[e]|제외하다
🚩|l[ea]d|이끌다|🐾|foll[ow*]|따르다
🎀|t[ie]|묶다|🧶|unt[ie]|풀다
👗|dr[e]ss|옷을 입다|🛁|undr[e]ss|옷을 벗다
🍇|many|많은|🍎|f[ew]|적은
🥞|m[ore]|더 많은|🍪|l[e]ss|더 적은
💯|[all]|모든|⚪|none|하나도 없는
🎂|wh[o]l[e]|전체의|🍰|p[ar]t|부분
☝️|s[i]ngle|하나의|✌️|double|두 배의
1️⃣|[o]dd|홀수의|2️⃣|even|짝수의
😀|p[o]sitive|긍정적인|😟|n[e]gative|부정적인
🥬|fr[e]sh|신선한|🍌|r[o]tten|썩은
🥩|r[aw]|날것의|🍖|c[oo*]ked|익힌
✨|s[i]mple|간단한|⚙️|c[o]mplex|복잡한
🌲|n[a]tural|자연의|🤖|artificial|인공의
🏺|ancient|고대의|🏙️|m[o]dern|현대의
🐦|c[o]mmon|흔한|🦄|r[are]|드문
⭐|famous|유명한|❔|unkn[ow*]n|알려지지 않은
❗|imp[or]tant|중요한|🪶|tr[i]vial|사소한
🧰|useful|유용한|🗑️|useless|쓸모없는
🦺|c[are]ful|조심스러운|🤦|c[are]less|부주의한
🐌|patient|참을성 있는|⌛|impatient|참을성 없는
🎁|generous|너그러운|🤑|gr[ee]dy|욕심 많은
😎|pr[ou]d|자랑스러운|😳|ash[a]m[e]d|부끄러운
🌈|h[o]p[e]ful|희망찬|🌧️|h[o]p[e]less|절망적인
🍀|luck[y*]|운 좋은|🐈‍⬛|unluck[y*]|운 나쁜
🦥|laz[y*]|게으른|🐜|d[i]ligent|부지런한
☺️|sh[y]|수줍은|🎤|[ou]tgoing|외향적인
😊|friendl[y*]|다정한|😒|unfriendl[y*]|쌀쌀맞은
⚖️|f[air]|공평한|😤|unf[air]|불공평한
🦉|w[i]s[e]|현명한|🤪|sill[y*]|바보 같은
🐑|g[e]ntle|온순한|🐺|fierce|사나운
🐕|t[a]m[e]|길들여진|🐅|w[ild]|야생의
🌤️|sunn[y*]|맑은|☔|r[ai]ny|비 오는
🌫️|fogg[y*]|안개 낀|🔭|cl[ear]|맑게 갠
⛈️|st[or]my|폭풍우 치는|🏞️|p[ea]ceful|평온한
🥶|fr[ee]zing|꽁꽁 언|♨️|b[oi]ling|펄펄 끓는
🧊|s[o]lid|고체|💧|l[i]quid|액체
🎨|colorful|화려한|⬜|pl[ai]n|수수한
👁️|v[i]sible|보이는|👻|inv[i]sible|안 보이는
🍯|st[i]cky|끈적한|🧼|sl[i]ppery|미끄러운
🎪|cr[ow]ded|붐비는|🏟️|empt[y*]|텅 빈
🔼|upst[air]s|위층|🔽|downst[air]s|아래층
🌉|over|위로 넘어|🚇|und[er]|아래에
📥|into|안으로|📤|[ou]t of|밖으로
🎯|toward|~쪽으로|🏃‍♀️|aw[ay]|멀리
👨‍👩‍👧|togeth[er]|함께|🧍|al[o]n[e]|혼자
🌐|everyth[i]ng|모든 것|🕳️|noth[i]ng|아무것도
👥|everyone|모두|🚷|no one|아무도
🔁|often|자주|⏸️|s[e]ldom|좀처럼 ~않는
⏱️|s[oo]n|곧|🕰️|lat[er]|나중에
⏪|yesterd[ay]|어제|⏩|tomorr[ow*]|내일
🔰|beginn[er]|초보자|🥋|[e]xpert|전문가
🏅|v[i]ctory|승리|🏳️|def[ea]t|패배
🦸|hero|영웅|🦹|v[i]llain|악당
🏆|reward|보상|⛓️|p[u]nishment|벌
🗂️|[or]der|질서|🌪️|chaos|혼란
🚢|imp[or]t|수입|✈️|exp[or]t|수출
🌄|sunr[i]s[e]|해돋이|🌇|suns[e]t|해넘이
🌷|spr[i]ng|봄|🍁|autumn|가을
✖️|multiply|곱하다|➗|div[i]d[e]|나누다
😃|hello|안녕(만남)|👋|goodb[y]e|잘 가(헤어짐)
➕|pl[u]s|더하기|➖|m[i]nus|빼기
🙋|qu[e]stion|질문|↩️|repl[y]|대답
`;
// 배우는 차례: 단모음 다음에 자음 짝
const ORD=[0,10,1,2,3,4,5,6,7,8,9];
// 헷갈리는 글자: [이름, "글자|글자", "단어 그림 뜻|단어 그림 뜻", ...]
const BD=[
["b와 d 첫소리","b|d","[b]ig 🐘 큰|[d]ig ⛏️ 파다","[b]ad 👎 나쁜|[d]ad 👨 아빠","[b]ug 🐞 벌레|[d]ug 🕳️ 팠다","[b]ay 🏖️ 만(바닷가)|[d]ay 🌞 낮, 날","[b]ark 🐕 짖다|[d]ark 🌚 어두운","[b]ot 🤖 로봇|[d]ot ⚫ 점"],
["b와 d 끝소리","b|d","ca[b] 🚕 택시|sa[d] 😢 슬픈","ri[b] 🍖 갈비|ri[d] 🧹 없애다","jo[b] 💼 일, 직업|no[d] 🙂 끄덕이다","tu[b] 🛁 욕조|mu[d] 🟤 진흙","we[b] 🕸️ 거미줄|re[d] 🔴 빨간","cra[b] 🦀 게|gla[d] 😊 기쁜"],
["p와 t 첫소리","p|t","[p]en 🖊️ 펜|[t]en 🔟 열, 10","[p]in 📌 핀|[t]in 🥫 깡통","[p]an 🍳 프라이팬|[t]an 🟫 황갈색","[p]op 🎈 펑 터지다|[t]op 🔝 꼭대기","[p]ie 🥧 파이|[t]ie 👔 넥타이","[p]each 🍑 복숭아|[t]each 🧑‍🏫 가르치다"],
["p와 t 끝소리","p|t","ca[p] 🧢 모자|ca[t] 🐱 고양이","ma[p] 🗺️ 지도|ma[t] 🧘 매트","cu[p] 🥤 컵|cu[t] ✂️ 자르다","ho[p] 🐇 깡충 뛰다|ho[t] 🔥 뜨거운","si[p] 🧃 홀짝 마시다|si[t] 🪑 앉다","shee[p] 🐑 양|shee[t] 📄 종이 한 장"]
];
