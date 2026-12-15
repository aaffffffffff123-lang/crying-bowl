'use strict';
const bowlLocale = (() => {
  // Korean, English, Japanese, Simplified Chinese and Traditional Chinese.
  const messages = {
    language: ["언어", "Language", "言語", "语言", "語言"],
    auto: ["자동", "Automatic", "自動", "自动", "自動"],
    back: ["돌아가기", "Back", "戻る", "返回", "返回"],
    description: ["CRYING BOWL — 크라잉볼을 두드리고, 개구리를 긁고, 띵샤와 오카리나를 연주하세요.", "Strike crying bowls, scrape the frog, clash the tingsha and play the ocarina.", "ボウルを打ち、カエルの背をこすり、ティンシャやオカリナを奏でよう。", "敲响哭泣钵，刮奏木蛙，再试试碰铃和陶笛。", "敲響哭泣缽，刮奏木蛙，再試試碰鈴和陶笛。"],
    imageAlt: ["푸른 눈물을 흘리는 청동 크라잉볼", "A bronze crying bowl shedding blue tears", "青い涙を流す青銅のボウル", "流着蓝色眼泪的青铜哭泣钵", "流著藍色眼淚的青銅哭泣缽"],
    stageBowls: ["다섯 크라잉볼과 세 아기보울. 볼을 두드리거나 숫자 1부터 8로 연주합니다. 배경을 끌면 바깥에서 둘러봅니다.", "Five crying bowls and three baby bowls. Tap a bowl or press 1–8 to play. Drag the background to look around.", "5つのボウルと3つの赤ちゃんボウル。タップか数字キー1〜8で演奏。背景をドラッグすると見回せます。", "五只哭泣钵和三只宝宝钵。点钵或按数字键 1–8 演奏，拖动背景可环顾四周。", "五隻哭泣缽和三隻寶寶缽。點選缽或按數字鍵 1–8 演奏，拖曳背景可環顧四周。"],
    windToggle: ["바람 연주 켜기 / 끄기", "Toggle wind playing", "風の演奏をオン／オフ", "切换风奏", "切換風奏"],
    wind: ["바람 연주", "Wind playing", "風の演奏", "风奏", "風奏"],
    dampTip: ["가라앉히기 · 스페이스", "Dampen the sound · Space", "響きを止める・スペース", "止音 · 空格键", "止音 · 空白鍵"],
    damp: ["울림 가라앉히기", "Dampen the sound", "響きを止める", "止住余音", "止住餘音"],
    soundToggle: ["소리 켜기 / 끄기", "Toggle sound", "音のオン／オフ", "切换声音", "切換聲音"],
    mute: ["소리 끄기", "Mute", "消音する", "静音", "靜音"],
    unmute: ["소리 켜기", "Unmute", "音を出す", "取消静音", "取消靜音"],
    tune: ["소리 조율", "Sound settings", "音の調整", "声音调节", "聲音調整"],
    frog: ["개구리", "Frog", "カエル", "木蛙", "木蛙"],
    appendix: ["부록", "Extras", "おまけ", "附录", "附錄"],
    lookTip: ["둘러보기 · 드래그로 시점 이동", "Look around · Drag to orbit", "見回す・ドラッグで視点移動", "环顾 · 拖动旋转视角", "環顧 · 拖曳旋轉視角"],
    look: ["둘러보기 모드", "Look-around mode", "見回しモード", "环顾模式", "環顧模式"],
    resetView: ["처음 시점으로", "Reset view", "最初の視点に戻す", "恢复初始视角", "回到初始視角"],
    full: ["전체 화면", "Full screen", "全画面表示", "全屏", "全螢幕"],
    loading: ["준비 중", "Getting ready", "準備中", "准备中", "準備中"],
    start: ["시작", "Start", "はじめる", "开始", "開始"],
    bowls: ["크라잉볼", "Crying bowls", "クライングボウル", "哭泣钵", "哭泣缽"],
    lookLeft: ["왼쪽으로 돌아보기", "Orbit left", "左に回り込む", "向左环视", "向左環視"],
    lookRight: ["오른쪽으로 돌아보기", "Orbit right", "右に回り込む", "向右环视", "向右環視"],
    playBowls: ["볼 연주", "Play the bowls", "ボウルを鳴らす", "演奏钵", "演奏缽"],
    note1: ["큰 볼, A, 단축키 1", "Large bowl, A, key 1", "大きなボウル、A、キー1", "大钵，A，按键 1", "大缽，A，按鍵 1"],
    note2: ["왼쪽 볼, C, 단축키 2", "Left bowl, C, key 2", "左のボウル、C、キー2", "左侧钵，C，按键 2", "左側缽，C，按鍵 2"],
    note3: ["뒤쪽 왼쪽 볼, E, 단축키 3", "Back left bowl, E, key 3", "左奥のボウル、E、キー3", "左后方的钵，E，按键 3", "左後方的缽，E，按鍵 3"],
    note4: ["오른쪽 볼, G, 단축키 4", "Right bowl, G, key 4", "右のボウル、G、キー4", "右侧钵，G，按键 4", "右側缽，G，按鍵 4"],
    note5: ["뒤쪽 오른쪽 볼, D, 단축키 5", "Back right bowl, D, key 5", "右奥のボウル、D、キー5", "右后方的钵，D，按键 5", "右後方的缽，D，按鍵 5"],
    note6: ["아기보울 A, 숫자 6", "Baby bowl, A, key 6", "赤ちゃんボウル、A、キー6", "宝宝钵 A，数字键 6", "寶寶缽 A，數字鍵 6"],
    note7: ["아기보울 C, 숫자 7", "Baby bowl, C, key 7", "赤ちゃんボウル、C、キー7", "宝宝钵 C，数字键 7", "寶寶缽 C，數字鍵 7"],
    note8: ["아기보울 E, 숫자 8", "Baby bowl, E, key 8", "赤ちゃんボウル、E、キー8", "宝宝钵 E，数字键 8", "寶寶缽 E，數字鍵 8"],
    strike: ["타격", "Strike", "打ち方", "敲击", "敲擊"],
    soft: ["약", "Soft", "弱", "轻", "輕"],
    medium: ["보통", "Medium", "中", "中", "中"],
    hard: ["강", "Hard", "強", "重", "重"],
    bowlAuto: ["볼 자동 연주", "Bowl autoplay", "ボウルの自動演奏", "钵自动演奏", "缽自動演奏"],
    stopAll: ["모두 멈춤", "Stop all", "すべて止める", "全部停止", "全部停止"],
    soloCry: ["혼자 울기", "Cry solo", "ひとりで泣く", "独自哭泣", "獨自哭泣"],
    song: ["곡 연주", "Play a song", "曲を演奏", "演奏乐曲", "演奏樂曲"],
    wail: ["다 같이 울기", "Wail together", "みんなで泣く", "一起放声哭", "一起放聲哭"],
    frogAuto: ["개구리 자동 연주", "Frog autoplay", "カエルの自動演奏", "木蛙自动演奏", "木蛙自動演奏"],
    stop: ["멈춤", "Stop", "止める", "停止", "停止"],
    scrapeSolo: ["혼자 긁기", "Solo scraping", "ひとりでこする", "独奏刮音", "獨奏刮音"],
    groove: ["리듬", "Rhythm", "リズム", "节奏", "節奏"],
    volume: ["음량", "Volume", "音量", "音量", "音量"],
    space: ["맥놀이 · 잔향", "Beating · Reverb", "うなり・残響", "拍频 · 混响", "拍頻 · 殘響"],
    tapBowls: ["볼을 두드리세요", "Tap a bowl", "ボウルをたたいてください", "请轻敲钵", "請輕敲缽"],
    backBowls: ["← 크라잉볼", "← Crying bowls", "← ボウルに戻る", "← 哭泣钵", "← 哭泣缽"],
    frogHelp: ["등을 왕복해서 긁어보세요. 멈춰도 막대는 잠깐 남아 있습니다.", "Scrape the frog’s back in both directions. The stick lingers briefly when you stop.", "カエルの背を往復させるようにこすってみよう。止めたあとも棒は少しの間残ります。", "在蛙背上来回刮奏。停下后，木棒还会停留片刻。", "在蛙背上來回刮奏。停下後，木棒還會停留片刻。"],
    longScrape: ["한 번 길게 긁기", "One long scrape", "長くひとこすり", "长刮一次", "長刮一次"],
    close: ["닫기", "Close", "閉じる", "关闭", "關閉"],
    originalProfile: ["01 · A — 211806 원본", "01 · A — 211806 original", "01 · A — 211806 原音", "01 · A — 211806 原声", "01 · A — 211806 原聲"],
    master: ["전체 음량", "Master volume", "全体の音量", "总音量", "總音量"],
    anguish: ["울분", "Anguish", "うっぷん", "悲愤", "悲憤"],
    anguishAria: ["울분, 목소리 공명 비중", "Anguish, amount of vocal resonance", "うっぷん、声の共鳴の割合", "悲愤，调节人声共鸣的比例", "悲憤，調整人聲共鳴的比例"],
    beats: ["맥놀이", "Acoustic beats", "うなり", "拍频", "拍頻"],
    beatsAria: ["맥놀이와 소리 떨림", "Acoustic beats and vibration", "うなりと音の揺れ", "拍频和声音颤动", "拍頻和聲音顫動"],
    reverb: ["잔향", "Reverb", "残響", "混响", "殘響"],
    room: ["공간 잔향", "Room reverb", "空間の残響", "空间混响", "空間殘響"],
    reference: ["레퍼런스", "Reference", "参照音", "参考音", "參考音"],
    refAria: ["레퍼런스 공명 비중", "Reference resonance mix", "参照音の共鳴の割合", "参考音共鸣的比例", "參考音共鳴的比例"],
    crack: ["갈라짐", "Voice breaks", "声の裏返り", "破音", "破音"],
    crackAria: ["울음의 음정 갈라짐, 지지직 왜곡음 없음", "Pitch breaks in the cry, without crackling distortion", "泣き声の音程の割れ。ノイズによる歪みはありません", "哭声的音高破裂，无杂音失真", "哭聲的音高破裂，無雜音失真"],
    tears: ["눈물", "Tears", "涙", "眼泪", "眼淚"],
    dropAmount: ["물방울 양", "Amount of tears", "涙の量", "泪滴数量", "淚滴數量"],
    distort: ["일그러짐", "Grimace", "顔のゆがみ", "表情扭曲", "表情扭曲"],
    wrinkleAria: ["표정과 주름 강도", "Expression and wrinkle intensity", "表情としわの強さ", "表情和皱纹的强度", "表情和皺紋的強度"],
    compare: ["211806 원본 소리로 비교", "Compare with the original 211806 sound", "211806の原音と比較", "与 211806 原声比较", "與 211806 原聲比較"],
    uiTing: ["UI 팅샤 소리", "Tingsha menu sounds", "操作音にティンシャを使う", "菜单碰铃声", "選單碰鈴聲"],
    harmony: ["낮은 화음 깔기", "Add a low drone", "低音の和音を重ねる", "加入低音和声", "加入低音和聲"],
    motion: ["진동과 빛의 파동 줄이기", "Reduce vibration and light pulses", "振動と光の波を抑える", "减弱振动和光波", "減弱振動與光波"],
    keys: ["숫자 1–8 · A S D F G H J K로 연주", "Play with 1–8 or A S D F G H J K", "数字キー1〜8または A S D F G H J K で演奏", "按 1–8 或 A S D F G H J K 演奏", "按 1–8 或 A S D F G H J K 演奏"],
    shift: ["Shift를 함께 누르면 더 강하게", "Hold Shift for a stronger strike", "Shiftを押しながら強く打つ", "按住 Shift 可加重敲击", "按住 Shift 可加重敲擊"],
    steps: ["두드릴 때마다 한 단계씩 · 일곱 단계", "Each strike raises the cry one level, up to seven", "たたくたびに1段階ずつ、最大7段階", "每敲一次升一级，共七级", "每敲一次升一級，共七級"],
    dampKey: ["Space: 울림 가라앉히기", "Space: dampen the sound", "スペース：響きを止める", "空格键：止音", "空白鍵：止音"],
    windHelp: ["바람 아이콘: 볼들이 천천히 함께 울립니다", "Wind icon: the bowls slowly sound together", "風のアイコン：ボウルがゆっくり一緒に鳴ります", "风图标：让钵缓缓合鸣", "風圖示：讓缽緩緩合鳴"],
    dragHelp: ["배경 드래그 / 우클릭 드래그: 둘러보기", "Drag the background or right-drag to look around", "背景をドラッグ／右ドラッグ：見回す", "拖动背景或按住右键拖动可环顾", "拖曳背景或按住右鍵拖曳可環顧"],
    zoomHelp: ["마우스 휠 / 두 손가락: 거리 조절", "Scroll or pinch to zoom", "ホイール／ピンチ：距離を調整", "滚轮或双指捏合可缩放", "滾輪或雙指縮放可調整遠近"],
    orbitHelp: ["좌우 화살표: 원 바깥에서 72° 돌아보기", "Left/right arrows: orbit the circle by 72°", "左右の矢印：円の外側を72°ずつ移動", "左右方向键：沿圆周转动 72°", "左右方向鍵：沿圓周轉動 72°"],
    noteHelp: ["볼 버튼은 소리만 내며 시점을 바꾸지 않습니다", "Note buttons play a sound and keep the current view", "音符ボタンは視点を変えずに音を鳴らします", "点音符键只发声，视角保持不变", "點音符鍵只發聲，視角維持不變"],
    copy: ["설정값 복사", "Copy settings", "設定値をコピー", "复制设置", "複製設定"],
    resetSettings: ["설정 초기화", "Reset settings", "設定をリセット", "重置设置", "重設設定"],
    arcade: ["혐규오락실", "Hyeomgyu Arcade", "ヒョムギュのゲーセン", "Hyeomgyu 游戏厅", "Hyeomgyu 電玩遊樂場"],
    arcadeLink: ["혐규오락실 — 다른 게임 하러 가기", "Play other games at Hyeomgyu Arcade", "ヒョムギュのゲーセンで他のゲームを遊ぶ", "去 Hyeomgyu 游戏厅玩其他游戏", "到 Hyeomgyu 電玩遊樂場玩其他遊戲"],
    failed: ["울림을 시작하지 못했습니다.", "Couldn’t start the instrument.", "楽器を起動できませんでした。", "未能启动乐器。", "無法啟動樂器。"],
    retry: ["다시 열기", "Try again", "開き直す", "重新打开", "重新開啟"],
    noGL: ["이 기기에서 WebGL 2를 시작하지 못했습니다. 브라우저의 하드웨어 가속을 확인해 주세요.", "WebGL 2 couldn’t start on this device. Check your browser’s hardware acceleration setting.", "この端末ではWebGL 2を起動できませんでした。ブラウザのハードウェアアクセラレーション設定を確認してください。", "这台设备未能启动 WebGL 2。请检查浏览器的硬件加速设置。", "這個裝置無法啟動 WebGL 2。請檢查瀏覽器的硬體加速設定。"],
    noBuffer: ["반사 버퍼를 만들지 못했습니다.", "Couldn’t create the reflection buffer.", "反射用バッファを作成できませんでした。", "未能创建反射缓冲区。", "無法建立反射緩衝區。"],
    noAudio: ["이 브라우저는 Web Audio를 지원하지 않습니다.", "This browser doesn’t support Web Audio.", "このブラウザはWeb Audioに対応していません。", "此浏览器不支持 Web Audio。", "此瀏覽器不支援 Web Audio。"],
    lostGL: ["그래픽 연결이 끊겼습니다. 다시 열어 주세요.", "The graphics connection was lost. Reopen the game.", "グラフィックスの接続が切れました。開き直してください。", "图形连接已断开。请重新打开。", "圖形連線已中斷。請重新開啟。"],
    still: ["고요", "Quiet", "静寂", "平静", "平靜"],
    whimper: ["힝", "Whimper", "ぐすっ", "呜", "嗚"],
    sniffle: ["흑흑", "Sniffle", "しくしく", "呜呜", "嗚嗚"],
    sob: ["흑윽", "Sob", "ひっく", "抽泣", "啜泣"],
    groan: ["크으", "Groan", "ううっ", "呜嗯", "嗚嗯"],
    howl: ["크앙", "Howl", "うわーん", "哇啊", "哇啊"],
    wailSound: ["끄아아", "Waaah", "うわああ", "哇啊啊", "哇啊啊"],
    scream: ["절규", "Scream", "絶叫", "尖叫", "尖叫"],
    original: ["211806 원본", "211806 original", "211806 原音", "211806 原声", "211806 原聲"],
    referenceN: ["레퍼런스 {0} · {1}", "Reference {0} · {1}", "参照音{0} · {1}", "参考音 {0} · {1}", "參考音 {0} · {1}"],
    returnBowls: ["크라잉볼로 돌아가기", "Return to the bowls", "ボウルに戻る", "返回哭泣钵", "回到哭泣缽"],
    openFrog: ["개구리 열기", "Open the frog", "カエルを開く", "打开木蛙", "開啟木蛙"],
    resetDone: ["전체가 보이는 처음 시점", "Back to the full view", "全体が見える視点に戻りました", "已恢复全景视角", "已回到全景視角"],
    copied: ["설정값을 복사했어", "Settings copied", "設定値をコピーしました", "设置已复制", "已複製設定"],
    noFull: ["전체 화면을 지원하지 않는 브라우저", "This browser doesn’t support full screen", "このブラウザは全画面表示に対応していません", "浏览器不支持全屏", "瀏覽器不支援全螢幕"],
    orbitHint: ["드래그로 원 바깥 둘러보기 · 휠 / 두 손가락으로 확대", "Drag to orbit the circle · Scroll or pinch to zoom", "ドラッグで円の外側を見回す・ホイールかピンチで拡大縮小", "拖动可绕圈环视，滚轮或双指可缩放", "拖曳可繞圈環視，滾輪或雙指可縮放"],
    playHint: ["볼: 연주 · 배경: 회전 · 휠 / 두 손가락: 확대", "Tap a bowl to play · Drag the background to orbit · Scroll or pinch to zoom", "ボウル：演奏・背景：回転・ホイール／ピンチ：拡大縮小", "点钵演奏 · 拖动背景旋转 · 滚轮或双指缩放", "點缽演奏 · 拖曳背景旋轉 · 滾輪或雙指縮放"],
    tingsha: ["띵샤", "Tingsha", "ティンシャ", "碰铃", "碰鈴"],
    ocarina: ["오카리나", "Ocarina", "オカリナ", "陶笛", "陶笛"],
    clash: ["부딪히기", "Clash", "打ち鳴らす", "对击", "對擊"],
    sigh: ["한숨 쉬기", "Sigh", "ため息をつく", "叹气", "嘆氣"],
    tingshaHint: ["띵샤를 눌러 부딪치세요 · 연달아 치면 비명이 커집니다", "Tap to clash the tingsha. Strike in succession to build the scream.", "タップでティンシャを鳴らそう。続けて打つほど悲鳴が大きくなります。", "点按让碰铃相击。连续敲击会让尖叫声越来越响。", "點按讓碰鈴相擊。連續敲擊會讓尖叫聲越來越響。"],
    ocarinaHint: ["누르고 있으면 숨을 들이쉬고, 떼면 한숨을 쉽니다", "Hold to breathe in. Release to sigh.", "長押しで息を吸い、離すとため息をつきます。", "按住吸气，松开叹气。", "按住吸氣，放開嘆氣。"],
    tingshaStage: ["띵샤 — 누르거나 Enter로 부딪치기, Space로 멈춤", "Tingsha: tap or press Enter to clash. Space to stop.", "ティンシャ：タップまたはEnterで鳴らし、スペースで止めます。", "碰铃：点按或按 Enter 相击，按空格键停止。", "碰鈴：點按或按 Enter 相擊，按空白鍵停止。"],
    ocarinaStage: ["오카리나 — 누르고 있으면 들숨, 떼면 한숨. Enter로도 됩니다", "Ocarina: hold to breathe in and release to sigh. Enter works too.", "オカリナ：長押しで吸って、離すとため息。Enterでも演奏できます。", "陶笛：按住吸气，松开叹气。也可以使用 Enter。", "陶笛：按住吸氣，放開嘆氣。也可以使用 Enter。"],
    frogStage: ["개구리 — 등을 왕복해서 긁어 연주합니다. R을 눌러 길게 긁습니다.", "Frog: scrape its back in both directions. Press R for one long scrape.", "カエル：背を往復させるようにこすって演奏。Rで長くひとこすり。", "木蛙：在背上来回刮奏，按 R 长刮一次。", "木蛙：在背上來回刮奏，按 R 長刮一次。"],
  };
  const tags = ['ko', 'en', 'ja', 'zh-Hans', 'zh-Hant'];
  const names = ['한국어', 'English', '日本語', '简体中文', '繁體中文'];
  const socialTags = ['ko_KR', 'en_US', 'ja_JP', 'zh_CN', 'zh_TW'];
  const storageKey = 'crying-bowl.language';
  const dialog = document.getElementById('languageDialog');
  const picker = document.getElementById('languagePicker');
  let choice = 'auto', column = 0;
  try { choice = localStorage.getItem(storageKey) || 'auto'; } catch {}

  function detectedLanguage() {
    for (const tag of [...(navigator.languages || []), navigator.language || '']) {
      const [base, ...parts] = tag.toLowerCase().split(/[-_]/);
      if (base === 'zh') return !parts.includes('hans') && parts.some(p => ['hant','tw','hk','mo'].includes(p)) ? 'zh-Hant' : 'zh-Hans';
      if (tags.includes(base)) return base;
    }
    return 'ko';
  }

  function text(key, ...args) {
    const value = messages[key][column];
    return args.length ? value.replace(/\{(\d+)\}/g, (_, i) => args[i]) : value;
  }
  const attributes = { msg: 'textContent', label: 'aria-label', tip: 'title' };
  function apply(el, kind, key) {
    const value = text(key);
    if (kind === 'msg') el.textContent = value;
    else el.setAttribute(attributes[kind], value);
  }
  // Keep the key with a live control so switching languages can redraw it in its current state.
  function bind(el, kind, key) {
    el.dataset[kind] = key;
    apply(el, kind, key);
  }
  function refresh() {
    if (!tags.includes(choice)) choice = 'auto';
    const detected = detectedLanguage();
    column = tags.indexOf(choice === 'auto' ? detected : choice);
    document.documentElement.lang = tags[column];
    document.querySelector('[property="og:locale"]').content = socialTags[column];
    for (const el of document.querySelectorAll('[name="description"],[property="og:description"],[name="twitter:description"]')) el.content = text('description');
    document.querySelector('[property="og:image:alt"]').content = text('imageAlt');
    for (const kind of Object.keys(attributes)) {
      for (const el of document.querySelectorAll('[data-' + kind + ']')) apply(el, kind, el.dataset[kind]);
    }
    const button = document.getElementById('languageButton');
    button.title = text('language') + ' · ' + names[column];
    button.setAttribute('aria-label', button.title);
    picker.options[0].text = text('auto') + ' · ' + names[tags.indexOf(detected)];
    picker.value = choice;
  }
  for (const [i, tag] of tags.entries()) {
    const option = new Option(names[i], tag);
    option.lang = tag;
    picker.add(option);
  }
  for (const button of document.querySelectorAll('[data-open-language]')) {
    button.addEventListener('click', () => { dialog.showModal(); picker.focus(); });
  }
  document.getElementById('languageReturn').addEventListener('click', () => dialog.close());
  picker.addEventListener('change', () => {
    choice = picker.value;
    try { localStorage.setItem(storageKey, choice); } catch {}
    refresh();
  });
  window.addEventListener('languagechange', refresh);
  window.addEventListener('storage', e => {
    if (e.key !== storageKey && e.key !== null) return;
    choice = e.newValue || 'auto';
    refresh();
  });
  refresh();
  function error(key) {
    const err = new Error(text(key));
    err.messageKey = key;
    return err;
  }
  function editing(e) {
    if (dialog.open) return true;
    if (e.key !== 'Enter' && e.key !== ' ' && e.code !== 'Space') return false;
    const control = e.target?.closest?.('button, a[href], [data-open-language]');
    // Enter on the instrument itself is held until keyup.
    return !!control && !(control.id === 'extraAction' && e.key === 'Enter');
  }
  return { text, bind, error, editing };
})();
