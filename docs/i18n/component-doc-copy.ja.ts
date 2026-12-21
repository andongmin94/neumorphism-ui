import { defineComponentDocCopy } from "@/i18n/component-doc-copy";

export const componentDocCopyJa = defineComponentDocCopy({
  "image-card": {
    summary: "画像と説明を1つの raised surface にまとめるコンテンツカード。",
    description:
      "標準の img と figure/figcaption の意味を保ったまま、画像と説明をニューモーフィズム surface にまとめます。画像の読み込みや最適化はアプリやフレームワーク側が担当します。",
    props: [
      "表示する画像 URL です。",
      "画像の目的を説明する代替テキストです。",
      "任意の figcaption コンテンツです。",
      "既定の aspect と object-fit スタイルを拡張します。",
      "figure に標準 HTML 属性を渡します。children は画像の後、caption の前に表示します。",
    ],
    accessibility: [
      "情報を伝える画像には意味のある alt を、装飾画像には空の alt を使用します。",
      "caption は画像に関連する説明に使い、無関係な操作やナビゲーションの代替にしません。",
      "画像最適化が必要なフレームワークでは、インストール後の source を編集して画像コンポーネントを置き換えられます。",
    ],
  },
  marquee: {
    summary: "一時停止と reduced-motion に対応した繰り返し情報ストリップ。",
    description:
      "連続表示のため項目を視覚的に複製しますが、2つ目は aria-hidden で支援技術から除外します。Pause/Resume で停止でき、prefers-reduced-motion では自動的にアニメーションを止めます。",
    props: [
      "繰り返し表示する項目一覧です。",
      "1周期の秒数を指定します。",
      "最初から停止状態で開始します。",
      "繰り返し情報領域のアクセシブル名です。",
      "動作制御ボタンのアクセシブル名をローカライズします。",
    ],
    accessibility: [
      "2つ目の視覚的コピーは aria-hidden にして同じ項目を二重に読み上げないようにします。",
      "モーションが有効な場合は一時停止・再開ボタンを表示します。aria-label は次に実行する操作に合わせて pauseLabel または resumeLabel に切り替わります。",
      "prefers-reduced-motion では最初の項目集合を折り返してすべて表示し、アニメーションを停止してコピーと操作ボタンを非表示にします。",
    ],
  },
  sidebar: {
    summary: "デスクトップの折りたたみとモバイル Sheet を備えたアプリケーションナビゲーション。",
    description:
      "SidebarProvider が desktop・mobile 状態を管理します。Ctrl/Cmd+B は、その Provider のコンテンツ（モバイル Sheet を含む）にフォーカスがあるときに対応する Sidebar を切り替えます。デスクトップでは offcanvas または icon 幅に折りたたみ、モバイルでは既存の Sheet を再利用します。メニュー、tooltip、focus は既存のニューモーフィズム token を使います。",
    props: [
      "デスクトップ sidebar の初期または controlled 開閉状態を管理します。",
      "デスクトップでは offcanvas は折りたたむと非表示になり、icon はアイコン幅を維持します。none は全幅とメニューの文字を維持します。",
      "配置する側と surface 表現を選びます。",
      "折りたたみボタンのアクセシブル名をローカライズします。",
      "現在位置の表示と icon 折りたたみ時の tooltip を提供します。",
      "既定の main はページの主要コンテンツ領域です。別の main 内に埋め込む例では render={<div />} を使用します。",
    ],
    accessibility: [
      "ナビゲーションリンクには実際の移動先と読み取れる名前を与え、現在位置には isActive を使用します。",
      "icon 幅に折りたたんでもアクセシブル名を維持し、tooltip は名前の代替ではなく補助にします。",
      "モバイル Sidebar は modal Sheet として Escape で閉じます。Ctrl または Command+B は、その Provider のコンテンツやモバイル Sheet にフォーカスがあるときだけ動作し、入力欄、文字変換中、処理済みのキーイベントはそのままにします。",
    ],
  },
  carousel: {
    summary: "タッチ、ボタン、方向キーで移動する連続コンテンツビュー。",
    description:
      "スクロール位置とドラッグは Embla Carousel に任せ、ニューモーフィズムはスライド表面と操作ボタンに限定します。先頭と末尾では前後ボタンが自動的に無効になります。",
    props: [
      "スクロール軸と対応する方向キー操作を指定します。",
      "loop や align などの Embla オプションを渡します。",
      "外部連携用に Embla API インスタンスを受け取ります。",
      "1つのスライドの実コンテンツを配置します。",
      "前後ボタンのアクセシブル名をローカライズします。",
      "既定の矢印を独自のアイコンやテキストに置き換えます。アクセシブル名は label または aria-label で指定します。",
    ],
    accessibility: [
      "Carousel に aria-label または aria-labelledby で領域の目的を指定します。",
      "各スライドは group と carousel slide の説明を使用し、端では移動ボタンが disabled を公開します。disabled でボタンを無効にできますが、false で移動できない境界を解除することはできません。",
      "横方向は左右キー、縦方向は上下キーで移動できます。",
    ],
  },
  resizable: {
    summary: "ポインターとキーボードで比率を調整できる分割パネル。",
    description:
      "サイズ計算と separator のアクセシビリティは react-resizable-panels に任せます。ニューモーフィズムはパネル境界と handle の表面だけを担当します。",
    props: [
      "パネルの分割方向を指定します。",
      "初期パネルサイズを指定します。",
      "パネルが縮小・拡大できる範囲を制限します。",
      "children がない場合、separator 中央に既定の grip を表示します。",
      "既定の grip を独自のアイコンやテキストに置き換えます。装飾コンテンツには aria-hidden を指定し、handle にアクセシブル名を指定します。",
      "separator を表示したままリサイズを無効にします。",
    ],
    accessibility: [
      "ResizableHandle はライブラリの separator 意味と現在値を使用するため、偽の slider を追加しません。",
      "キーボード利用者は separator にフォーカスし、方向キーでパネルサイズを変更できます。",
      "視覚的 grip は aria-hidden とし、操作の意味は separator 自体が担当します。",
    ],
  },
  "input-otp": {
    summary: "1つの実入力と複数の表示スロットを組み合わせた認証コード入力。",
    description:
      "フォーカス、貼り付け、自動移動は input-otp に任せ、表示スロットだけをニューモーフィズム表面で装飾します。複数の枠が見えてもアクセシビリティツリーとフォーム値は1つの入力のままです。",
    props: [
      "許可する認証コードの長さを指定します。",
      "controlled または初期 uncontrolled のコード値を指定します。",
      "コード全体の値が変わると呼び出されます。",
      "スロットグループを囲む外側のコンテナを拡張します。",
      "コード全体のどの位置をこの表示スロットに出すか指定します。",
    ],
    accessibility: [
      "InputOTP に認証コードの目的を説明する aria-label または関連付けた label を指定します。",
      "複数スロットが見えても、文字ごとに textbox を公開せず実入力は1つに保ちます。",
      "貼り付けやキーボード入力を妨げず、エラーは別の説明テキストに関連付けます。",
    ],
  },
  drawer: {
    summary: "スワイプで閉じられる下部・側面のタスクパネル。",
    description:
      "Base UI Drawer のジェスチャーとフォーカス管理を使用します。Sheet が固定タスクパネルなのに対し、Drawer はスワイプで閉じたり別方向から開いたりする一時的なタッチ向け表面に適しています。",
    props: [
      "開閉とスワイプの方向を指定します。",
      "Drawer の開閉状態を制御します。",
      "縦方向 Drawer の停止位置の高さです。0〜1 の数値はビューポートの高さの割合、1 を超える数値は px です。文字列には '148px' や '30rem' のように px/rem を指定します。",
      "既存の Button などを trigger として合成します。",
      "方向とジェスチャー動作を維持しながらパネルのスタイルを拡張します。",
    ],
    accessibility: [
      "DrawerTitle と DrawerDescription で開いたパネルの目的を支援技術へ伝えます。",
      "モーダル Drawer は背景とフォーカスを分離し、Escape で閉じられるようにします。",
      "スワイプだけを閉じる手段にせず、DrawerClose のような明示的な操作も用意します。",
    ],
  },
  "context-menu": {
    summary: "ポインター位置で開く操作メニュー。チェック、ラジオ、サブメニューに対応します。",
    description:
      "Base UI のポインターアンカーとキーボード操作を維持し、ポップアップを浮いたニューモーフィズム表面で表現します。通常項目、チェック、ラジオ、サブメニュー、破壊的操作を組み合わせられます。",
    props: [
      "メニューの開閉状態を制御します。",
      "ポインターを基準に位置と間隔（px）を指定します。既定では dir または DirectionProvider に従い、LTR は右、RTL は左に開きます。sideOffset 関数は anchor・positioner の width と height、side、align を受け取り、間隔を返します。",
      "サブメニューも読み方向に従って開き、side で優先方向を変更できます。sideOffset は間隔（px）で、関数の場合は anchor・positioner の width と height、side、align を受け取り、間隔を返します。",
      "項目を表示したまま実行できない状態にします。",
      "チェック可能な項目の状態を制御します。",
      "ContextMenuRadioItem.value と一致する値を使います。変更コールバックは値と eventDetails を受け取ります。",
    ],
    accessibility: [
      "ContextMenuTrigger はポインターとキーボードの両方で理解できる対象にします。",
      "開いたメニューは方向キーで移動し、Enter または Space で実行、Escape で閉じます。",
      "破壊的な操作は色だけでなく明確な文言でも示します。",
    ],
  },
  command: {
    summary: "検索とキーボード選択を組み合わせたコマンドパレットとクイックナビゲーション。",
    description:
      "cmdk のフィルタリング、アクティブ項目、キーボード操作を維持し、入力を inset、選択項目を押し込まれた表面で表現します。CommandDialog で既存の Dialog と組み合わせられます。",
    props: [
      "cmdk の組み込み検索フィルタを使用するか指定します。",
      "現在アクティブな項目を制御します。",
      "検索文字列を制御するか uncontrolled 入力として使います。",
      "項目の検索値と選択時のコールバックを指定します。",
      "検索結果には残しつつ選択できない状態にします。",
    ],
    accessibility: [
      "CommandInput に検索目的を示す placeholder または aria-label を指定します。",
      "方向キーで項目を移動し Enter で選択できます。可視フォーカスを維持してください。",
      "結果がない場合は CommandEmpty で明示的な空状態を示します。",
    ],
  },
  chart: {
    summary: "レスポンシブなチャート表面、ツールチップと正確なデータ表。",
    description:
      "Rechartsの軸と系列を直接組み合わせます。データは平面的に読みやすくし、周囲の表面に深度を付けます。",
    props: [
      "読みやすいタイトルと説明。",
      "同じ元データの表と開閉ラベル。",
      "記録がない場合の表示。",
      "レスポンシブコンテナに描画するRechartsチャート。",
      "プロット上の要約とタイトル横の操作要素。",
      "既定のニューモーフィズムスタイルを適用し、Rechartsオプションを渡します。アニメーションは既定で無効です。",
      "既定の凡例に基準線の項目を追加します。",
      "既定の凡例をカスタムレンダラーで置き換えます。基準線の項目もカスタムレンダラーが描画します。",
    ],
    accessibility: [
      "accessibilityLayer、線の形、ラベル、元データの表を併用してください。",
      "例ではアニメーションを無効にします。独自の系列のモーションはアプリで管理します。",
    ],
  },
  "navigation-menu": {
    summary: "リンクとポップアップによるキーボード対応のサイトナビゲーション。",
    description:
      "Base UIの動作を保ち、開いた状態を inset で表します。ルート内に NavigationMenuViewport を一つ配置します。",
    props: [
      "value で開いている項目の値を制御し、defaultValue で初期値を指定します。null でメニューが閉じます。",
      "開いている項目の値と eventDetails を受け取ります。メニューが閉じると値は null です。",
      "renderでフレームワークのリンクを使います。",
      "ポップアップの方向、配置、トリガーとの間隔（px）を指定します。sideOffset 関数は anchor・positioner の width と height、side、align を受け取り、間隔を返します。",
      "配置軸のオフセット（px）です。関数は sideOffset と同じ位置計算データを受け取ります。",
      "リンクを選択したときにメニューを閉じます。",
      "現在のページのリンクに選択状態のスタイルと aria-current=page を設定します。",
    ],
    accessibility: [
      "移動先には実際のhrefを使い、navに名前を付けてください。",
      "Tab、方向キー、Escapeとフォーカス表示を確認してください。",
    ],
  },
  menubar: {
    summary: "方向キーで移動するアプリケーションのコマンドメニュー。",
    description:
      "Menubarがフォーカス移動を担当し、既存のDropdown Menu部品がポップアップを担当します。",
    props: [
      "トリガーの配置とキーボード移動の方向を指定します。水平では左右キー、垂直では上下キーを使います。",
      "トリガーを無効にします。",
      "チェック項目の制御状態。",
    ],
    accessibility: [
      "ページ移動ではなくコマンドに使用し、menubarに名前を付けます。",
      "方向キーでメニューを移動します。無効な項目は実行できません。",
    ],
  },
  accordion: {
    summary: "1つずつ、または複数のセクションを同時に展開できるディスクロージャーグループ。",
    description:
      "Base UI Accordion の状態管理とアクセシビリティ上の関連付けを維持しながら、展開中の項目を inset サーフェスとして表示します。multiple モードに加え、制御・非制御の両方の使い方に対応します。",
    props: [
      "複数の項目を同時に展開できるようにします。",
      "展開中の項目を表す制御値、または非制御時の初期値の配列です。要素の型 Value をコールバックと状態に保持します。",
      "展開中の項目が変わると、Value[] とイベント情報を受け取ります。",
      "項目を識別する一意の値です。省略すると ID を自動生成します。制御時や初期展開を指定する場合はルートの値と一致させます。",
      "項目の trigger を無効にします。",
      "閉じている間も panel を DOM に保持します。",
    ],
    accessibility: [
      "Base UI が各 trigger と panel の aria-expanded および aria-controls の関連付けを管理します。",
      "Tab で trigger にフォーカスを移し、Enter または Space で項目を開閉します。",
      "AccordionTrigger は実際の button をレンダリングするため、その見出し内に別の button を配置しないでください。",
    ],
  },
  alert: {
    summary: "重要な状態や結果を読みやすく伝えるメッセージサーフェス。",
    description:
      "アイコン、タイトル、説明を整列できる組み合わせ可能な Alert です。default、success、destructive は共通の読みやすいサーフェスを維持し、指定したアイコンの色で状態を区別します。タイトルと説明でも状態を伝えてください。長い識別子や URL は狭い領域でも折り返します。",
    props: [
      "メッセージの意味と視覚的な表現を選択します。",
      "アイコン、AlertTitle、AlertDescription を配置します。",
      "既定のサーフェススタイルを拡張します。",
    ],
    accessibility: [
      "Alert は role=alert を使用し、動的に表示される重要なメッセージに適しています。",
      "初期表示時から存在する静的な案内では、role=alert による即時読み上げが不要な場合があります。必要に応じて role を上書きするか、別の container を使用してください。",
      "装飾用アイコンには aria-hidden=true を設定し、同じ意味をタイトルと説明のテキストでも伝えてください。",
    ],
  },
  avatar: {
    summary: "画像の読み込みに失敗しても fallback を維持するプロフィールサーフェス。",
    description:
      "Base UI Avatar を基盤に、画像の読み込み状態と fallback への切り替えを管理します。3つの size、ステータス badge、重なり合う group、残り人数の count を提供します。",
    props: [
      "Avatar と badge の size をまとめて変更します。",
      "表示する画像の URL です。",
      "画像が表す人物または対象を識別する代替テキストです。",
      "fallback を表示するまでの遅延時間です。",
      "ステータスの dot または小さなステータスアイコンを表示します。",
    ],
    accessibility: [
      "人物を識別する画像の alt にはその人の名前を使用します。同じ名前が隣に表示される場合は空の alt でも構いません。",
      "AvatarBadge がオンライン状態などの意味を伝える場合は、aria-label または視覚的に非表示のテキストを提供してください。",
      "AvatarGroupCount の表示用数字を aria-hidden で隠し、sr-only テキストで追加人数の意味を説明してください。",
    ],
  },
  badge: {
    summary: "状態や分類を明確に示す、簡潔なインラインラベル。",
    description:
      "5つの variant を備えた軽量な span ベースのコンポーネントです。インタラクションや暗黙の ARIA role を追加せず、視覚的な強調を提供します。",
    props: [
      "状態の強調度と色を選択します。",
      "短い状態または分類ラベルです。",
      "size、余白、色のスタイルを拡張します。",
    ],
    accessibility: [
      "Badge は既定で span としてレンダリングされるため、状態が明確に伝わるテキストを指定してください。",
      "色だけに依存せず、Ready や Failed のような明確なラベルを使用してください。",
      "操作が必要な場合は Badge 自体に event を付けず、Button または link の中に配置してください。",
    ],
  },
  breadcrumb: {
    summary: "現在のページまでの経路を意味のある順序付きリストとして表示します。",
    description:
      "nav と ol の native semantics を維持しながら、link、現在のページ、separator、省略された経路を組み合わせます。現在のページには aria-current=page が自動的に設定されます。",
    props: [
      "経路ナビゲーション領域のアクセシブルな名前です。",
      "親階層を指す実際の URL です。",
      "aria-current=page が設定される現在のページ名です。",
      "支援技術から隠される視覚的な separator です。",
    ],
    accessibility: [
      "Breadcrumb は aria-label=breadcrumb が付いた nav で、経路は順序付きの ol として表現されます。",
      "最後の項目には link ではなく BreadcrumbPage を使用し、aria-current=page を公開してください。",
      "Separator と Ellipsis は装飾要素として支援技術から隠されます。",
    ],
  },
  button: {
    summary: "raised、pressed、primary の状態を備えた主要なアクションコントロール。",
    description:
      "native button を使用して form の動作とキーボード操作を維持します。5つの variant と4つの size を提供し、pressed 状態を inset shadow で表現します。",
    props: [
      "button の意味とサーフェス上の強調度を選択します。",
      "高さと左右の padding を選択します。",
      "native button の動作を決定します。",
      "ポインターとキーボードによる操作を無効にします。",
    ],
    accessibility: [
      "native button を使用するため、Space と Enter の動作、および disabled semantics が維持されます。",
      "icon size の button には、その操作内容を説明する aria-label を必ず指定してください。",
      "ナビゲーションには Button の click handler ではなく、semantic な anchor または Link を使用してください。",
    ],
  },
  card: {
    summary:
      "コンテンツを raised、soft、inset、flat の面にまとめ、accent の面で強調するサーフェス。",
    description:
      "Header、Title、Description、Action、Content、Footer から構成する layout コンポーネントです。root は既定で div のため、コンテンツの semantics に合った見出しやインタラクティブ要素を選択してください。",
    props: [
      "サーフェスの深度と border の表現を選択します。",
      "組み合わせ可能な Card のサブコンポーネントを配置します。",
      "Header の右側に配置する action または状態領域です。",
      "既定で h3 としてレンダリングされる Card の見出しです。",
    ],
    accessibility: [
      "Card は div であり、landmark や article role を自動的には追加しません。",
      "h3 がページの見出し階層に合わない場合は、CardTitle の代わりに適切な見出し要素を使用してください。",
      "Card 全体をクリック可能にする場合は、内部に別の button や link を入れ子にしないでください。",
    ],
  },
  checkbox: {
    summary: "boolean と indeterminate の状態に対応する native checkbox。",
    description:
      "透明な native input の上にニューモーフィックなサーフェスを重ね、form 送信とブラウザーのアクセシビリティを維持します。shadcn 形式の onCheckedChange callback とともに、制御・非制御・indeterminate の各状態に対応します。",
    props: [
      "制御された checked 状態または mixed 状態です。",
      "非制御時の初期 checked 状態です。",
      "ユーザー操作後の実際の checked 状態を boolean で通知します。mixed 状態は checked で指定します。",
      "onCheckedChange より先に native checkbox の change イベントを受け取ります。",
      "input とポインターによる操作を無効にします。",
      "form 送信に使用する native checkbox 属性です。",
    ],
    accessibility: [
      "実際の input[type=checkbox] により、form 送信と Space キーによる操作が維持されます。",
      "Label の htmlFor と Checkbox の id を関連付けるか、Checkbox を label 内に配置してください。",
      "indeterminate 状態では aria-checked=mixed と DOM の indeterminate property の両方が設定されます。",
    ],
  },
  dialog: {
    summary: "フォーカスを安全に閉じ込め、元の trigger に戻すモーダルサーフェス。",
    description:
      "Base UI Dialog を基盤に Portal、Backdrop、Popup、title、description、close action を組み合わせます。primitive が Escape、外側の click、focus trap、focus restoration を処理します。",
    props: [
      "制御された open 状態、または非制御時の初期 open 状態です。",
      "open 状態が変わったときに呼び出されます。",
      "true はフォーカスを閉じ込め、背景のポインター操作とスクロールを防ぎます。false は背景操作を許可し、trap-focus はフォーカスだけを閉じ込めます。",
      "button または link に trigger／close の動作を合成します。",
      "右上に既定の close button を表示します。",
      "Backdrop の色、blur、transition を個別に拡張します。",
      "外側で pointer press しても Dialog が閉じないようにします。",
    ],
    accessibility: [
      "DialogContent 内に DialogTitle を配置し、補足説明を DialogDescription で関連付けてください。",
      "Base UI がモーダルの focus trap、Escape による終了、終了後の trigger への focus restoration を管理します。",
      "DialogFooter の cancel action を DialogClose で包み、明示的な close 動作を提供してください。",
    ],
  },
  "dropdown-menu": {
    summary: "action、selection、submenu をキーボードで移動できるコンテキストメニュー。",
    description:
      "Base UI Menu を基盤とした完全な組み合わせ可能 API です。通常項目、checkbox、radio group、label、separator、shortcut、入れ子の submenu を1つのサーフェス上にまとめます。",
    props: [
      "制御された open 状態、または非制御時の初期 open 状態です。",
      "menu の open 状態が変わったときに呼び出されます。",
      "button または link に trigger の動作を合成します。",
      "trigger を基準に popup を配置します。",
      "trigger と popup の間隔（px）です。関数は anchor・positioner の width と height、side、align を受け取り、間隔を返します。",
      "DirectionProvider に従い、LTR では右、RTL では左に開きます。side で優先する方向を変更できます。",
      "通常または destructive action のスタイルを選択します。",
      "indicator を持つ行とテキストの開始位置を揃えます。",
      "checkbox item の制御状態です。",
      "checkbox item の状態が変わったときに呼び出されます。",
    ],
    accessibility: [
      "Base UI が Arrow キー、Home、End、typeahead による移動、Escape による終了、focus restoration を処理します。",
      "各 DropdownMenuItem には明確な command label を付け、destructive action は variant だけでなく文言でも区別してください。",
      "CheckboxItem の状態は checked と onCheckedChange を使って明示的に管理してください。",
    ],
  },
  input: {
    summary: "focus と validation の状態が明確な inset の1行入力フィールド。",
    description:
      "すべての native input 属性を引き渡しながら、ニューモーフィックな inset サーフェス、file input、disabled 状態、aria-invalid 状態を一貫してスタイリングします。",
    props: [
      "email、password、file などの native input type です。",
      "制御された値、または非制御時の初期値です。",
      "期待する値の形式を伝えるための短い例です。",
      "native input の制約を設定します。",
      "エラー用の border と focus ring を有効にします。",
    ],
    accessibility: [
      "Label の htmlFor と Input の id を関連付けるか、aria-label を指定してください。",
      "placeholder は Label の代わりにはならず、期待する形式の例だけを示すために使用します。",
      "エラー時は aria-invalid を設定し、エラーメッセージの id を aria-describedby で関連付けてください。",
    ],
  },
  "input-group": {
    summary: "input、addon、action を1つの inset サーフェスにまとめる組み合わせ可能なフィールド。",
    description:
      "InputGroupInput または InputGroupTextarea に、前後の addon、補足テキスト、button を組み合わせます。root の focus-within 状態により、group 全体に一貫した focus 表現を適用します。",
    props: [
      "control、addon、text、button を順番に配置します。",
      "必要に応じて role=group 全体にアクセシブルな名前を指定します。",
      "id、name、type、value、onChange などの native 属性です。",
      "複数行 control の native 属性です。",
      "group action に使用する button type です。",
    ],
    accessibility: [
      "root の role=group は input 自体の名前にはならないため、control を Label と直接関連付けてください。",
      "装飾だけの addon は aria-hidden=true で隠し、意味のある単位や prefix は支援技術から利用できる状態にしてください。",
      "アイコンのみの InputGroupButton には aria-label を指定してください。",
    ],
  },
  label: {
    summary: "form control の名前とクリック領域を関連付ける native label。",
    description:
      "すべての標準属性を引き渡す、native label の薄い wrapper です。peer-disabled 状態に対応したテキスト色と cursor スタイルを提供します。",
    props: [
      "関連付ける form control の id です。",
      "control の目的を説明するテキストです。",
      "layout と状態のスタイルを拡張します。",
    ],
    accessibility: [
      "htmlFor は対象 control の id と完全に一致させてください。",
      "RadioGroup など control の group に名前を付ける場合は、単独の Label ではなく fieldset と legend、または aria-labelledby を使用してください。",
      "必須状態や補足説明は、視覚的な表示に加えて required と aria-describedby でも伝えてください。",
    ],
  },
  pagination: {
    summary: "現在のページと前後の移動先を明示する raised link の集合。",
    description:
      "nav、ul、li、anchor の semantics を維持する組み合わせ可能な pagination です。active page、previous／next link、省略範囲の indicator を提供します。",
    props: [
      "pagination navigation 領域のアクセシブルな名前です。",
      "移動可能なページの実際の URL です。移動できない前後の項目では省略します。",
      "現在のページ用スタイルと aria-current=page を適用します。",
      "既定のナビゲーションラベルを置き換えます。狭いコンテナではテキストを視覚的に隠し、方向アイコンを残します。",
    ],
    accessibility: [
      "各ページには実際の href を持つリンクを使用してください。移動できない前後の項目は href を省略し、aria-disabled と tabIndex=-1 を指定するか、操作できないテキストで表示します。aria-disabled だけではリンクの移動を防げません。",
      "現在のページ1つだけに isActive を設定し、aria-current=page を適用してください。",
      "Previous と Next には既定の aria-label があります。ローカライズが必要な場合は上書きしてください。非常に狭いコンテナでは省略表示の項目を隠し、移動リンクのためのスペースを確保します。",
    ],
  },
  progress: {
    summary: "inset track 内の primary fill で進捗を示すステータス。",
    description:
      "Base UI Progress の progressbar semantics を使用します。value は必須で、null を渡すと indeterminate 状態になります。min と max で範囲を指定し、有効な value をその範囲内に正規化します。トラックとインジケーターは自動で描画し、children は受け付けません。可視ラベルは外側に配置してください。",
    props: [
      "min から max の範囲に制限される現在の進捗値です。進捗が不明な場合は null を渡します。",
      "範囲の最小値です。有限の数値でない場合は 0 を使用します。",
      "min より大きい最大値です。有限の数値でない場合や min 以下の場合は Math.max(min + 100, 100) を使用します。",
      "進行中のタスクを表すアクセシブルな名前です。",
      "数値以外の説明が必要な場合に aria-valuetext を生成します。",
    ],
    accessibility: [
      "Progress には File upload のようにタスクを説明する aria-label または aria-labelledby が必要です。",
      "表示中の percentage は progressbar と自動的には関連付かないため、label を明示的に関連付けてください。",
      "null value は indeterminate 状態を表すため、完了 percentage のテキストを併記しないでください。",
    ],
  },
  "radio-group": {
    summary: "1つの値を選択する native radio input のグループ。",
    description:
      "各項目を実際の input[type=radio] としてレンダリングし、React context を通じて name と選択状態を共有します。制御・非制御の値、水平・垂直 layout、disabled、required に対応します。",
    props: [
      "制御された選択値、または非制御時の初期値です。",
      "選択値が変わったときに呼び出されます。",
      "layout の向きと aria-orientation を設定します。",
      "すべての項目で共有する native radio name です。",
      "すべての項目に input の制約を設定します。項目の required={false} でグループの必須制約は解除できません。",
      "項目が選択されたときに group へ渡す値です。",
    ],
    accessibility: [
      "RadioGroup の root には aria-label または aria-labelledby でアクセシブルな group 名を指定してください。",
      "各 RadioGroupItem の id と Label の htmlFor を関連付けてください。",
      "実際の radio input により、native form 送信とキーボードによる選択動作が維持されます。必須選択はグループの aria-required と各 input の required に反映されます。",
    ],
  },
  "scroll-area": {
    summary: "ブラウザーの native scrolling を維持する、テーマ対応の overflow サーフェス。",
    description:
      "overflow-auto と native scrollbar を使用し、wheel、touch、keyboard、ブラウザー標準のアクセシビリティ動作を維持します。",
    props: [
      "高さまたは幅を制限して overflow 領域を作ります。",
      "focusable な子要素がない場合に、キーボードスクロールの入口を提供します。",
      '独立して移動する領域に role="region" とともに名前を付けます。',
    ],
    accessibility: [
      "native overflow は screen reader や touch によるスクロール動作を妨げません。",
      "領域内に link や button がない場合は、tabIndex=0 を指定してキーボード利用者が領域に入れるようにしてください。",
    ],
  },
  select: {
    summary: "ブラウザーのアクセシビリティを維持する native select サーフェス。",
    description:
      "native select、optgroup、option を inset field と装飾用 chevron とともに使用します。モバイルでは platform picker を維持し、native form 送信にも対応します。",
    props: [
      "制御された選択値、または非制御時の初期値です。",
      "native select の値が変わったときに呼び出されます。",
      "native select の制約と複数選択を設定します。",
      "option が送信する値です。",
      "optgroup の選択肢グループ名です。",
    ],
    accessibility: [
      "Label の htmlFor と Select の id を関連付けてください。",
      "最初の option を placeholder として使う場合は、空の value と disabled を組み合わせ、実際の Label も維持してください。",
      "native select を使用するため、OS のキーボード操作とモバイル picker の動作が維持されます。",
    ],
  },
  separator: {
    summary: "光と細い shadow で関連コンテンツ間の境界を表す divider。",
    description:
      "水平・垂直の orientation に対応し、既定では装飾要素として扱われます。意味のある section 境界には decorative=false を設定し、separator role と aria-orientation を公開できます。",
    props: [
      "divider の向きと size スタイルを設定します。",
      "true の場合は装飾要素として隠し、false の場合は role=separator を適用します。",
      "余白、長さ、minimum-height のスタイルを拡張します。",
    ],
    accessibility: [
      "純粋に視覚的な境界には、既定の decorative=true を維持してください。",
      "文書構造上の意味を持つ境界には decorative=false を使用し、role=separator を公開してください。",
      "垂直 separator には親要素からの高さ、または className による明示的な高さが必要です。",
    ],
  },
  skeleton: {
    summary: "読み込み中のコンテンツの大きさと位置を先に示す inset placeholder。",
    description:
      "単純な div ベースの pulse placeholder です。視覚的な読み込み形状だけを提供し、aria-hidden=true によって支援技術から隠されます。",
    props: [
      "placeholder の幅、高さ、radius を設定します。",
      "装飾用 placeholder をアクセシビリティツリーから隠します。",
    ],
    accessibility: [
      "Skeleton 自体は aria-hidden のため、周囲に別の sr-only 状態メッセージまたは role=status を提供してください。",
      "必要に応じて読み込み領域に aria-busy=true を設定し、完了後に削除してください。",
      "グローバルな prefers-reduced-motion 規則により、pulse animation は実質的に無効になります。",
    ],
  },
  slider: {
    summary: "水平または垂直の track 上で1つ以上の値を調整する range control。",
    description:
      "Base UI Slider を基盤に、単一値と number[] range の API を提供します。配列の各項目につき1つの thumb を作成し、thumbLabels で各 input に名前を付けます。水平・垂直 orientation、制御・非制御の値に対応します。",
    props: [
      "各 thumb の制御値、または非制御時の初期値です。",
      "選択可能な数値範囲です。",
      "キーボードとポインターで調整するときの増分です。",
      "track の向きとキーボード操作の軸を設定します。",
      "実際の thumb input に値の順序で渡すアクセシブルな名前です。",
      "Base UI の thumb コールバックをそのまま渡します。実際の input の値の説明に、地域に合った単位や換算した金額を含められます。",
      "調整中または値の変更確定時に呼び出され、数値または配列の型を保持します。それぞれ ChangeEventDetails と CommitEventDetails を受け取ります。値が変化しない場合や変更を取り消した場合は commit コールバックは実行されません。",
      "最小値と最大値で thumb の中心または端を control の境界に合わせます。edge-client-only は hydration 後に表示します。",
      "ポインター操作で他の thumb を押す、位置を交換する、または交差を禁止します。",
      "すべての thumb の操作を無効にします。",
    ],
    accessibility: [
      "Slider group には aria-label または aria-labelledby で名前を付け、各 control point の名前を値の順序で thumbLabels に渡してください。",
      "Base UI が各 thumb の role=slider、現在値、最小値、最大値、および Arrow、Page、Home、End キーの動作を管理します。",
      "単一値には1つの thumbLabels 項目を、range には最小値・最大値のように区別できる名前を指定してください。",
      "表示に通貨や単位を含める場合は、getAriaValueText で実際の値に合った説明を指定してください。Root の aria-valuetext は thumb input に渡されません。",
    ],
  },
  switch: {
    summary: "即時に適用されるオン・オフ設定を pressed track で示すコントロール。",
    description:
      "native checkbox input に role=switch を適用し、form とブラウザーの動作を維持します。checked、defaultChecked、onCheckedChange に対応します。",
    props: [
      "制御されたオン状態、または非制御時の初期状態です。",
      "オン状態が変わったときに呼び出されます。",
      "native checkbox の change event を受け取ります。",
      "input とポインターによる操作を無効にします。",
      "form 送信に使用する native checkbox 属性です。",
    ],
    accessibility: [
      "実際の checkbox に role=switch を適用することで、checked 状態を支援技術に伝え、Space キーの操作も維持します。",
      "Label の htmlFor と Switch の id を関連付けるか、aria-label を指定してください。",
      "即時適用されず、別途 save action が必要な boolean 選択には Checkbox の方が適している場合があります。",
    ],
  },
  table: {
    summary: "小さな画面では横方向にスクロールする semantic なデータテーブル。",
    description:
      "native table、caption、thead、tbody、tfoot、tr、th、td を組み合わせます。外側の container が overflow-x-auto とニューモーフィックな raised サーフェスを提供します。ヘッダーとキャプションは読み方向の開始側に揃え、チェックボックスのセルは終了側の余白を減らします。",
    props: [
      "caption と table section を配置します。",
      '外側のスクロール領域の props です。role="region"、アクセシブルな名前、tabIndex=0 を指定してキーボードでスクロールできる入口を提供します。外側の領域には可視フォーカスの表示があります。',
      "table の目的とデータ範囲を説明します。",
      "header が説明する cell の方向を指定します。",
      "hover と区別できる持続的な選択背景を適用します。",
      "native table cell の span 範囲です。",
    ],
    accessibility: [
      "TableCaption で table の目的を説明し、視覚的に隠す場合は sr-only class を使用してください。",
      "列と行の header には、意味に応じた scope を設定してください。",
      "layout だけを目的として Table を使用せず、CSS grid または flex を使用してください。",
    ],
  },
  tabs: {
    summary: "同じ文脈内の panel をキーボードで切り替える tab interface。",
    description:
      "Base UI Tabs を基盤に、active trigger を raised サーフェス、list を inset track として表示します。制御・非制御の値、自動・手動 activation、水平・垂直 orientation に対応します。",
    props: [
      "value でアクティブなタブを制御し、defaultValue で初期値を指定します。defaultValue の既定値は 0 で、省略時に一致する有効なタブがなければ最初の有効なタブを選択します。null の場合はタブを選択しません。",
      "新しい値と eventDetails を受け取ります。非制御 Tabs の自動選択変更も通知され、アクティブにできるタブがない場合は null になることがあります。",
      "list の向きと Arrow キーによる移動軸を設定します。",
      "Arrow キーで focus を移したときに panel も有効化するかを決定します。",
      "矢印キーで最初と最後のタブの間をフォーカスが循環するかどうかを指定します。",
      "関連する TabsContent と共有する一意の値です。",
      "その panel を開く trigger の値です。",
    ],
    accessibility: [
      "TabsList には aria-label または aria-labelledby で tab group の名前を指定してください。",
      "Base UI が tab、tablist、tabpanel role と、aria-controls および aria-selected の関連付けを管理します。",
      "panel を即時に切り替えられる場合にのみ、TabsList の activateOnFocus を使用してください。",
      "水平のリストはタブが収まらない場合にスクロールできます。リストより長いラベルは折り返し、フォーカスされたタブ全体を表示します。",
    ],
  },
  textarea: {
    summary: "複数行のテキストを入力する、resize 可能な inset field。",
    description:
      "すべての native textarea 属性を引き渡しながら、最小高さ、垂直 resize、focus、aria-invalid の各状態をニューモーフィックな token でスタイリングします。",
    props: [
      "制御されたテキスト、または非制御時の初期テキストです。",
      "初期表示する行数です。",
      "期待する入力形式を伝えるための短い例です。",
      "native input の制約を設定します。",
      "エラー用の border と focus ring を有効にします。",
    ],
    accessibility: [
      "Label の htmlFor と Textarea の id を関連付け、placeholder で Label を置き換えないでください。",
      "文字数を制限する場合は maxLength と現在の文字数を提供し、必要に応じて aria-describedby で関連付けてください。",
      "エラーメッセージに id を付け、aria-invalid と aria-describedby で control に関連付けてください。",
    ],
  },
  tooltip: {
    summary: "hover とキーボード focus で短い補足説明を表示する popup。",
    description:
      "Base UI Tooltip を基盤に Provider、Root、Trigger、Portal、Positioner、Popup を組み合わせます。既定の provider delay は250msで、popup は trigger 周辺の衝突を自動的に回避します。",
    props: [
      "pointer hover 後に tooltip を開くまでの遅延時間（ms）です。",
      "制御された open 状態、または非制御時の初期 open 状態です。",
      "open 状態が変わったときに呼び出されます。",
      "button または link に tooltip trigger の動作を合成します。",
      "trigger を基準に popup を配置します。",
      "trigger と popup の間隔（px）です。関数は anchor・positioner の width と height、side、align を受け取り、間隔を返します。",
      "配置軸のオフセット（px）です。関数は sideOffset と同じ位置計算データを受け取ります。",
    ],
    accessibility: [
      "Tooltip は trigger のアクセシブルな名前を置き換えないため、icon button には引き続き aria-label が必要です。",
      "内容は短い補足にとどめ、必須の手順やエラーメッセージを Tooltip だけに配置しないでください。",
      "Base UI は hover だけでなくキーボード focus でも Tooltip を開き、Escape で閉じます。",
    ],
  },
  "alert-dialog": {
    summary: "取り消せない操作を明示的に確認するダイアログ。",
    description:
      "取り消せない操作を明示的に確認するダイアログ。 取消を先に配置してください。AlertDialogAction は処理を待たずに閉じる Close です。非同期処理には通常の Button と制御された open を使い、成功後に明示的に閉じます。",
    props: [
      "制御状態または初期状態を指定します。",
      "開いた時のフォーカス対象を指定します。",
      "同期確認を処理してすぐに閉じます。非同期処理には通常の Button を使用します。",
    ],
    accessibility: [
      "取消を先に配置してください。AlertDialogAction は処理を待たずに閉じる Close です。非同期処理には通常の Button と制御された open を使い、成功後に明示的に閉じます。",
      "render や className を変更する際もラベルと可視フォーカスを保ちます。",
    ],
  },
  popover: {
    summary: "ボタンに隣接して文脈を保つ設定パネル。",
    description:
      "ボタンに隣接して文脈を保つ設定パネル。 PopoverTitle と説明を提供し、キーボードで閉じられることを確認します。",
    props: [
      "制御状態または初期状態を指定します。",
      "トリガーを基準にパネルの方向と配置を指定します。",
      "トリガーとの間隔と配置軸のオフセット（px）を指定します。コールバックは Base UI の anchor・positioner の寸法、side、align を受け取ります。",
      "既存の要素、イベント、ref を合成します。",
    ],
    accessibility: [
      "PopoverTitle と説明を提供し、キーボードで閉じられることを確認します。",
      "render や className を変更する際もラベルと可視フォーカスを保ちます。",
    ],
  },
  "hover-card": {
    summary: "リンク先を補足するプレビューカード。",
    description:
      "リンク先を補足するプレビューカード。 重要な情報や操作をホバーだけに置かず、元のリンクだけで目的が分かるようにします。",
    props: [
      "制御状態または初期状態を指定します。",
      "開閉の遅延時間（ミリ秒）です。",
      "トリガーを基準にカードの方向と配置を指定します。",
      "トリガーとの間隔と配置軸のオフセット（px）を指定します。コールバックは Base UI の anchor・positioner の寸法、side、align を受け取ります。",
    ],
    accessibility: [
      "重要な情報や操作をホバーだけに置かず、元のリンクだけで目的が分かるようにします。",
      "render や className を変更する際もラベルと可視フォーカスを保ちます。",
    ],
  },
  sheet: {
    summary: "画面の端から開くスクロール可能な操作パネル。",
    description:
      "画面の端から開くスクロール可能な操作パネル。 SheetTitle と説明を含め、小さな画面でも閉じるボタンと最後の入力に到達できるようにします。",
    props: [
      "パネルを表示する画面の端を選択します。",
      "閉じるボタンのアクセス可能な名前です。",
      "open で開閉状態を制御し、defaultOpen で初期の開閉状態を指定します。",
      "開閉状態が変わると、新しい状態と eventDetails を受け取ります。",
      "true はフォーカスを閉じ込め、背景のポインター操作とスクロールを防ぎます。false は背景操作を許可し、trap-focus はフォーカスだけを閉じ込めます。",
    ],
    accessibility: [
      "SheetTitle と説明を含め、小さな画面でも閉じるボタンと最後の入力に到達できるようにします。",
      "render や className を変更する際もラベルと可視フォーカスを保ちます。",
    ],
  },
  collapsible: {
    summary: "追加設定のグループを展開、折りたたみするコンテナー。",
    description:
      "追加設定のグループを展開、折りたたみするコンテナー。 内容を説明するトリガー名を付け、Enter と Space で展開を確認します。",
    props: [
      "制御状態または初期状態を指定します。",
      "ユーザー操作を無効にします。",
      "閉じていてもパネルを DOM に保持します。",
    ],
    accessibility: [
      "内容を説明するトリガー名を付け、Enter と Space で展開を確認します。",
      "render や className を変更する際もラベルと可視フォーカスを保ちます。",
    ],
  },
  toggle: {
    summary: "押下状態を保持する独立したトグルボタン。",
    description:
      "押下状態を保持する独立したトグルボタン。 アイコンのみのボタンにラベルを付け、色だけでなく凹面と境界で選択を示します。",
    props: [
      "制御状態または初期状態を指定します。",
      "コントロールのサイズを選びます。",
      "ユーザー操作を無効にします。",
      "新しい押下状態と変更イベントの詳細を受け取ります。",
    ],
    accessibility: [
      "アイコンのみのボタンにラベルを付け、色だけでなく凹面と境界で選択を示します。",
      "render や className を変更する際もラベルと可視フォーカスを保ちます。",
    ],
  },
  "toggle-group": {
    summary: "単一、複数選択をまとめるキーボード操作可能なグループ。",
    description:
      "単一、複数選択をまとめるキーボード操作可能なグループ。 グループと各項目にラベルを付け、矢印キーのフォーカス移動と選択を区別します。",
    props: [
      "制御状態または初期状態を指定します。",
      "複数項目の選択を許可します。",
      "配置とキーボード移動の方向を設定します。",
      "選択された値の配列と変更イベントの詳細を受け取ります。",
      "方向キーで先頭と末尾の項目間のフォーカスを循環させます。",
    ],
    accessibility: [
      "グループと各項目にラベルを付け、矢印キーのフォーカス移動と選択を区別します。",
      "render や className を変更する際もラベルと可視フォーカスを保ちます。",
    ],
  },
  toolbar: {
    summary: "文書操作をまとめる矢印キーで移動可能なツールバー。",
    description:
      "文書操作をまとめる矢印キーで移動可能なツールバー。 Toolbar に名前を付けます。無効項目にも矢印キーで移動できますが実行はできません。移動対象から外す場合は focusableWhenDisabled={false} を設定します。",
    props: [
      "配置とキーボード移動の方向を設定します。",
      "端でキーボードフォーカスを循環します。",
      "ユーザー操作を無効にします。",
    ],
    accessibility: [
      "Toolbar に名前を付けます。無効項目にも矢印キーで移動できますが実行はできません。移動対象から外す場合は focusableWhenDisabled={false} を設定します。",
      "render や className を変更する際もラベルと可視フォーカスを保ちます。",
    ],
  },
  field: {
    summary: "入力とラベル、説明、検証エラーを関連付ける単位。",
    description:
      "入力とラベル、説明、検証エラーを関連付ける単位。 FieldControl または render で結合した入力を使い、色と FieldError テキストでエラーを示します。",
    props: [
      "フォーム値と外部エラーを結ぶフィールド名です。",
      '現在の値とフォーム全体の formValues を検証し、エラー文字列または配列を返します。戻り値なし、null、空文字列、空配列は有効です。非同期検証も使えますが、validationMode="onSubmit" では送信を待機させません。',
      "検証のタイミングを指定し、Form の設定より優先します。省略時は Form の設定を引き継ぎ、その既定値は onSubmit です。",
    ],
    accessibility: [
      "FieldControl または render で結合した入力を使い、色と FieldError テキストでエラーを示します。",
      "render や className を変更する際もラベルと可視フォーカスを保ちます。",
    ],
  },
  fieldset: {
    summary: "関連する入力に共通の見出しと無効状態を与えるグループ。",
    description:
      "関連する入力に共通の見出しと無効状態を与えるグループ。 FieldsetLegend でグループの目的を説明し、各入力のラベルも維持します。",
    props: [
      "ユーザー操作を無効にします。",
      "関連するフィールド群の見出しです。",
      "状態関数も使ってスタイルを拡張します。",
    ],
    accessibility: [
      "FieldsetLegend でグループの目的を説明し、各入力のラベルも維持します。",
      "render や className を変更する際もラベルと可視フォーカスを保ちます。",
    ],
  },
  form: {
    summary: "フィールド検証と送信エラーを扱うネイティブフォーム。",
    description:
      "フィールド検証と送信エラーを扱うネイティブフォーム。 保存とリセットを区別します。例はローカル状態のみ更新し、サーバー保存は含みません。",
    props: [
      "検証済みの値を受け取り、ネイティブ送信を防ぎます。",
      "フィールド名に外部エラーを関連付けます。",
      "検証を行うタイミングを選びます。",
    ],
    accessibility: [
      "保存とリセットを区別します。例はローカル状態のみ更新し、サーバー保存は含みません。",
      "render や className を変更する際もラベルと可視フォーカスを保ちます。",
    ],
  },
  "number-field": {
    summary: "範囲、刻み幅、地域別表示を扱う数値入力。",
    description:
      "範囲、刻み幅、地域別表示を扱う数値入力。 増減ボタンに名前を付け、境界値と直接入力を確認します。",
    props: [
      "最小値と最大値を指定します。",
      '増減の間隔です。"any" はステップ検証を無効にし、基本の増減幅は 1 になります。Alt と Shift はそれぞれ smallStep と largeStep を使います。',
      "locale は言語タグ・Intl.Locale またはそれらの配列を受け取り、format は数値の書式設定オプションを受け取ります。",
    ],
    accessibility: [
      "増減ボタンに名前を付け、境界値と直接入力を確認します。",
      "render や className を変更する際もラベルと可視フォーカスを保ちます。",
    ],
  },
  meter: {
    summary: "既知の範囲内で測定値を示すメーター。",
    description:
      "既知の範囲内で測定値を示すメーター。 処理の進行には Progress を使用し、MeterLabel と数値を併記します。",
    props: [
      "範囲内の現在の測定値です。",
      "最小値と最大値を指定します。",
      "地域に応じた数値の書式を設定します。",
    ],
    accessibility: [
      "処理の進行には Progress を使用し、MeterLabel と数値を併記します。",
      "render や className を変更する際もラベルと可視フォーカスを保ちます。",
    ],
  },
  combobox: {
    summary: "絞り込み、空の結果、キーボード選択を扱う検索入力。",
    description:
      "絞り込み、空の結果、キーボード選択を扱う検索入力。 ComboboxLabel と空結果のメッセージを用意し、矢印、Enter、Escape と実際の IME 入力を確認します。",
    props: [
      "検索と選択の元になる項目です。",
      "value で選択値を制御し、defaultValue で初期値を設定します。単一選択は Value または null、複数選択は readonly Value[] または null を受け取ります。",
      "選択値と eventDetails を受け取ります。multiple=true の場合は Value[]、それ以外は Value または null が渡されます。",
      "複数項目の選択を許可し、選択値を配列で渡します。",
      "入力要素に対するポップアップの配置を指定します。",
      "入力要素とポップアップの間隔（px）です。ポップアップの幅は利用可能な領域に制限されます。",
    ],
    accessibility: [
      "ComboboxLabel と空結果のメッセージを用意し、矢印、Enter、Escape と実際の IME 入力を確認します。",
      "render や className を変更する際もラベルと可視フォーカスを保ちます。",
    ],
  },
  calendar: {
    summary: "日付と期間を選択するニューモーフィズムカレンダー。",
    description:
      "DayPicker v10の日付計算とキーボード操作を使用します。選択日と期間の両端は raised 表面とアクセント色の文字で、中間日は連続した面で示します。",
    props: [
      "選択モードを指定します。",
      "選択値と変更コールバックを接続します。",
      "無効な日付、言語、移動可能な月を指定します。",
      "around は月見出しの両側に、after は見出しの後に前後のボタンを配置します。ドロップダウン見出しでは、どちらかを指定して Tab 順序を表示順に合わせます。",
    ],
    accessibility: [
      "方向キーで移動し、EnterまたはSpaceで選択します。",
      "開始・終了日、今日、無効な日付のアクセシブルなラベルを保持してください。",
    ],
  },
  "date-picker": {
    summary: "ポップオーバーで日付を選択・解除します。",
    description:
      "親が選択値を管理します。nameを指定するとUTC変換せず、現地日付をYYYY-MM-DDで送信します。リセットも親の状態を更新します。",
    props: [
      "トリガーとポップオーバーのアクセシブルな名前です。トリガーには選択日も含まれます。",
      "親が制御する日付です。空値はundefinedです。",
      "日付の選択または解除時に呼び出されます。",
      "トリガーのID、非表示フォーム入力の名前、説明要素のIDです。",
      "空状態の表示と解除ボタンのローカライズされた文言です。",
      "DayPickerのロケールです。日付の表示にはグレゴリオ暦を使用します。",
      "無効化するとポップオーバーが閉じ、入力は送信されません。invalidはエラー状態を示します。",
      "無効な日付と移動可能な月の範囲です。",
    ],
    accessibility: [
      "開くとカレンダーに、閉じるとトリガーにフォーカスが移ります。",
      "必須値は親フォームで検証し、invalidとdescribedByでエラーを接続してください。",
    ],
  },
  "data-table": {
    summary: "検索、フィルター、並べ替え、行選択、ページ移動を組み合わせます。",
    description:
      "データと状態は呼び出し側のTanStack Tableが管理し、UIは描画を担当します。例では固定IDでページやフィルターを変更しても選択を保持します。",
    props: [
      "行モデルと状態を持つTanStack Tableです。",
      "表題、空結果メッセージ、検索・フィルターツールです。",
      "ページ移動の文言とページサイズを設定します。",
    ],
    accessibility: [
      "表題、aria-sort、キーボードで入れるスクロール領域を提供します。",
      "現在のページの選択と全選択数を区別してください。サーバーページ方式では選択状態を外部で管理します。",
    ],
  },
  toast: {
    summary: "結果通知と取り消し操作を提供します。",
    description:
      "既存のBase UI Toastで寿命とアクセシビリティを管理します。成功、エラー、取り消し、自動終了のローカル例で、サーバー保存は行いません。",
    props: [
      "表示時間、件数、外部マネージャーです。0で自動終了を無効にします。",
      "通知を生成、終了、更新し、非同期状態を追跡します。",
      "通知領域と閉じるボタンの名前です。",
    ],
    accessibility: [
      "F6で通知領域へ移動します。色だけでなく見出しと説明で結果を伝えてください。",
      "重要な復旧操作は画面にも用意してください。例では確認用に手動終了を基本にしています。",
    ],
  },
});

export default componentDocCopyJa;
