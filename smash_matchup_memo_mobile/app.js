const characters = [
  {
    "name": "マリオ",
    "image": "images/char_01.png"
  },
  {
    "name": "ドンキーコング",
    "image": "images/char_02.png"
  },
  {
    "name": "リンク",
    "image": "images/char_03.png"
  },
  {
    "name": "サムス/ダークサムス",
    "image": "images/char_04.png"
  },
  {
    "name": "ヨッシー",
    "image": "images/char_05.png"
  },
  {
    "name": "カービィ",
    "image": "images/char_06.png"
  },
  {
    "name": "フォックス",
    "image": "images/char_07.png"
  },
  {
    "name": "ピカチュウ",
    "image": "images/char_08.png"
  },
  {
    "name": "ルイージ",
    "image": "images/char_09.png"
  },
  {
    "name": "ネス",
    "image": "images/char_10.png"
  },
  {
    "name": "キャプテン・ファルコン",
    "image": "images/char_11.png"
  },
  {
    "name": "プリン",
    "image": "images/char_12.png"
  },
  {
    "name": "ピーチ/デイジー",
    "image": "images/char_13.png"
  },
  {
    "name": "クッパ",
    "image": "images/char_14.png"
  },
  {
    "name": "アイスクライマー",
    "image": "images/char_15.png"
  },
  {
    "name": "シーク",
    "image": "images/char_16.png"
  },
  {
    "name": "ゼルダ",
    "image": "images/char_17.png"
  },
  {
    "name": "ドクターマリオ",
    "image": "images/char_18.png"
  },
  {
    "name": "ピチュー",
    "image": "images/char_19.png"
  },
  {
    "name": "ファルコ",
    "image": "images/char_20.png"
  },
  {
    "name": "マルス",
    "image": "images/char_21.png"
  },
  {
    "name": "ルキナ",
    "image": "images/char_22.png"
  },
  {
    "name": "こどもリンク",
    "image": "images/char_23.png"
  },
  {
    "name": "ガノンドロフ",
    "image": "images/char_24.png"
  },
  {
    "name": "ミュウツー",
    "image": "images/char_25.png"
  },
  {
    "name": "ロイ",
    "image": "images/char_26.png"
  },
  {
    "name": "クロム",
    "image": "images/char_27.png"
  },
  {
    "name": "Mr.ゲーム&ウォッチ",
    "image": "images/char_28.png"
  },
  {
    "name": "メタナイト",
    "image": "images/char_29.png"
  },
  {
    "name": "ピット/ブラックピット",
    "image": "images/char_30.png"
  },
  {
    "name": "ゼロスーツサムス",
    "image": "images/char_31.png"
  },
  {
    "name": "ワリオ",
    "image": "images/char_32.png"
  },
  {
    "name": "スネーク",
    "image": "images/char_33.png"
  },
  {
    "name": "アイク",
    "image": "images/char_34.png"
  },
  {
    "name": "ポケモントレーナー",
    "image": "images/char_35.png"
  },
  {
    "name": "ディディーコング",
    "image": "images/char_36.png"
  },
  {
    "name": "リュカ",
    "image": "images/char_37.png"
  },
  {
    "name": "ソニック",
    "image": "images/char_38.png"
  },
  {
    "name": "デデデ",
    "image": "images/char_39.png"
  },
  {
    "name": "ピクミン&オリマー",
    "image": "images/char_40.png"
  },
  {
    "name": "ルカリオ",
    "image": "images/char_41.png"
  },
  {
    "name": "ロボット",
    "image": "images/char_42.png"
  },
  {
    "name": "トゥーンリンク",
    "image": "images/char_43.png"
  },
  {
    "name": "ウルフ",
    "image": "images/char_44.png"
  },
  {
    "name": "むらびと",
    "image": "images/char_45.png"
  },
  {
    "name": "ロックマン",
    "image": "images/char_46.png"
  },
  {
    "name": "Wii Fit トレーナー",
    "image": "images/char_47.png"
  },
  {
    "name": "ロゼッタ&チコ",
    "image": "images/char_48.png"
  },
  {
    "name": "リトル・マック",
    "image": "images/char_49.png"
  },
  {
    "name": "ゲッコウガ",
    "image": "images/char_50.png"
  },
  {
    "name": "格闘Mii",
    "image": "images/char_51.png"
  },
  {
    "name": "剣術Mii",
    "image": "images/char_52.png"
  },
  {
    "name": "射撃Mii",
    "image": "images/char_53.png"
  },
  {
    "name": "パルテナ",
    "image": "images/char_54.png"
  },
  {
    "name": "パックマン",
    "image": "images/char_55.png"
  },
  {
    "name": "ルフレ",
    "image": "images/char_56.png"
  },
  {
    "name": "シュルク",
    "image": "images/char_57.png"
  },
  {
    "name": "クッパJr.",
    "image": "images/char_58.png"
  },
  {
    "name": "ダックハント",
    "image": "images/char_59.png"
  },
  {
    "name": "リュウ",
    "image": "images/char_60.png"
  },
  {
    "name": "ケン",
    "image": "images/char_61.png"
  },
  {
    "name": "クラウド",
    "image": "images/char_62.png"
  },
  {
    "name": "カムイ",
    "image": "images/char_63.png"
  },
  {
    "name": "ベヨネッタ",
    "image": "images/char_64.png"
  },
  {
    "name": "インクリング",
    "image": "images/char_65.png"
  },
  {
    "name": "リドリー",
    "image": "images/char_66.png"
  },
  {
    "name": "シモン/リヒター",
    "image": "images/char_67.png"
  },
  {
    "name": "キングクルール",
    "image": "images/char_68.png"
  },
  {
    "name": "しずえ",
    "image": "images/char_69.png"
  },
  {
    "name": "ガオガエン",
    "image": "images/char_70.png"
  },
  {
    "name": "パックンフラワー",
    "image": "images/char_71.png"
  },
  {
    "name": "ジョーカー",
    "image": "images/char_72.png"
  },
  {
    "name": "勇者",
    "image": "images/char_73.png"
  },
  {
    "name": "バンジョー&カズーイ",
    "image": "images/char_74.png"
  },
  {
    "name": "テリー",
    "image": "images/char_75.png"
  },
  {
    "name": "ベレト/ベレス",
    "image": "images/char_76.png"
  },
  {
    "name": "ミェンミェン",
    "image": "images/char_77.png"
  },
  {
    "name": "スティーブ",
    "image": "images/char_78.png"
  },
  {
    "name": "セフィロス",
    "image": "images/char_79.png"
  },
  {
    "name": "ホムラ/ヒカリ",
    "image": "images/char_80.png"
  },
  {
    "name": "カズヤ",
    "image": "images/char_81.png"
  },
  {
    "name": "ソラ",
    "image": "images/char_82.png"
  }
];

