/* Offline translation — no third-party requests or personal data transfer. */
let siteLanguage='zh';try{siteLanguage=localStorage.getItem('puru-language')||'zh'}catch{}
if(!['zh','en','ja','ko'].includes(siteLanguage))siteLanguage='zh';
const words=new Map();
function addTranslations(source,en,ja,ko){words.set(source,[en,ja||en,ko||en])}
const table=`角色介紹|About|キャラクター紹介|캐릭터 소개
公開食譜|Home recipes|公開レシピ|공개 레시피
幸運扭蛋|Lucky capsule|ラッキーカプセル|행운 캡슐
幸運扭蛋室|Lucky capsule room|ラッキーカプセルルーム|행운 캡슐 룸
周邊商品|Merchandise|グッズ|굿즈
商品販售|Sweet shop|スイーツショップ|상품 판매
認識布丁小店長|Meet our little pudding manager|プリン店長に会おう|푸딩 점장을 만나보세요
從一顆活潑ㄉㄨㄞㄉㄨㄞ的布丁，開始我們的甜點冒險。|Our dessert adventure begins with a lively, jiggly pudding.|ぷるぷる元気なプリンから、スイーツの冒険が始まります。|통통 튀는 푸딩에서 달콤한 모험이 시작됩니다.
ㄉㄨㄞ一下，甜蜜一整天。|A little jiggle, a sweet day.|ぷるんと、甘い一日を。|탱글탱글, 달콤한 하루.
把甜蜜帶回家。|Take sweetness home.|甘いひとときをお家へ。|달콤함을 집으로.
一位超級活潑的布丁小店長。|A very lively little pudding manager.|とっても元気なプリン店長。|정말 활발한 꼬마 푸딩 점장.
因為創辦人 Annie 特別喜歡吃布丁，也喜歡布丁柔軟、有活力的搖晃模樣，於是創造了 PURU。|Founder Annie loves pudding and its lively, soft jiggle. That's how PURU was born.|創業者 Annie はプリンとそのぷるぷる揺れる姿が大好き。こうして PURU が生まれました。|창업자 Annie는 푸딩과 탱글하게 흔들리는 모습이 좋아 PURU를 만들었습니다.
牠戴著小皇冠、手拿大湯匙，最喜歡探索新甜點、招待客人和分享食譜。PURU 希望每個人都能在生活中找到一點甜甜的幸福。|With a little crown and big spoon, PURU loves discovering desserts, greeting guests and sharing recipes. May everyone find a sweet moment in everyday life.|小さな王冠と大きなスプーンを持つ PURU は、新しいお菓子やお客様、レシピを愛しています。毎日に甘い幸せを届けたいのです。|작은 왕관과 큰 숟가락을 든 PURU는 새 디저트를 탐험하고 손님을 맞이하며 레시피를 나눕니다. 일상에 달콤한 행복을 전하고 싶어요.
原型|Inspiration|モチーフ|모티브
手工布丁|Homemade pudding|手作りプリン|수제 푸딩
個性|Personality|性格|성격
活潑、好奇、喜歡冒險|Cheerful, curious, adventurous|元気、好奇心旺盛、冒険好き|활발하고 호기심 많고 모험을 좋아함
代表動作|Signature move|得意な動き|대표 동작
ㄉㄨㄞㄉㄨㄞ地跳躍|A jiggly little bounce|ぷるぷるジャンプ|통통 뛰기
口頭禪|Catchphrase|口ぐせ|말버릇
創辦人的故事|Founder's story|創業者の物語|창업자 이야기
甜點，不一定要完美。|Desserts don't have to be perfect.|お菓子は完璧でなくてもいい。|디저트는 완벽하지 않아도 괜찮아요.
我是 Annie，一位喜歡甜點、創造與探索生活的人。對我來說，烘焙是開心的實驗：從挑選食材、研究配方，到等待甜點成形，過程中的每一份驚喜都值得收藏。|I'm Annie. I love desserts, creating things and exploring life. Baking is a joyful experiment, from picking ingredients to watching desserts take shape. Every surprise is worth keeping.|Annie です。お菓子と創作、日々の発見が大好き。材料選びから完成まで、お菓子作りの小さな驚きを大切にしています。|저는 디저트와 창작, 삶의 탐험을 좋아하는 Annie입니다. 재료 선택부터 완성까지 베이킹의 모든 작은 놀라움이 소중합니다.
我希望透過 PURU Café，把喜歡的食譜分享出去，讓大家也能在家創造自己的甜蜜時光。|Through PURU Café, I hope to share my favorite recipes so everyone can make sweet memories at home.|PURU Café を通じてお気に入りのレシピを分かち合い、お家で甘い時間を作ってほしいです。|PURU Café를 통해 좋아하는 레시피를 나누고 모두가 집에서 달콤한 시간을 만들길 바랍니다.
開始烘焙|Start baking|お菓子作りを始める|베이킹 시작
把喜歡的味道與食譜分享給大家。|Share the flavors and recipes we love.|大好きな味とレシピを分かち合う。|좋아하는 맛과 레시피를 나눕니다.
勇敢嘗試新的甜點與可能性。|Explore new desserts and possibilities.|新しいお菓子と可能性に挑戦。|새로운 디저트와 가능성에 도전해요.
享受親手完成的小小幸福。|Enjoy the little joy of making something yourself.|手作りの小さな幸せを楽しむ。|직접 만드는 작은 행복을 즐겨요.
每一道甜點，都是一本能帶回家的食譜。滑動立體書架選書，再旋轉、翻開你喜歡的一冊。|Every dessert has a recipe book you can take home. Slide through the shelf, rotate a book and open your favorite.|一品ずつ持ち帰れるレシピ本に。立体書棚をスライドし、好きな一冊を回して開いてください。|디저트마다 집에서 만들 수 있는 레시피 책이 있어요. 책장을 슬라이드하고 원하는 책을 돌려 펼쳐 보세요.
挑一本喜歡的甜點書。|Choose your favorite dessert book.|好きなお菓子の本を選ぼう。|좋아하는 디저트 책을 골라요.
食譜分類|Category|カテゴリー|분류
搜尋食譜|Search recipes|レシピ検索|레시피 검색
輸入甜點名稱|Enter a dessert name|お菓子の名前を入力|디저트 이름 입력
全部|All|すべて|전체
布丁|Pudding|プリン|푸딩
餅乾|Cookies|クッキー|쿠키
巧克力|Chocolate|チョコレート|초콜릿
蛋糕|Cake|ケーキ|케이크
烘焙|Baking|焼き菓子|베이킹
季節限定|Seasonal|季節限定|시즌 한정
招牌布丁|Signature pudding|看板プリン|시그니처 푸딩
咖啡|Coffee|コーヒー|커피
飲品|Drinks|ドリンク|음료
烘焙甜點|Baked sweets|焼き菓子|구움과자
入門|Beginner|初級|초급
進階|Intermediate|中級|중급
居家烘焙示範配方，非店內正式商品配方。圖片為甜點示意。|Home baking demonstration recipes, not official store formulas. Dessert images are illustrative.|家庭向けの参考レシピです。店舗の製品レシピではありません。画像はイメージです。|가정용 예시 레시피로 매장 공식 배합이 아닙니다. 사진은 예시입니다.
找不到符合的食譜|No matching recipes|該当レシピなし|일치하는 레시피 없음
滑動或滾動選書 · 點選中央書本翻閱|Swipe or scroll to choose · tap the center book to read|スワイプで選択・中央の本をタップ|스와이프로 선택 · 중앙 책을 눌러 읽기
封面|Cover|表紙|표지
書脊|Spine|背表紙|책등
封底|Back cover|裏表紙|뒤표지
自由旋轉|Free rotation|自由回転|자유 회전
選好書後，也可以查看書脊與封底。|Inspect the spine and back cover after choosing a book.|本を選んだら背表紙や裏表紙も見られます。|책을 고르면 책등과 뒤표지도 볼 수 있어요.
拖曳中央書本自由旋轉；再滑動旁邊的書即可選書。|Drag the center book to rotate; swipe beside it to choose another.|中央の本をドラッグして回転、横をスワイプして本を選択。|중앙 책을 드래그해 회전하고 옆을 스와이프해 선택하세요.
上一冊|Previous book|前の本|이전 책
下一冊|Next book|次の本|다음 책
打開食譜|Open recipe|レシピを開く|레시피 열기
列印食譜|Print recipe|レシピを印刷|레시피 인쇄
收藏食譜|Save recipe|レシピを保存|레시피 저장
取消收藏|Remove favorite|お気に入り解除|즐겨찾기 해제
在家動手做|Make it at home|お家で作ろう|집에서 만들기
點左邊紙頁往回翻 · 點右邊紙頁往後翻|Tap left to turn back · right to turn forward|左ページで戻る・右ページで進む|왼쪽을 눌러 이전 · 오른쪽을 눌러 다음
點紙頁左半部往回翻 · 點右半部往後翻|Tap left half to go back · right half to go forward|左半分で戻る・右半分で進む|왼쪽 반쪽 이전 · 오른쪽 반쪽 다음
食譜介紹|Introduction|レシピ紹介|레시피 소개
製作時間|Prep time|所要時間|소요 시간
難易度|Difficulty|難易度|난이도
食譜份量|Servings|分量|분량
準備好材料與器具，跟著 PURU 在家動手做吧！|Get your ingredients and tools ready, and bake with PURU!|材料と道具を用意して PURU と作ろう！|재료와 도구를 준비해 PURU와 만들어 봐요!
本食譜為居家示範配方，尚未經 PURU Café 實作驗證。|Home demonstration recipe, not yet tested by PURU Café.|家庭向け参考レシピ。PURU Café による実作検証は未実施です。|가정용 예시 레시피이며 PURU Café에서 실습 검증하지 않았습니다.
居家示範配方，尚未經 PURU Café 實作驗證。|Home demonstration recipe, not yet tested by PURU Café.
食材|Ingredients|材料|재료
食材清單|Ingredient list|材料一覧|재료 목록
食材清單（續）|Ingredients (continued)|材料（続き）|재료 (계속)
準備完成的食材可以打勾。|Check off each ingredient when ready.|準備した材料にチェック。|준비한 재료를 체크하세요.
備齊食材後，翻頁開始製作。|Turn the page once your ingredients are ready.|材料が揃ったらページをめくろう。|재료가 준비되면 다음 페이지로.
製作步驟|Method|作り方|만드는 법
製作步驟（續）|Method (continued)|作り方（続き）|만드는 법 (계속)
完成囉！享受親手製作的甜點。|All done! Enjoy your homemade dessert.|完成！手作りのお菓子を楽しもう。|완성! 직접 만든 디저트를 즐겨요.
PURU 小技巧|PURU's tips|PURU のコツ|PURU의 팁
成功技巧|Success tips|成功のコツ|성공 팁
保存方式|Storage|保存方法|보관 방법
教學影片|Tutorial video|作り方動画|튜토리얼 영상
教學影片準備中|Video coming soon|動画準備中|영상 준비 중
匯入自己的教學影片（MP4）|Import your own tutorial (MP4)|自分の動画を追加（MP4）|내 영상 가져오기 (MP4)
只有自己拍攝或取得授權的影片才能匯入。影片保存在此瀏覽器，不會上傳到網站伺服器。完成匯入後即可播放與下載。|Import only your own or authorized videos. They stay in this browser, not on our server. Once imported, you can play and download them.|自作・許諾済みの動画のみ追加できます。ブラウザー内に保存し、サーバーには送信しません。再生・ダウンロード可能です。|직접 촬영했거나 허가받은 영상만 가져올 수 있습니다. 브라우저에 저장되며 서버에 업로드되지 않습니다.
下載 MP4|Download MP4|MP4 を保存|MP4 다운로드
移除影片|Remove video|動画を削除|영상 삭제
我的甜點收藏|My saved recipes|お気に入りレシピ|내 레시피 모음
收藏喜歡的食譜，隨時回來動手做。|Save your favorite recipes and come back anytime.|好きなレシピを保存していつでも作ろう。|좋아하는 레시피를 저장하고 언제든 만들어 보세요.
還沒有收藏的食譜。|No saved recipes yet.|保存したレシピはありません。|저장한 레시피가 없습니다.
探索食譜|Explore recipes|レシピを探す|레시피 탐색
把布丁小店長帶在身邊，讓日常也有一點甜。|Take the little pudding manager with you for a sweeter everyday.|プリン店長と一緒に、毎日を少し甘く。|꼬마 푸딩 점장과 함께 일상을 달콤하게.
角色收藏系列|Character collection|キャラクターコレクション|캐릭터 컬렉션
360° 查看商品|360° product view|360° 商品ビュー|360° 상품 보기
左右拖曳旋轉 · 滑桿或方向鍵切換 8 個角度|Drag to rotate · slider or arrow keys switch 8 angles|ドラッグで回転・スライダーや矢印キーで8方向切替|드래그해 회전 · 슬라이더나 방향키로 8각도 전환
原商品設計|Original design|元の商品デザイン|원본 상품 디자인
旋轉視角依原圖重製，以八個攝影風格角度呈現材質及輪廓。未有實物照片的背面為推估示意，並非可輸出的精確 3D 網格模型。|Eight photographic-style angles based on the original design. Unseen surfaces are estimates, not an exportable 3D mesh.|元画像を基に8方向を再現。実物写真がない面は推定で、正確な3Dモデルではありません。|원본을 바탕으로 8방향을 재현했습니다. 실물 사진이 없는 면은 추정이며 정확한 3D 메시가 아닙니다.
原創商品概念圖與八方向旋轉視圖。價格為品牌擬定售價，尚未正式販售。|Original concept images and eight-angle views. Proposed prices; not on sale yet.|オリジナル商品案と8方向ビュー。予定価格で、未発売です。|오리지널 상품 콘셉트와 8방향 보기. 제안 가격이며 아직 판매하지 않습니다.
載入商品視角…|Loading views…|ビュー読み込み中…|상품 보기 불러오는 중…
正面|Front|正面|정면
右前方|Front right|右前|오른쪽 앞
右側|Right|右側|오른쪽
右後方|Back right|右後|오른쪽 뒤
背面|Back|背面|뒷면
左後方|Back left|左後|왼쪽 뒤
左側|Left|左側|왼쪽
左前方|Front left|左前|왼쪽 앞
向左旋轉|Rotate left|左に回転|왼쪽 회전
向右旋轉|Rotate right|右に回転|오른쪽 회전
自動旋轉|Auto rotate|自動回転|자동 회전
暫停旋轉|Pause rotation|回転停止|회전 일시정지
招牌布丁、焦糖布丁拿鐵、鮮萃咖啡粒、氣泡飲與手作蛋糕。把甜蜜帶入日常。|Signature pudding, caramel pudding latte, coffee bites, sparkling drinks and cakes. Bring sweetness into your day.|看板プリン、プリンラテ、コーヒーバイツ、ソーダ、手作りケーキ。日常に甘いひとときを。|시그니처 푸딩, 푸딩 라떼, 커피 바이트, 에이드와 수제 케이크. 일상에 달콤함을 더하세요.
布丁造型鮮萃咖啡粒|Pudding-shaped coffee bites|プリン型コーヒーバイツ|푸딩 모양 커피 바이트
把 PURU 的布丁輪廓融入咖啡粒與粉紅禮盒，規劃為沖泡型咖啡商品，讓早晨的第一杯咖啡也能充滿驚喜。|PURU-shaped coffee bites in a pink gift box, designed for easy brewing and a surprising first cup.|PURU 型のコーヒーバイツをピンクのギフト箱に。手軽に淹れて朝の一杯を楽しく。|PURU 모양의 커피 바이트를 분홍 선물 상자에 담아 간편하고 즐거운 아침 커피를 제안합니다.
10 入精裝盒 · NT$ 450｜商品開發提案，實際沖泡規格待確認。|10-piece gift box · NT$450. Concept; brewing specifications pending.|10個入ギフト箱 · NT$450。商品案で抽出仕様は未確定。|10개 선물 상자 · NT$450. 개발 제안이며 추출 사양 미정.
查看商品概念|View product concept|商品コンセプトを見る|상품 콘셉트 보기
甜點與飲品全系列|Desserts and drinks|スイーツ＆ドリンク|디저트와 음료
價格參考 CAMA Café 價位帶擬定，以新台幣計價；尚未正式販售。|Proposed TWD prices benchmarked against CAMA Café; not officially on sale.|CAMA Café の価格帯を参考にした予定価格（台湾ドル）。未発売です。|CAMA Café 가격대를 참고한 대만 달러 제안 가격이며 아직 판매하지 않습니다.
品牌擬定售價，尚未正式販售。|Proposed price; not officially on sale.|予定価格・未発売。|제안 가격 · 미판매.
轉一轉，把今天的小幸運ㄉㄨㄞ出來。每顆扭蛋藏著一位 PURU 和一張專屬優惠券。|Turn the knob and discover today's little luck. Every capsule holds a PURU and a special coupon.|回して今日の小さな幸運を。カプセルには PURU と特別なクーポンが入っています。|돌려서 오늘의 작은 행운을 만나세요. 캡슐마다 PURU와 특별 쿠폰이 들어 있어요.
今天會遇見哪一位 PURU？|Which PURU will you meet today?|今日はどの PURU に会えるかな？|오늘은 어떤 PURU를 만날까요?
點一下旋鈕，扭出今日小幸運！|Turn the knob for today's little luck!|ノブを回して今日の幸運を！|손잡이를 돌려 오늘의 행운을!
今天的小幸運，等你來扭！|Today's little luck is waiting!|今日の幸運が待っています！|오늘의 작은 행운이 기다려요!
展示版免費不限次數，收集 6 種甜點守護精靈。|Free unlimited demo draws. Collect six dessert guardians.|無料のデモで何度でも。6種類の守護精霊を集めよう。|무료 무제한 체험으로 6종 디저트 수호 캐릭터를 모아요.
ㄉㄨㄞ一下，試試今日手氣！|Jiggle and test your luck!|ぷるんと運試し！|탱글, 오늘의 운을 시험해요!
ㄉㄨㄞ、ㄉㄨㄞ，幸運正在路上……|Jiggle, jiggle, luck is on its way…|ぷるぷる、幸運がやってくる…|통통, 행운이 오는 중…
扭蛋出來囉！點開它看看是誰。|A capsule arrived! Open it to see who it is.|カプセルが出たよ！開けてみよう。|캡슐이 나왔어요! 열어 보세요.
今天的幸運已經來了！|Today's luck is here!|今日の幸運が来た！|오늘의 행운이 왔어요!
打開扭蛋，就能獲得吉祥物與優惠券。|Open the capsule for a mascot and coupon.|開けるとキャラクターとクーポンを獲得。|캡슐을 열면 캐릭터와 쿠폰을 얻어요.
打開我的幸運扭蛋|Open my lucky capsule|カプセルを開ける|행운 캡슐 열기
還想試試手氣？再轉一次旋鈕吧！|Try your luck again? Turn the knob!|もう一度運試し？ノブを回そう！|다시 도전할까요? 손잡이를 돌리세요!
再ㄉㄨㄞ一次！|Jiggle again!|もう一度！|다시 뽑기!
測試版・免費不限次數重抽|Demo · unlimited free draws|デモ・何度でも無料|체험판 · 무료 무제한
我的幸運 PURU|My lucky PURU|私のラッキー PURU|나의 행운 PURU
我的優惠券|My coupons|マイクーポン|내 쿠폰
抽中後即可出示，免等候開獎。|Show your coupon right after drawing.|当たったらすぐ提示できます。|당첨 즉시 쿠폰을 보여줄 수 있어요.
幸運券正在扭蛋裡等你。|Your lucky coupon is waiting in a capsule.|カプセルの中でクーポンが待っています。|캡슐 속 쿠폰이 기다리고 있어요.
去抽幸運扭蛋|Draw a lucky capsule|カプセルを引く|행운 캡슐 뽑기
已收藏|Collected|コレクション済み|수집 완료
尚未解鎖|Locked|未獲得|미획득
隱藏版！|Secret edition!|シークレット！|시크릿!
今日幸運吉祥物|Today's lucky mascot|今日のラッキーキャラ|오늘의 행운 캐릭터
立即出示・展示券|Show now · Demo coupon|今すぐ提示・デモ券|지금 제시 · 체험 쿠폰
出示優惠券|Show coupon|クーポンを提示|쿠폰 제시
出示我的優惠券|Show my coupon|クーポンを提示|내 쿠폰 제시
可出示（展示）|Ready to show (demo)|提示可能（デモ）|제시 가능 (체험)
已模擬核銷|Demo redeemed|デモ利用済み|체험 사용 완료
已過期|Expired|期限切れ|만료
模擬店員核銷|Simulate redemption|利用シミュレーション|사용 시뮬레이션
此券僅供網站功能示範，並非真實商家票券。|Demo coupon only; not a real merchant voucher.|機能デモ用。実店舗のクーポンではありません。|기능 체험용으로 실제 매장 쿠폰이 아닙니다.
目前為網站展示版：開放不限次數免費重抽；有效期 7 天與優惠金額皆為示範規則。收藏及票券只儲存在此瀏覽器；尚未連接真實門市、付款或優惠核銷系統，不能作為實際折抵憑證。|Demo: unlimited free draws; seven-day validity and discounts are examples. Collections and tickets stay in this browser. No store, payment or redemption integration; not valid for real discounts.|デモ版：無料で何度でも抽選可能。7日間の有効期限と割引は例です。保存はブラウザー内のみ。店舗・決済と未連携で実際の割引には使えません。|체험판: 무료 무제한 뽑기. 7일 유효기간과 할인은 예시입니다. 브라우저에만 저장되며 실제 매장, 결제 및 사용 시스템과 연결되지 않습니다.
好運|Luck|幸運|행운
人緣|Connection|良縁|인연
平靜|Calm|安らぎ|평온
勇氣|Courage|勇気|용기
療癒|Comfort|癒し|힐링
驚喜|Surprise|驚き|놀라움
原味布丁|Original pudding|プレーンプリン|오리지널 푸딩
莓果|Berry|ベリー|베리
抹茶|Matcha|抹茶|말차
金皇冠・隱藏版|Golden crown · Secret|金の王冠・シークレット|황금 왕관 · 시크릿
經典焦糖布丁|Caramel Pudding|カラメルプリン|캐러멜 푸딩
抹茶布丁|Matcha Pudding|抹茶プリン|말차 푸딩
雪花餅|Snowflake Crisps|スノーフレーククリスプ|스노플레이크 크리스프
熔岩布朗尼|Lava Brownie|フォンダンブラウニー|라바 브라우니
冰皮月餅|Snow Skin Mooncake|スノースキン月餅|스노스킨 월병
聖誕樹布朗尼|Christmas Tree Brownie|クリスマスツリーブラウニー|크리스마스 트리 브라우니
奶油曲奇餅|Butter Cookies|バタークッキー|버터 쿠키
甜甜圈|Doughnut|ドーナツ|도넛
粉紅甜甜圈|Pink Doughnut|ピンクドーナツ|핑크 도넛
皇冠杯子蛋糕|Crown Cupcakes|王冠カップケーキ|왕관 컵케이크
巴斯克乳酪蛋糕|Basque Cheesecake|バスクチーズケーキ|바스크 치즈케이크
巴斯克蛋糕|Basque Cheesecake|バスクチーズケーキ|바스크 치즈케이크
草莓鮮奶油蛋糕|Strawberry Cream Cake|苺ショートケーキ|딸기 생크림 케이크
PURU 造型鮮萃咖啡粒|PURU Coffee Bites|PURU コーヒーバイツ|PURU 커피 바이트
布丁氣泡飲|Pudding Soda|プリンソーダ|푸딩 에이드
莓果氣泡飲|Berry Sparkling Soda|ベリーソーダ|베리 에이드
抹茶拿鐵|Matcha Latte|抹茶ラテ|말차 라떼
鮮奶茶|Fresh Milk Tea|ミルクティー|밀크티
焦糖布丁拿鐵|Caramel Pudding Latte|カラメルプリンラテ|캐러멜 푸딩 라떼
千層蛋糕|Vanilla Mille Crêpe|ミルクレープ|밀크 크레이프
PURU 絨毛吊飾|PURU Plush Charm|PURU ぬいぐるみチャーム|PURU 인형 키링
PURU 壓克力吊飾|PURU Acrylic Keyring|PURU アクリルキーホルダー|PURU 아크릴 키링
PURU 帆布袋|PURU Canvas Tote|PURU トートバッグ|PURU 에코백
PURU 咖啡杯|PURU Ceramic Mug|PURU マグカップ|PURU 머그컵
PURU 角色貼紙組|PURU Sticker Set|PURU ステッカーセット|PURU 스티커 세트
背景音樂|Background music|BGM|배경 음악
開啟背景音樂|Turn on music|音楽オン|음악 켜기
關閉背景音樂|Turn off music|音楽オフ|음악 끄기
開啟音效|Turn on sound effects|効果音オン|효과음 켜기
關閉音效|Turn off sound effects|効果音オフ|효과음 끄기
音效開啟|Sound effects on|効果音オン|효과음 켜짐
音效關閉|Sound effects off|効果音オフ|효과음 꺼짐
已加入我的甜點收藏|Recipe saved|お気に入りに追加|즐겨찾기 추가
已移除收藏|Recipe removed|お気に入り解除|즐겨찾기 해제
關閉|Close|閉じる|닫기
選擇語言|Language|言語|언어
主要導覽|Main navigation|メインナビ|주 메뉴
展開導覽|Open navigation|メニューを開く|메뉴 열기
我的收藏|Favorites|お気に入り|즐겨찾기`;
table.split('\n').forEach(line=>addTranslations(...line.split('|')));
const ingredients=`雞蛋|Eggs|卵|달걀
全脂鮮奶|Whole milk|全乳|전지우유
細砂糖（布丁）|Caster sugar (pudding)|グラニュー糖（プリン）|설탕 (푸딩)
細砂糖（焦糖）|Caster sugar (caramel)|グラニュー糖（カラメル）|설탕 (캐러멜)
水（焦糖）|Water (caramel)|水（カラメル）|물 (캐러멜)
無鹽奶油|Unsalted butter|無塩バター|무염 버터
棉花糖|Marshmallows|マシュマロ|마시멜로
奶粉|Milk powder|粉ミルク|분유
小圓餅乾|Small crackers|丸いクラッカー|작은 크래커
蔓越莓乾|Dried cranberries|ドライクランベリー|말린 크랜베리
堅果|Nuts|ナッツ|견과류
黑巧克力|Dark chocolate|ダークチョコレート|다크 초콜릿
砂糖|Sugar|砂糖|설탕
細砂糖|Caster sugar|グラニュー糖|고운 설탕
低筋麵粉|Cake flour|薄力粉|박력분
高筋麵粉|Bread flour|強力粉|강력분
可可粉|Cocoa powder|ココアパウダー|코코아 가루
糯米粉|Glutinous rice flour|もち米粉|찹쌀가루
在來米粉|Rice flour|うるち米粉|쌀가루
澄粉|Wheat starch|浮き粉|밀 전분
牛奶|Milk|牛乳|우유
植物油|Vegetable oil|植物油|식물성 오일
熟豆沙餡|Cooked bean paste|あんこ|팥소
裝飾糖霜|Decorating icing|アイシング|아이싱
糖粉|Powdered sugar|粉糖|슈거 파우더
蛋液|Beaten egg|溶き卵|달걀물
酵母|Yeast|イースト|이스트
鹽|Salt|塩|소금
鮮奶油|Heavy cream|生クリーム|생크림
奶油乳酪|Cream cheese|クリームチーズ|크림치즈
草莓|Strawberries|いちご|딸기`;
ingredients.split('\n').forEach(line=>addTranslations(...line.split('|')));
// English detail text for all ten cookbooks; Japanese/Korean use English for detailed instructions.
const recipeEnglish=[
["A silky pudding with bittersweet caramel: the beginning of PURU.","Caramel: heat sugar and water over medium-low heat until amber, then immediately pour into heatproof cups. Beware of hot caramel.","Gently mix eggs and sugar. Warm milk, gradually stir it into the eggs, and strain twice.","Pour into pudding cups, cover with foil, place in a deep baking pan and fill halfway up the cups with hot water.","Preheat to 150°C. Bake in a water bath for 35–45 minutes, until the center is set but jiggles slightly.","Cool, refrigerate promptly for at least 4 hours, loosen around the edges and invert.","Bake gently in a water bath and strain the custard without introducing too many bubbles for a smoother texture.","Refrigerate sealed; best within 2 days."],
["Milky, soft and crisp: an easy little gift for friends.","Melt butter over low heat. Add marshmallows and stir until melted.","Turn off heat. Mix in milk powder, then crackers, dried fruit and nuts.","Press flat in a parchment-lined pan. Cool, cut and dust lightly with milk powder if desired.","Do not overheat the marshmallows or the crisps may harden.","Keep sealed in a cool dry place; best within 3 days."],
["Rich chocolate and a soft center, a bite of happiness.","Reserve six small chocolate pieces for filling; melt the rest with butter over a water bath.","Mix eggs and sugar. Add melted chocolate and butter, then sift in dry ingredients and combine.","Pour into molds and place one piece of chocolate in each center.","Bake at 170°C for 20–25 minutes until the cake center is fully cooked but the chocolate filling remains soft.","The molten center comes from chocolate pieces, not undercooked batter.","Refrigerate sealed for 2–3 days; allow to warm slightly before serving."],
["Soft snow skin with delicate filling, a sweet Mid-Autumn treat.","Mix flours, milk, sugar and oil. Strain.","Pour into a heatproof container and steam for about 25 minutes until fully cooked, with no raw flour.","Cool, knead smooth, and divide the skin and bean paste into eight portions each.","Wrap the filling, press into a mooncake mold, then chill before serving.","Use cooked glutinous rice flour to prevent sticking; keep your hands clean.","Refrigerate sealed; best within 2 days."],
["Turn brownies into cute Christmas trees and decorate with friends!","Melt chocolate and butter. Mix eggs and sugar, then combine.","Sift in the flour, mix, and pour into a square mold.","Bake at 170°C for 22–28 minutes until cooked. Cool completely, then cut into triangles.","Pipe tree outlines with icing and decorate to your liking.","Cool completely before decorating so the icing does not melt.","Refrigerate sealed for about 2–3 days."],
["Buttery and crisp, a café afternoon treat made with simple ingredients.","Soften butter at room temperature and beat with powdered sugar until fluffy.","Gradually add beaten egg, sift in flour and mix into a soft dough.","Pipe cookie shapes and refrigerate for 15 minutes.","Bake at 170°C for 15–20 minutes until edges are golden.","Butter should be soft but not melted so piped patterns hold.","Cool and seal; best within about 5 days."],
["Fluffy dough with pink icing makes joy into a circle.","Mix and knead all ingredients except butter, then knead in butter until elastic.","Let rise until doubled, roll out and cut rings.","Proof for about 30 minutes until fluffy.","Keep oil at about 170°C; fry carefully in batches until golden on both sides and cooked inside, then drain and cool.","Dip in icing to taste.","Take care around hot oil; never add water or overfill the pot.","Best eaten the same day; seal and enjoy promptly."],
["A soft little cake crowned with cream celebrates everyday moments.","Whisk eggs and sugar until ribbons remain briefly.","Gently fold in sifted flour, melted butter and milk.","Divide into paper cups and bake at 170°C for 18–22 minutes until fully cooked.","Cool, pipe whipped cream and decorate with clean edible decorations.","Fold gently to avoid deflating the batter.","Refrigerate due to cream; best within 1–2 days."],
["Deep caramelized crust and rich, smooth cheesecake.","Mix room-temperature cream cheese and sugar until smooth. Gradually add eggs.","Add cream and sifted flour, strain, then pour into a lined 6-inch pan.","Bake at 220°C for 25–30 minutes until deeply browned and the center is set with a slight wobble.","Cool, refrigerate promptly for at least 4 hours and slice.","Room-temperature ingredients reduce cheese lumps.","Refrigerate sealed; best within 2–3 days."],
["Fresh strawberry and delicate sponge for a pink dessert moment.","Whisk eggs and sugar. Fold in sifted flour, then butter and milk.","Pour into a 6-inch pan and bake at 170°C for 25–30 minutes, until a skewer emerges without wet batter.","Cool, remove from pan, slice horizontally and whip the cream.","Layer cream and washed, dried strawberries. Frost and decorate.","Dry strawberries before decorating to reduce moisture.","Refrigerate; best within 1–2 days."]
];
recipes.forEach((r,i)=>{const a=recipeEnglish[i];[r.desc,...r.steps,r.tip,r.keep].forEach((s,k)=>addTranslations(s,a[k]))});
const productEnglish=[
"Smooth egg custard with bittersweet caramel.","Matcha fragrance balanced with silky milk.","Little pudding-shaped coffee bites in a pink gift box. A proposed instant-brewing product, no coffee machine needed.","Fluffy doughnut coated with pink icing.","Celebrate an ordinary day with a tiny crown.","Crumbly butter cookies, perfect with coffee.","Rich chocolate for a sweet afternoon.","Sweet caramel pudding aroma and sparkling refreshment with a little PURU pudding.","Strawberries, blueberries and clear bubbles for a sweet-tart pink afternoon.","Fragrant matcha and layered fresh milk.","A fragrant tea blended with fresh milk.","Soft crêpe layers with delicate cream.","A deeply toasted top, rich cheese and silky filling.","Caramel pudding aroma in espresso and fresh milk, with a smooth caramel finish."
];menu.forEach((p,i)=>{addTranslations(p.desc,productEnglish[i]);addTranslations(p.notes,["Concept item; contains eggs and milk. Recipe details pending.","Concept; allergens and specifications pending.","Concept; brewing method, ingredients and specifications pending.","Concept; may contain wheat, milk and eggs.","Concept; may contain wheat, milk and eggs.","Concept; may contain wheat, milk and eggs.","Concept; may contain wheat, dairy and eggs.","Concept; may contain eggs and dairy; recipe and serving size pending.","Concept; recipe and serving size pending.","Concept; contains dairy; recipe and serving size pending.","Concept; contains dairy; recipe and serving size pending.","Concept; may contain dairy, wheat and eggs; specifications pending.","Concept; may contain dairy and eggs; specifications pending.","Concept; contains dairy; recipe and volume pending."][i]);});
const merchDetail=[
["奶油白短絨毛、黑色立體皇冠、大湯匙與銀色吊環。","Creamy white plush, black crown, large spoon and silver ring."],
["透明粉紅壓克力與白色角色輪廓，掛上包包就能帶 PURU 一起冒險。","Transparent pink acrylic and a white mascot outline. Take PURU on your bag."],
["奶油色帆布搭配粉紅提把，讓日常收納充滿甜蜜。","Cream canvas with pink handles for sweet everyday storage."],
["奶油白杯身、粉色把手與角色印刷，為每天的咖啡時光加點快樂。","Cream mug, pink handle and mascot print for joyful coffee time."],
["布丁小店長的可愛身影，收錄皇冠、湯匙及原創角色圖案。","Original mascot, crown and spoon sticker designs."],
["約 10–12 cm｜短絨毛與金屬配件（概念）","Approx. 10–12 cm · plush and metal (concept)"],
["約 6 cm｜透明壓克力、銀色扣環（概念）","Approx. 6 cm · acrylic and silver clasp (concept)"],
["約 34 × 36 cm｜棉帆布（概念）","Approx. 34 × 36 cm · cotton canvas (concept)"],
["約 300 ml｜陶瓷（概念）","Approx. 300 ml · ceramic (concept)"],
["約 A6｜霧面貼紙（概念）","Approx. A6 · matte stickers (concept)"]
];merchDetail.forEach(a=>addTranslations(...a));
const fortuneEnglish=[
["Luck is jiggling toward you! Take a brave little step today.","NT$20 off Caramel Pudding"],
["Share your charm with the world; unexpected warmth will come back to you.","10% off Berry Sparkling Soda"],
["It's okay to slow down. Give yourself a cup of matcha and listen to your heart.","NT$20 off Matcha Latte"],
["Like a brownie, firm outside and soft inside. You're braver than you think.","NT$15 off Lava Brownie"],
["Today doesn't have to be perfect. Enjoy milk tea and give yourself a hug.","NT$15 off Fresh Milk Tea"],
["You're shining! You deserve a special surprise today.","20% off any single dessert"]
];fortuneCharacters.forEach((c,i)=>{addTranslations(c.msg,fortuneEnglish[i][0]);addTranslations(c.benefit,fortuneEnglish[i][1])});
const originals=new WeakMap(),attrOriginals=new WeakMap();
function translated(text){
 if(siteLanguage==='zh'||!text||!/[\u3400-\u9fffㄉㄨㄞ]/.test(text))return text;
 const idx={en:0,ja:1,ko:2}[siteLanguage]??0;
 const clean=text.trim(),exact=words.get(clean);
 if(exact)return text.replace(clean,()=>exact[idx]);
 // Preserve amounts, symbols, and labels in mixed strings.
 let result=clean;
 const time=result.match(/^(約 )?(\d+) (分鐘|小時)(＋冷藏)?$/);
 if(time){const n=time[2],hr=time[3]==='小時';return ({en:(time[1]?'Approx. ':'')+n+(hr?' hr':' min')+(time[4]?' + chill':''),ja:(time[1]?'約 ':'')+n+(hr?'時間':'分')+(time[4]?'＋冷蔵':''),ko:(time[1]?'약 ':'')+n+(hr?'시간':'분')+(time[4]?' + 냉장':'')})[siteLanguage]}
 const parts=clean.split(' · ');if(parts.length>1)return parts.map(translated).join(' · ');
 const patterns=[
 [/^第 (\d+)–(\d+) 頁 \/ 共 (\d+) 頁$/,m=>({en:'Pages '+m[1]+'–'+m[2]+' / '+m[3],ja:m[1]+'–'+m[2]+'ページ / 全'+m[3],ko:m[1]+'–'+m[2]+'쪽 / '+m[3]+'쪽'})[siteLanguage]],
 [/^(約 |份量：|目前份量：)([\d.]+) 份$/,m=>({en:'Serves '+m[2],ja:m[2]+'人分',ko:m[2]+'인분'})[siteLanguage]],
 [/^([\d.]+) 顆$/,m=>m[1]+({en:' pcs',ja:' 個',ko:' 개'})[siteLanguage]],
 [/^已收藏 (\d+) \/ (\d+)$/,m=>translated('已收藏')+' '+m[1]+' / '+m[2]],
 [/^有效至 (.+)$/,m=>({en:'Valid until ',ja:'有効期限 ',ko:'유효 기간 '})[siteLanguage]+m[1]],
 [/^今日幸運・(.+)$/,m=>({en:'Today’s luck · ',ja:'今日の幸運・',ko:'오늘의 행운 · '})[siteLanguage]+translated(m[1])],
 [/^幸運甜點／(.+)$/,m=>({en:'Lucky treat / ',ja:'ラッキースイーツ／',ko:'행운 디저트 / '})[siteLanguage]+translated(m[1])],
 [/^♪ (音效開啟|音效關閉)$/,m=>'♪ '+translated(m[1])]
 ];
 for(const [p,f] of patterns){const m=clean.match(p);if(m)return f(m)}
 // Translate known labels in longer generated accessibility labels.
 for(const [key,values] of [...words].sort((a,b)=>b[0].length-a[0].length)){if(key.length>1&&result.includes(key))result=result.replaceAll(key,values[idx]);}
 return result===clean?text:text.replace(clean,()=>result);
}
let observer,localizing=false;
function localizePage(){
 if(localizing)return;localizing=true;observer?.disconnect();
 const root=document.body,walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement?.closest('script,style,textarea,code,.curl-strip')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});
 let n;while(n=walker.nextNode()){
  let rec=originals.get(n);if(!rec||n.nodeValue!==rec.last)rec={source:n.nodeValue,last:n.nodeValue};
  let next=translated(rec.source);if(n.nodeValue!==next)n.nodeValue=next;rec.last=next;originals.set(n,rec)
 }
 root.querySelectorAll('[aria-label],[title],[placeholder],[alt],[aria-valuetext]').forEach(el=>{
   let rec=attrOriginals.get(el)||{};for(const key of ['aria-label','title','placeholder','alt','aria-valuetext']){
    if(!el.hasAttribute(key))continue;let now=el.getAttribute(key);if(!rec[key]||rec[key].last!==now)rec[key]={source:now,last:now};let next=translated(rec[key].source);if(next!==now)el.setAttribute(key,next);rec[key].last=next;
   }attrOriginals.set(el,rec)
 });
 const el=document.querySelector('.translation-note');
 if(el)el.remove();
 if(siteLanguage==='ja'||siteLanguage==='ko'){
  const app=document.querySelector('#app');if(app&&!document.body.classList.contains('welcome-route')){
   const notice=document.createElement('p');notice.className='translation-note';notice.textContent=siteLanguage==='ja'?'詳細のレシピ・商品説明の一部は英語で表示されます。':'상세 레시피 및 상품 설명 일부는 영어로 표시됩니다.';app.append(notice);
  }
 }
 document.documentElement.lang={zh:'zh-Hant',en:'en',ja:'ja',ko:'ko'}[siteLanguage];localizing=false;
 observer?.observe(root,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['aria-label','title','placeholder','alt','aria-valuetext']});
}
function setSiteLanguage(lang){if(!['zh','en','ja','ko'].includes(lang))return;siteLanguage=lang;try{localStorage.setItem('puru-language',lang)}catch{}localizePage();if(typeof syncSiteControls==='function')syncSiteControls()}
observer=new MutationObserver(()=>localizePage());
observer.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['aria-label','title','placeholder','alt','aria-valuetext']});
