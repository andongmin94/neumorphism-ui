export const templateCopy = {
  ko: {
    blogPost: "블로그 글 상세",
    blogPostBody: "요약, 발행 정보, 소제목이 있는 글 상세 화면입니다.",
    blogPostNote:
      "post 데이터와 backHref만 전달하세요. 이 템플릿은 정적 렌더링만 담당하며 실제 slug 라우팅과 콘텐츠 로딩은 애플리케이션이 소유합니다.",
    blog: "블로그 아카이브",
    blogBody: "제목이나 주제로 글을 찾고 날짜순으로 정렬합니다.",
    blogNote:
      "posts와 basePath를 애플리케이션 데이터로 전달하세요. 검색·주제·정렬은 로컬 UI 상태입니다. 각 글의 고유한 원본 slug는 하나의 URL 경로 구간으로 인코딩되며 실제 글 라우트와 콘텐츠 로딩은 애플리케이션이 소유합니다.",
    cms: "로컬 CMS",
    cmsBody: "초안을 편집하고 미리보기와 저장을 사용해 보세요. 데모는 새로고침하면 초기화됩니다.",
    cmsNote:
      "initialPosts는 최초 값입니다. 새 데이터로 전환하려면 컴포넌트의 key를 변경하세요. onSave를 생략하면 저장은 메모리에서만 수행됩니다. 실제 저장 시 전달된 글 ID를 유지하고 onSave가 완료될 때까지 편집과 글 전환이 잠깁니다. 저장 실패 시 초안을 유지합니다. 인증과 게시 권한은 애플리케이션이 관리합니다.",
    portfolio: "포트폴리오",
    portfolioBody: "프로필, 프로젝트별 설명, 연락처를 함께 보여 줍니다.",
    portfolioNote:
      "profile과 projects를 애플리케이션 데이터로 전달하세요. 정적 템플릿이라 별도 client state가 필요 없고 프로젝트 세부 정보는 네이티브 details로 펼쳐집니다. email, github, linkedin을 모두 생략하면 연락처 영역과 메뉴 링크를 표시하지 않습니다.",
    links: "링크 허브",
    linksBody: "프로필 아래에 링크를 분류하고 연락처를 복사할 수 있습니다.",
    linksNote:
      "profile, links, contactEmail만 애플리케이션 데이터로 전달하세요. 링크 그룹은 자동으로 필터가 되고 외부 링크는 새 탭 의미를 함께 노출합니다.",
    dashboard: "분석 대시보드",
    dashboardBody: "기간과 유입 경로별 매출·전환율을 비교하고 원자료를 표나 CSV로 확인합니다.",
    analyticsNote:
      "읽기 전용 화면입니다. 인증된 서비스에서 가져온 records를 전달하세요. 날짜·경로별로 한 행이며 visits·convertedVisits는 음수가 아닌 정수입니다. revenueCents·targetCents는 통화의 1/100 단위입니다. 기간은 데이터의 마지막 날짜를 기준으로 하며 예시는 모두 가상 데이터입니다.",
    title: "템플릿",
    intro: "예제를 사용해 보고 필요한 화면의 소스를 shadcn으로 설치하세요.",
    settings: "설정·프로필",
    settingsBody: "프로필과 알림 설정을 편집합니다. 데모의 변경 사항은 새로고침하면 초기화됩니다.",
    records: "데이터 관리",
    recordsNote:
      "onSave는 서버가 저장한 최종 ID와 필드를 담은 ManagedRecord를 반환해야 합니다. 목록과 저장 알림에는 응답 값이 반영되며, 이후 수정·삭제에는 반환된 ID를 사용합니다.",
    recordsBody: "작업을 검색하고 담당자와 마감일을 관리합니다. 데모는 새로고침하면 초기화됩니다.",
    open: "화면 열기",
    install: "설치",
    source: "설치되는 소스",
    back: "모든 템플릿",
    use: "사용 예제",
    integration: "연결 방식",
    note: "아래 데모는 메모리에서만 동작하며 새로고침하면 초기화됩니다. 실제 컴포넌트의 onSave·onDelete 콜백에 인증된 서비스를 연결하세요. initialValues·initialRecords는 최초 값이므로 다른 데이터로 전환할 때 key를 바꾸세요.",
    base: "기본 테마와 Pretendard는 설치 안내에 따라 한 번 설정하세요. 이 템플릿은 기존 테마·전역 CSS·페이지 경로를 덮어쓰지 않습니다.",
    imports: "실제 저장 처리는 아래 Example의 콜백에 연결합니다.",
  },
  en: {
    blogPost: "Blog post",
    blogPostBody: "Read an article with a summary, publication details and sections.",
    blogPostNote:
      "Supply post data and backHref. The template only renders the article; your application owns slug routing and content loading.",
    blog: "Blog archive",
    blogBody: "Find articles by title or topic, then sort by date.",
    blogNote:
      "Supply posts and basePath from your application. Search, topic and sort are local UI state. Each unique raw slug is encoded as a single URL path segment; your application owns article routes and content loading.",
    cms: "Local CMS",
    cmsBody: "Edit drafts, preview posts and try saving. Demo changes reset on reload.",
    cmsNote:
      "initialPosts is an initial snapshot; change the component key to switch data sets. Without onSave, saving is local to memory. For persistence, retain the supplied post ID. Editing and post selection are disabled until onSave settles, and failed saves preserve the draft. Authentication and publishing authorization remain application-owned.",
    portfolio: "Portfolio",
    portfolioBody: "Present a profile, project details and contact links.",
    portfolioNote:
      "Supply profile and projects from your application. The template is static, requires no client state, and exposes project details through native details elements. Omit email, github and linkedin to hide the contact section and its navigation link.",
    links: "Link hub",
    linksBody: "Group links under a profile and copy a contact address.",
    linksNote:
      "Supply profile, links and an optional contactEmail from your application. Groups become filters automatically, and external links expose their new-tab behavior.",
    dashboard: "Analytics dashboard",
    dashboardBody:
      "Compare revenue and conversion by period and channel. View exact values or export CSV.",
    analyticsNote:
      "This is a read-only view. Supply records from your authenticated service. Use one row per date/channel, nonnegative integer visits and convertedVisits, and currency in hundredths (revenueCents/targetCents). The window ends at the last supplied date. All example values are synthetic.",
    title: "Templates",
    intro: "Try the examples, then install their source with shadcn.",
    settings: "Settings & profile",
    settingsBody: "Edit a profile and notification preferences. Demo changes reset on reload.",
    records: "Data management",
    recordsNote:
      "onSave must return the complete ManagedRecord saved by your service, including its final ID and normalized fields. The list and save feedback use that result; later edits and deletions use the returned ID.",
    recordsBody:
      "Search records, assign owners and manage due dates. Demo changes reset on reload.",
    open: "Open workspace",
    install: "Install",
    source: "Installed source",
    back: "All templates",
    use: "Usage",
    integration: "Connect your application",
    note: "The demos run in memory and reset on reload. Connect onSave and onDelete to your authenticated service. initialValues and initialRecords are initial snapshots; change the component key when switching data sets.",
    base: "Set up the base theme and Pretendard once using the installation guide. Adding these templates does not overwrite your theme, global CSS or page routes.",
    imports: "Connect the Example callbacks below to your real persistence handlers.",
  },
  ja: {
    blogPost: "ブログ記事",
    blogPostBody: "概要、公開情報、見出しを備えた記事の詳細画面です。",
    blogPostNote:
      "post データと backHref を渡してください。テンプレートは記事の表示だけを担当し、slug ルーティングとコンテンツ読み込みはアプリ側が所有します。",
    blog: "ブログアーカイブ",
    blogBody: "タイトルやトピックで記事を探し、日付順に並べ替えます。",
    blogNote:
      "アプリから posts と basePath を渡してください。検索・トピック・並び替えはローカルUI状態です。一意の元の slug は一つのURLパス区間にエンコードされ、記事ルートとコンテンツ読み込みはアプリ側が管理します。",
    cms: "ローカル CMS",
    cmsBody: "下書きの編集、プレビュー、保存を試せます。デモは再読み込みでリセットされます。",
    cmsNote:
      "initialPosts は初期スナップショットです。データを切り替える場合はコンポーネントの key を変更してください。onSave を省略するとメモリ内にのみ保存されます。永続化には渡された記事 ID を維持してください。onSave が完了するまで編集と記事選択を無効にし、失敗時は下書きを保持します。認証と公開権限はアプリ側が管理します。",
    portfolio: "ポートフォリオ",
    portfolioBody: "プロフィール、プロジェクトの説明、連絡先を掲載します。",
    portfolioNote:
      "アプリから profile と projects を渡してください。静的テンプレートなので client state は不要で、プロジェクト詳細はネイティブ details で開きます。email、github、linkedin をすべて省略すると、連絡先とそのナビゲーションリンクを非表示にします。",
    links: "リンクハブ",
    linksBody: "プロフィールの下にリンクを分類し、連絡先をコピーできます。",
    linksNote:
      "アプリから profile、links、必要なら contactEmail を渡してください。グループは自動的にフィルターになり、外部リンクは新しいタブで開くことを明示します。",
    dashboard: "分析ダッシュボード",
    dashboardBody: "期間と流入経路別の売上・転換率を比較し、元データを表やCSVで確認できます。",
    analyticsNote:
      "読み取り専用です。認証されたサービスのrecordsを渡してください。日付と経路ごとに一行で、訪問数は非負整数、通貨は1/100単位です。最後の提供日が期間の終わりです。例はすべて架空のデータです。",
    title: "テンプレート",
    intro: "例を試してから、必要な画面のソースをshadcnで導入できます。",
    settings: "設定とプロフィール",
    settingsBody: "プロフィールと通知設定を編集します。デモの変更は再読み込みでリセットされます。",
    records: "データ管理",
    recordsNote:
      "onSave は、サーバーが保存した最終的な ID とフィールドを含む ManagedRecord を返してください。一覧と保存通知には返却値を反映し、その後の編集・削除では返された ID を使います。",
    recordsBody: "タスクを検索し、担当者と期限を管理します。デモは再読み込みでリセットされます。",
    open: "画面を開く",
    install: "インストール",
    source: "配布ソース",
    back: "すべてのテンプレート",
    use: "使用例",
    integration: "アプリとの接続",
    note: "デモはメモリ内で動作し、再読み込みで初期化されます。onSave と onDelete に認証されたサービスを接続してください。初期値を切り替える場合はコンポーネントの key を変更してください。",
    base: "導入ガイドに従い基本テーマと Pretendard を一度設定してください。既存テーマ、CSS、ページルートは上書きしません。",
    imports: "以下の Example のコールバックに実際の保存処理を接続してください。",
  },
  zh: {
    blogPost: "博客文章",
    blogPostBody: "包含摘要、发布信息与章节的文章详情页。",
    blogPostNote: "传入 post 数据和 backHref。模板只负责文章渲染；slug 路由和内容加载由应用负责。",
    blog: "博客归档",
    blogBody: "按标题或主题查找文章，再按日期排序。",
    blogNote:
      "从应用传入 posts 和 basePath。搜索、主题与排序属于本地 UI 状态。每个唯一的原始 slug 会被编码为一个 URL 路径段；文章路由与内容加载由应用负责。",
    cms: "本地 CMS",
    cmsBody: "尝试编辑草稿、预览文章和保存。演示会在刷新后重置。",
    cmsNote:
      "initialPosts 是初始快照；切换数据时请更改组件的 key。省略 onSave 时仅在内存中保存。持久化时须保留传入的文章 ID。在 onSave 完成前禁止编辑和切换文章，保存失败时保留草稿。认证与发布权限由应用负责。",
    portfolio: "作品集",
    portfolioBody: "展示个人资料、项目详情和联系方式。",
    portfolioNote:
      "从应用传入 profile 和 projects。该模板为静态组件，不需要客户端状态，项目详情通过原生 details 展开。省略 email、github 和 linkedin 时，不显示联系区域及其导航链接。",
    links: "链接中心",
    linksBody: "在个人资料下按组显示链接，并复制联系地址。",
    linksNote:
      "从应用传入 profile、links 和可选的 contactEmail。分组会自动成为筛选项，外部链接会明确提示在新标签页打开。",
    dashboard: "分析仪表盘",
    dashboardBody: "按期间和渠道比较收入与转化率，并通过表格或 CSV 查看原始数据。",
    analyticsNote:
      "这是只读视图。传入已认证服务的records。日期和渠道各一行，访问量为非负整数，货币为1/100单位。期间截止到最后提供的日期。所有示例数据均为虚构。",
    title: "模板",
    intro: "试用示例，再通过 shadcn 安装所需界面的源码。",
    settings: "设置与个人资料",
    settingsBody: "编辑个人资料与通知设置。演示中的更改会在刷新后重置。",
    records: "数据管理",
    recordsNote:
      "onSave 必须返回服务保存后的完整 ManagedRecord，包含最终 ID 和规范化字段。列表与保存提示使用返回值，后续编辑和删除使用返回的 ID。",
    recordsBody: "搜索任务，管理负责人和截止日期。演示会在刷新后重置。",
    open: "打开工作界面",
    install: "安装",
    source: "安装源码",
    back: "全部模板",
    use: "使用示例",
    integration: "连接应用",
    note: "演示仅在内存中运行，刷新后重置。将 onSave 和 onDelete 连接到已认证的服务。initialValues 和 initialRecords 是初始快照；切换数据时请更改组件 key。",
    base: "按照安装指南设置一次基础主题和 Pretendard。模板不会覆盖已有主题、全局 CSS 或页面路由。",
    imports: "请把实际保存操作连接到以下 Example 回调。",
  },
} as const;