let selectedMy=null,selectedOpponent=null;const screens={my:document.getElementById("screenMyCharacter"),opponent:document.getElementById("screenOpponent"),matchup:document.getElementById("screenMatchup")};const mySearch=document.getElementById("mySearch"),opponentSearch=document.getElementById("opponentSearch"),myCharacterGrid=document.getElementById("myCharacterGrid"),opponentGrid=document.getElementById("opponentGrid"),selectedMyIcon=document.getElementById("selectedMyIcon"),selectedMyName=document.getElementById("selectedMyName"),heroMyIcon=document.getElementById("heroMyIcon"),heroMyName=document.getElementById("heroMyName"),heroOpponentIcon=document.getElementById("heroOpponentIcon"),heroOpponentName=document.getElementById("heroOpponentName"),ratingSelect=document.getElementById("ratingSelect"),quickMemo=document.getElementById("quickMemo"),neutralMemo=document.getElementById("neutralMemo"),ledgeMemo=document.getElementById("ledgeMemo"),recoveryMemo=document.getElementById("recoveryMemo"),killMemo=document.getElementById("killMemo"),comboMemo=document.getElementById("comboMemo"),eventName=document.getElementById("eventName"),opponentName=document.getElementById("opponentName"),resultText=document.getElementById("resultText"),eventDate=document.getElementById("eventDate"),eventNote=document.getElementById("eventNote"),tournamentList=document.getElementById("tournamentList"),videoTitle=document.getElementById("videoTitle"),videoUrl=document.getElementById("videoUrl"),videoNote=document.getElementById("videoNote"),videoList=document.getElementById("videoList");function showScreen(n){Object.values(screens).forEach(s=>s.classList.remove("active"));screens[n].classList.add("active");window.scrollTo(0,0)}function imgHtml(c,cls=""){return `<img class="${cls}" src="${c.image}" alt="${c.name}">`}function getData(){return JSON.parse(localStorage.getItem("smashMatchupMemoV2Icons")||"{}")}function saveData(d){localStorage.setItem("smashMatchupMemoV2Icons",JSON.stringify(d))}function matchupKey(){return `${selectedMy.name}__VS__${selectedOpponent.name}`}function blankMatchup(){return{rating:"未設定",quick:"",detail:{neutral:"",ledge:"",recovery:"",kill:"",combo:""},tournaments:[],videos:[]}}function getMatchup(){const d=getData();return d[matchupKey()]||blankMatchup()}function setMatchup(m){const d=getData();d[matchupKey()]=m;saveData(d)}function ratingShort(r){if(!r||r==="未設定")return"";return r.split(" ")[0]}function renderGrid(target,searchInput,mode){const kw=searchInput.value.trim().toLowerCase();const filtered=characters.filter(c=>c.name.toLowerCase().includes(kw));target.innerHTML="";filtered.forEach(c=>{const btn=document.createElement("button");btn.className="character-card";if(mode==="opponent"&&selectedMy){const data=getData();const rating=data[`${selectedMy.name}__VS__${c.name}`]?.rating;if(rating&&rating!=="未設定"){btn.classList.add("has-rating");btn.dataset.ratingShort=ratingShort(rating)}}btn.innerHTML=`<div class="char-token">${imgHtml(c)}</div><div class="character-name">${c.name}</div>`;btn.addEventListener("click",()=>{if(mode==="my"){selectedMy=c;selectedMyIcon.innerHTML=imgHtml(c);selectedMyName.textContent=c.name;opponentSearch.value="";renderGrid(opponentGrid,opponentSearch,"opponent");showScreen("opponent")}else{selectedOpponent=c;openMatchup()}});target.appendChild(btn)})}function openMatchup(){heroMyIcon.innerHTML=imgHtml(selectedMy);heroMyName.textContent=selectedMy.name;heroOpponentIcon.innerHTML=imgHtml(selectedOpponent);heroOpponentName.textContent=selectedOpponent.name;const m=getMatchup();ratingSelect.value=m.rating;quickMemo.value=m.quick||"";neutralMemo.value=m.detail?.neutral||"";ledgeMemo.value=m.detail?.ledge||"";recoveryMemo.value=m.detail?.recovery||"";killMemo.value=m.detail?.kill||"";comboMemo.value=m.detail?.combo||"";renderTournamentList();renderVideoList();showScreen("matchup")}function saveRatingOnly(){const m=getMatchup();m.rating=ratingSelect.value;setMatchup(m)}function escapeHtml(t){return String(t||"").replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[m]))}function renderTournamentList(){const m=getMatchup(),list=m.tournaments||[];if(list.length===0){tournamentList.innerHTML="<p class='hint'>まだ大会メモがありません。</p>";return}tournamentList.innerHTML="";list.forEach(item=>{const card=document.createElement("div");card.className="item-card";card.innerHTML=`<div class="item-top"><strong>${escapeHtml(item.event||"大会メモ")}</strong><button class="delete-btn" data-id="${item.id}" data-type="tournament">削除</button></div><p>${escapeHtml(item.date||"")}${item.opponent?" / "+escapeHtml(item.opponent):""}${item.result?" / "+escapeHtml(item.result):""}</p><p>${escapeHtml(item.note).replaceAll("\\n","<br>")}</p>`;tournamentList.appendChild(card)});bindDeleteButtons()}function renderVideoList(){const m=getMatchup(),list=m.videos||[];if(list.length===0){videoList.innerHTML="<p class='hint'>まだ動画メモがありません。</p>";return}videoList.innerHTML="";list.forEach(item=>{const card=document.createElement("div");card.className="item-card";const safeUrl=escapeHtml(item.url);card.innerHTML=`<div class="item-top"><strong>${escapeHtml(item.title||"動画")}</strong><button class="delete-btn" data-id="${item.id}" data-type="video">削除</button></div><p><a href="${safeUrl}" target="_blank" rel="noopener noreferrer">${safeUrl}</a></p><p>${escapeHtml(item.note).replaceAll("\\n","<br>")}</p>`;videoList.appendChild(card)});bindDeleteButtons()}function bindDeleteButtons(){document.querySelectorAll(".delete-btn").forEach(btn=>{btn.addEventListener("click",()=>{const id=Number(btn.dataset.id),type=btn.dataset.type,m=getMatchup();if(type==="tournament"){m.tournaments=m.tournaments.filter(i=>i.id!==id);setMatchup(m);renderTournamentList()}if(type==="video"){m.videos=m.videos.filter(i=>i.id!==id);setMatchup(m);renderVideoList()}})})}document.getElementById("backToMyBtn").addEventListener("click",()=>showScreen("my"));document.getElementById("backToOpponentBtn").addEventListener("click",()=>{renderGrid(opponentGrid,opponentSearch,"opponent");showScreen("opponent")});mySearch.addEventListener("input",()=>renderGrid(myCharacterGrid,mySearch,"my"));opponentSearch.addEventListener("input",()=>renderGrid(opponentGrid,opponentSearch,"opponent"));ratingSelect.addEventListener("change",saveRatingOnly);document.querySelectorAll(".tab").forEach(tab=>{tab.addEventListener("click",()=>{document.querySelectorAll(".tab").forEach(t=>t.classList.remove("active"));document.querySelectorAll(".tab-content").forEach(c=>c.classList.remove("active"));tab.classList.add("active");document.getElementById(`tab${tab.dataset.tab[0].toUpperCase()}${tab.dataset.tab.slice(1)}`).classList.add("active")})});document.getElementById("saveQuickBtn").addEventListener("click",()=>{const m=getMatchup();m.rating=ratingSelect.value;m.quick=quickMemo.value;setMatchup(m);alert("試合前メモを保存しました")});document.getElementById("saveDetailBtn").addEventListener("click",()=>{const m=getMatchup();m.rating=ratingSelect.value;m.detail={neutral:neutralMemo.value,ledge:ledgeMemo.value,recovery:recoveryMemo.value,kill:killMemo.value,combo:comboMemo.value};setMatchup(m);alert("詳細対策を保存しました")});document.getElementById("addTournamentBtn").addEventListener("click",()=>{const m=getMatchup();m.tournaments.unshift({id:Date.now(),event:eventName.value,opponent:opponentName.value,result:resultText.value,date:eventDate.value,note:eventNote.value});setMatchup(m);eventName.value="";opponentName.value="";resultText.value="";eventDate.value="";eventNote.value="";renderTournamentList()});document.getElementById("addVideoBtn").addEventListener("click",()=>{const m=getMatchup();m.videos.unshift({id:Date.now(),title:videoTitle.value,url:videoUrl.value,note:videoNote.value});setMatchup(m);videoTitle.value="";videoUrl.value="";videoNote.value="";renderVideoList()});renderGrid(myCharacterGrid,mySearch,"my");
