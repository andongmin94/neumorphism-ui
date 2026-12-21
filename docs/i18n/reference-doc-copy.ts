import { referenceSearchCopy } from "./reference-search-copy";

export const sourceVerificationCommands = [
  "npm run lint --prefix registry",
  "npm run build --prefix registry",
  "npm run sync:docs --prefix registry",
  "npm test --prefix registry",
  "npm run check:generated --prefix registry",
  "npm run lint --prefix docs",
  "npm run typecheck:site --prefix docs",
  "npm run build:site --prefix docs",
].join("\n");

export const referenceDocCopy = {
  en: {
    "design-tokens": {
      ...referenceSearchCopy.en["design-tokens"],
      semanticBody:
        "These values describe role and state. Components consume them instead of hard-coded palette values.",
      surfacesBody: "Raised, inset, hover and floating depth use shared shadow tokens.",
      settingsBody:
        "Theme Studio combines the finite values defined by the theme source. The names below are the values used in code.",
      axes: {
        depth: "Depth",
        light: "Light direction",
        shape: "Control shape",
        motion: "Motion duration",
      },
      presetDescriptions: {
        air: "Cool blue-gray · clear blue",
        lavender: "Violet gray · soft contrast",
        sage: "Calm sage · natural contrast",
        clay: "Warm beige · coral",
        graphite: "Neutral gray · strong contrast",
      },
      rules: [
        "Component source consumes semantic and surface variables instead of owning a private palette.",
        "Persistent selected state stays visually distinct from transient hover state.",
        "Reduced motion changes transition behavior without removing depth or focus semantics.",
        "Generated CSS, bootstrap and registry style items come from the same theme engine.",
      ],
      themeStudio: "Adjust them in Theme Studio",
    },
    registry: {
      ...referenceSearchCopy.en["registry"],
      path: "Path",
      responsibility: "Responsibility",
      ownership: [
        "Installable UI primitives",
        "Templates, workspaces and chart recipes",
        "Shared utilities and analytics model",
        "Preset data and token calculation",
        "Item metadata and dependency declarations",
      ],
      generated: [
        "Built from registry source.",
        "Mirrors the same install endpoints for documentation.",
        "A synchronized, ignored build input, not a second source of truth.",
        "Generated CSS and theme bootstrap come from the same theme engine.",
      ],
      installBody:
        "The namespace resolves through one URL template. shadcn follows each item's declared registry dependencies. Install the shared base once before adding components.",
      urlLabel: "Registry URL template",
      installVerification:
        "Full independent installation checks run locally or through the manual comprehensive workflow. Template items build in fresh Next.js projects; other file-bearing items build in both Next.js and Vite. Default CI checks representative consumers.",
      directoryBody:
        "Stores the namespace, homepage, endpoint template, description and inline logo. Its presence does not imply directory submission or approval.",
      boundaries: [
        "The registry does not own application authentication, authorization, persistence, routing or business data.",
        "Component installation must not overwrite application-owned CSS, customized source, aliases or routes.",
        "Obsolete paths are removed instead of kept behind compatibility aliases.",
      ],
      next: "Browse components",
    },
    resources: {
      ...referenceSearchCopy.en["resources"],
      products: {
        components: ["Components", "Installable UI primitives and usage examples"],
        templates: ["Templates", "Workspaces and application page patterns"],
        charts: ["Charts", "Product analytics and operational chart recipes"],
        customize: ["Theme Studio", "Preset, depth, light, shape and motion controls"],
      },
      commands: "Local verification commands",
      verificationBody:
        "These commands check source and the documentation build locally. See Verification & release for consumer/browser checks, the optional full matrix and deployed-site smoke checks.",
      verification: "Verification & release",
      catalogBody: "Generated public catalog",
      registryBody: "Source ownership and generated boundaries",
      tokensBody: "Theme contract and configuration values",
    },
    accessibility: {
      ...referenceSearchCopy.en["accessibility"],
      keyboard: [
        "Base UI owns keyboard state machines for dialogs, menus, tabs, comboboxes, drawers, tooltips and related overlays.",
        "Visible focus rings are retained instead of being removed for visual cleanliness.",
        "Modal and overlay examples check Escape dismissal and focus return to the trigger.",
        "Carousels, resizable panels, command lists and menus keep their native or library keyboard model.",
      ],
      semantics: [
        "Form controls preserve explicit label, description, validation and disabled-state relationships.",
        "Persistent selection is exposed semantically and remains visually distinct from hover.",
        "Charts provide exact-data tables alongside visual marks, so SVG is not the only data representation.",
        "Duplicated Marquee content is hidden from assistive technology; Image Card retains figure and figcaption semantics.",
      ],
      motion: [
        "Reduced motion removes or shortens transitions without removing focus, pressed or selected state.",
        "Depth supports state and hierarchy; destructive or selected content also has other visible signals.",
        "Theme presets share semantic foreground/background tokens in light and dark modes.",
      ],
      evidence: [
        "Default CI checks documentation interactions in desktop-light and mobile-dark Chromium and installs representative Vite/Next.js consumers.",
        "Full local checks and the manual comprehensive workflow add Firefox/WebKit consumer checks and independent builds for every file-bearing registry item.",
        "Regression tests cover theme contrast constraints, generated equality, form composition and state recovery.",
      ],
      limits:
        "These checks are evidence, not exhaustive accessibility certification. They do not establish complete screen-reader behavior across every component state, real Korean/Japanese/Chinese IME composition, every touch gesture, or every preset/browser/assistive-technology combination.",
    },
    verification: {
      ...referenceSearchCopy.en["verification"],
      commands: "Local source and build checks",
      sourceBody:
        "Registry tests verify dependency closure, documented examples, theme contracts and generated-source assumptions before browser work begins.",
      generation: [
        "Registry catalogs, both public endpoint copies, theme CSS and bootstrap are derived from source.",
        "check:generated requires byte-equivalent generated output and matching item lists.",
        "The CI clean-generation step rejects tracked diffs and unexpected untracked files.",
      ],
      default: [
        "Pushes to main, pull requests and manual runs without comprehensive enabled check registry lint/build/contracts, documentation lint/types/build and clean generation.",
        "Documentation interactions run in desktop-light and mobile-dark Chromium. Representative Vite and Next.js consumers run with consumer:verify --smoke.",
        "High or critical dependency audit findings block CI, including findings in development tools.",
      ],
      comprehensive: [
        "Run the full consumer checks and independent-item checks locally before broad releases, or manually run Verify with comprehensive enabled.",
        "The independent matrix derives every file-bearing item from the built catalog.",
        "Templates build in fresh Next.js projects; other items build independently in both Next.js and Vite.",
        "The manual workflow shards the independent matrix across three jobs and adds Firefox/WebKit consumer checks and the detail/material presentation suites.",
      ],
      deployed: [
        "The Published registry workflow waits until build-info.json matches the triggering main commit.",
        "Only three Chromium smoke scenarios and three representative registry endpoints are checked against the deployed site. Full installation and browser matrices run locally or in the manual comprehensive workflow.",
        "Failure evidence is retained in CI artifacts; local browser evidence is written under docs/test-results.",
      ],
      release: [
        "A passing local or CI build does not claim shadcn directory approval or deployed-domain equivalence.",
        "Live-domain verification must match the exact deployed commit and public registry endpoints.",
      ],
    },
    credits: {
      ...referenceSearchCopy.en["credits"],
      package: "Package",
      role: "Role",
      roles: [
        "Accessible interaction primitives and state machines",
        "Registry schema, CLI installation and source distribution",
        "Documentation routing, layouts and internationalization",
        "Chart rendering",
        "Caller-owned table state model",
        "Calendar and date selection",
        "Command palette filtering and keyboard navigation",
        "One-time-code input behavior",
        "Carousel scrolling and drag state",
        "Resizable panel sizing and separator semantics",
        "Bundled UI font",
        "Self-hosted Japanese language-menu labels (OFL-1.1)",
        "Self-hosted Chinese language-menu labels, weight 500 (OFL-1.1)",
      ],
      thirdPartyLicenses: "Third-party licenses",
      note: "Project-authored code is MIT licensed, Copyright (c) 2026 andongmin94. Third-party code and assets retain their own licenses and copyright notices.",
    },
  },
  ko: {
    "design-tokens": {
      ...referenceSearchCopy.ko["design-tokens"],
      semanticBody:
        "역할과 상태를 나타내는 값입니다. 컴포넌트는 고정 색상 대신 이 토큰을 참조합니다.",
      surfacesBody: "돌출, 함몰, 호버, 떠 있는 표면의 깊이를 공통 그림자 토큰으로 표현합니다.",
      settingsBody:
        "Theme Studio는 테마 소스에 정의된 유한한 값만 조합합니다. 아래 이름은 코드에서 사용하는 값입니다.",
      axes: { depth: "깊이", light: "빛 방향", shape: "컨트롤 형태", motion: "모션 시간" },
      presetDescriptions: {
        air: "차가운 회청색 · 선명한 블루",
        lavender: "보랏빛 회색 · 부드러운 대비",
        sage: "차분한 세이지 · 자연스러운 대비",
        clay: "따뜻한 베이지 · 코랄",
        graphite: "중성 회색 · 뚜렷한 대비",
      },
      rules: [
        "컴포넌트는 별도 팔레트를 만들지 않고 의미·표면 변수를 사용합니다.",
        "지속되는 선택 상태와 일시적인 호버 상태를 시각적으로 구분합니다.",
        "모션 줄이기는 깊이나 포커스 의미를 없애지 않고 전환 동작을 조정합니다.",
        "생성된 CSS, 초기화 스크립트와 레지스트리 스타일 항목은 같은 테마 엔진에서 만듭니다.",
      ],
      themeStudio: "Theme Studio에서 직접 조정",
    },
    registry: {
      ...referenceSearchCopy.ko["registry"],
      path: "경로",
      responsibility: "관리하는 내용",
      ownership: [
        "설치 가능한 UI 기본 요소",
        "템플릿, 작업 화면과 차트 예제",
        "공통 유틸리티와 분석 데이터 모델",
        "프리셋 데이터와 토큰 계산",
        "항목 메타데이터와 의존성 선언",
      ],
      generated: [
        "레지스트리 소스로부터 생성합니다.",
        "문서에서도 같은 설치 엔드포인트를 제공하도록 복사합니다.",
        "동기화된 빌드 입력이며 Git 관리에서 제외합니다. 별도의 원본 소스가 아닙니다.",
        "생성된 CSS와 테마 초기화 스크립트는 같은 테마 엔진에서 만듭니다.",
      ],
      installBody:
        "네임스페이스는 하나의 URL 템플릿으로 연결됩니다. shadcn은 각 항목에 선언된 레지스트리 의존성을 함께 설치합니다. 컴포넌트를 추가하기 전에 공통 기본 테마를 한 번 설치하세요.",
      urlLabel: "레지스트리 URL 템플릿",
      installVerification:
        "전체 독립 설치 검사는 로컬 또는 수동 전체 검증 워크플로에서 실행합니다. 템플릿은 새 Next.js 프로젝트에서, 나머지 파일 포함 항목은 Next.js와 Vite에서 빌드합니다. 기본 CI는 대표 소비자 프로젝트를 검사합니다.",
      directoryBody:
        "네임스페이스, 홈페이지, 엔드포인트 템플릿, 설명과 인라인 로고를 저장합니다. 이 파일이 있다고 디렉터리 제출이나 승인이 완료된 것은 아닙니다.",
      boundaries: [
        "애플리케이션의 인증, 권한, 영구 저장, 라우팅과 업무 데이터는 레지스트리가 관리하지 않습니다.",
        "컴포넌트 설치는 애플리케이션 소유 CSS, 수정한 소스, 별칭과 경로를 덮어쓰지 않아야 합니다.",
        "폐기한 경로는 호환용 별칭으로 남기지 않고 제거합니다.",
      ],
      next: "컴포넌트 보기",
    },
    resources: {
      ...referenceSearchCopy.ko["resources"],
      products: {
        components: ["컴포넌트", "설치 가능한 UI 기본 요소와 사용 예제"],
        templates: ["템플릿", "작업 화면과 애플리케이션 페이지 구성 예제"],
        charts: ["차트", "제품 분석과 운영 지표 차트 예제"],
        customize: ["테마 설정", "프리셋, 깊이, 빛, 형태와 모션 조정"],
      },
      commands: "로컬 검증 명령",
      verificationBody:
        "이 명령들은 로컬에서 소스와 문서 빌드를 검사합니다. 소비자·브라우저 검사, 선택적 전체 검사와 배포 사이트 핵심 검사는 검증과 릴리스 문서에서 확인하세요.",
      verification: "검증과 릴리스",
      catalogBody: "생성된 공개 목록",
      registryBody: "소스 관리 위치와 생성 범위",
      tokensBody: "공통 테마 규칙과 설정 값",
    },
    accessibility: {
      ...referenceSearchCopy.ko["accessibility"],
      keyboard: [
        "대화상자, 메뉴, 탭, 콤보박스, 드로어, 툴팁과 관련 오버레이의 키보드 상태 관리는 Base UI가 담당합니다.",
        "시각적 단순화를 이유로 포커스 표시를 제거하지 않습니다.",
        "모달과 오버레이 예제에서 Escape로 닫기와 실행 버튼으로 포커스 복귀를 검사합니다.",
        "캐러셀, 크기 조절 패널, 명령 목록과 메뉴는 네이티브 또는 해당 라이브러리의 키보드 동작을 유지합니다.",
      ],
      semantics: [
        "폼 컨트롤의 레이블, 설명, 유효성 검사와 비활성 상태 관계를 명시적으로 유지합니다.",
        "지속되는 선택 상태는 보조 기술에 전달하고 호버와 시각적으로 구분합니다.",
        "차트는 시각 표시와 함께 정확한 데이터 표를 제공해 SVG에만 의존하지 않습니다.",
        "Marquee의 복제 콘텐츠는 보조 기술에서 숨기고 Image Card는 figure와 figcaption 의미를 유지합니다.",
      ],
      motion: [
        "모션 줄이기는 포커스·눌림·선택 상태를 유지하면서 전환을 제거하거나 단축합니다.",
        "깊이는 상태와 계층을 보조합니다. 파괴적 동작이나 선택 상태는 다른 시각적 표시도 제공합니다.",
        "테마 프리셋은 라이트·다크 모드에서 의미에 따른 전경·배경 토큰을 공유합니다.",
      ],
      evidence: [
        "기본 CI는 Chromium의 데스크톱 라이트·모바일 다크 문서 상호작용과 대표 Vite·Next.js 소비자 설치를 검사합니다.",
        "전체 로컬 검사와 수동 전체 검증은 Firefox·WebKit 소비자 검사와 파일이 있는 모든 레지스트리 항목의 독립 빌드를 추가합니다.",
        "회귀 검사는 테마 대비 조건, 생성 일치, 폼 조합과 상태 복구를 다룹니다.",
      ],
      limits:
        "이 검사는 검증 근거이며 포괄적인 접근성 인증은 아닙니다. 모든 컴포넌트 상태의 스크린 리더 동작, 실제 한국어·일본어·중국어 IME 입력, 모든 터치 제스처와 모든 프리셋·브라우저·보조 기술 조합을 보장하지 않습니다.",
    },
    verification: {
      ...referenceSearchCopy.ko["verification"],
      commands: "로컬 소스·빌드 검사",
      sourceBody:
        "브라우저 검사 전에 레지스트리 테스트로 의존성 구성, 문서 예제, 테마 규칙과 생성 소스의 전제를 확인합니다.",
      generation: [
        "레지스트리 목록, 두 공개 엔드포인트 복사본, 테마 CSS와 초기화 스크립트는 소스에서 생성합니다.",
        "check:generated는 생성 결과의 바이트 일치와 항목 목록 일치를 확인합니다.",
        "CI의 최종 생성 검사는 추적 파일 변경과 예상하지 못한 미추적 파일을 거부합니다.",
      ],
      default: [
        "main 푸시, 풀 리퀘스트와 comprehensive를 켜지 않은 수동 실행은 레지스트리 린트·빌드·규칙 검사, 문서 린트·타입·빌드와 생성 일치를 확인합니다.",
        "문서 상호작용은 Chromium의 데스크톱 라이트·모바일 다크에서 검사합니다. 대표 Vite·Next.js 소비자 설치는 consumer:verify --smoke로 검사합니다.",
        "개발 도구를 포함한 의존성 감사에서 높음 또는 심각 수준의 취약점이 발견되면 CI를 차단합니다.",
      ],
      comprehensive: [
        "넓은 범위의 릴리스 전에는 전체 소비자·독립 항목 검사를 로컬에서 실행하거나 Verify 워크플로를 comprehensive 옵션으로 수동 실행합니다.",
        "독립 설치 대상은 빌드된 목록에서 파일을 포함하는 모든 항목으로 정합니다.",
        "템플릿은 새 Next.js 프로젝트에서, 나머지 항목은 Next.js와 Vite에서 각각 독립 빌드합니다.",
        "수동 워크플로는 독립 설치 대상을 세 작업으로 나누고 Firefox·WebKit 소비자 검사와 detail·material 화면 검사를 추가합니다.",
      ],
      deployed: [
        "Published registry 워크플로는 build-info.json이 실행을 유발한 main 커밋과 일치할 때까지 기다립니다.",
        "배포 사이트에서는 Chromium 핵심 시나리오 세 개와 대표 레지스트리 엔드포인트 세 개만 검사합니다. 전체 설치·브라우저 조합은 로컬 또는 수동 전체 검증에서 실행합니다.",
        "실패 근거는 CI 아티팩트에 보관하며 로컬 브라우저 근거는 docs/test-results에 기록합니다.",
      ],
      release: [
        "로컬이나 CI 빌드가 통과해도 shadcn 디렉터리 승인이나 실제 배포 도메인과의 동등성을 뜻하지 않습니다.",
        "실제 도메인 검사는 정확한 배포 커밋과 공개 레지스트리 엔드포인트가 일치해야 합니다.",
      ],
    },
    credits: {
      ...referenceSearchCopy.ko["credits"],
      package: "패키지",
      role: "역할",
      roles: [
        "접근성 상호작용 기본 요소와 상태 관리",
        "레지스트리 스키마, CLI 설치와 소스 배포",
        "문서 라우팅, 레이아웃과 다국어 기반",
        "차트 렌더링",
        "호출 애플리케이션이 관리하는 표 상태 모델",
        "달력과 날짜 선택",
        "명령 팔레트 필터링과 키보드 탐색",
        "일회용 코드 입력 동작",
        "캐러셀 스크롤과 드래그 상태",
        "패널 크기 조절과 구분선 의미",
        "앱과 함께 제공하는 UI 폰트",
        "자체 호스팅 일본어 언어 메뉴 레이블 (OFL-1.1)",
        "자체 호스팅 중국어 언어 메뉴 레이블, 굵기 500 (OFL-1.1)",
      ],
      thirdPartyLicenses: "외부 라이선스",
      note: "프로젝트 자체 코드는 MIT 라이선스를 적용하며 저작권 표시는 Copyright (c) 2026 andongmin94입니다. 외부 코드와 자산은 원래 라이선스와 저작권 고지를 유지합니다.",
    },
  },
  ja: {
    "design-tokens": {
      ...referenceSearchCopy.ja["design-tokens"],
      semanticBody:
        "役割と状態を表す値です。コンポーネントは固定色の代わりにこのトークンを参照します。",
      surfacesBody:
        "浮き出し、くぼみ、ホバー、浮遊する表面の奥行きを共通の影トークンで表現します。",
      settingsBody:
        "Theme Studioはテーマのソースに定義された有限の値を組み合わせます。以下の名前はコード内で使う値です。",
      axes: { depth: "奥行き", light: "光の方向", shape: "コントロールの形", motion: "動きの時間" },
      presetDescriptions: {
        air: "冷たい青灰色・鮮やかな青",
        lavender: "紫がかった灰色・穏やかなコントラスト",
        sage: "落ち着いたセージ・自然なコントラスト",
        clay: "暖かいベージュ・コーラル",
        graphite: "中立的な灰色・明瞭なコントラスト",
      },
      rules: [
        "コンポーネントは独自の配色を持たず、意味と表面の変数を使用します。",
        "持続する選択状態は一時的なホバー状態と視覚的に区別します。",
        "動きを減らす設定は奥行きやフォーカスの意味を保ち、遷移の動作を調整します。",
        "生成CSS、初期化スクリプトとレジストリのスタイル項目は同じテーマエンジンから作ります。",
      ],
      themeStudio: "Theme Studioで調整",
    },
    registry: {
      ...referenceSearchCopy.ja["registry"],
      path: "パス",
      responsibility: "管理する内容",
      ownership: [
        "導入可能なUIの基本要素",
        "テンプレート、作業画面とチャート例",
        "共通ユーティリティと分析データモデル",
        "プリセットデータとトークン計算",
        "項目のメタデータと依存関係の宣言",
      ],
      generated: [
        "レジストリのソースから生成します。",
        "ドキュメントでも同じ導入エンドポイントを提供するために複製します。",
        "同期されたビルド入力で、Git管理から除外します。別の原本ではありません。",
        "生成CSSとテーマの初期化スクリプトは同じテーマエンジンから作ります。",
      ],
      installBody:
        "名前空間は一つのURLテンプレートで解決します。shadcnは各項目に宣言されたレジストリ依存関係をたどります。コンポーネントを追加する前に共通の基本テーマを一度導入してください。",
      urlLabel: "レジストリURLテンプレート",
      installVerification:
        "全項目の独立インストール検査はローカル、または手動の包括的ワークフローで実行します。テンプレートは新しいNext.jsプロジェクトで、その他のファイルを含む項目はNext.jsとViteの両方でビルドします。通常のCIは代表的な利用側プロジェクトを検査します。",
      directoryBody:
        "名前空間、ホームページ、エンドポイントのテンプレート、説明とインラインロゴを保存します。ファイルの存在はディレクトリへの申請や承認を意味しません。",
      boundaries: [
        "アプリケーションの認証、権限、永続化、ルーティングと業務データはレジストリが管理しません。",
        "導入時にアプリケーション所有のCSS、変更済みソース、別名やルートを上書きしてはいけません。",
        "廃止したパスは互換用の別名を残さずに削除します。",
      ],
      next: "コンポーネントを見る",
    },
    resources: {
      ...referenceSearchCopy.ja["resources"],
      products: {
        components: ["コンポーネント", "導入可能なUIの基本要素と使用例"],
        templates: ["テンプレート", "作業画面とアプリケーションのページ構成例"],
        charts: ["チャート", "製品分析と運用指標のチャート例"],
        customize: ["テーマ設定", "プリセット、奥行き、光、形と動きの調整"],
      },
      commands: "ローカル検証コマンド",
      verificationBody:
        "これらのコマンドはローカルでソースとドキュメントのビルドを検査します。利用側・ブラウザの検査、任意の全項目検査と公開サイトの主要検査は検証とリリースの文書をご覧ください。",
      verification: "検証とリリース",
      catalogBody: "生成された公開一覧",
      registryBody: "ソースの管理場所と生成範囲",
      tokensBody: "共通のテーマ規則と設定値",
    },
    accessibility: {
      ...referenceSearchCopy.ja["accessibility"],
      keyboard: [
        "ダイアログ、メニュー、タブ、コンボボックス、ドロワー、ツールチップと関連オーバーレイのキーボード状態管理はBase UIが担当します。",
        "見た目を簡潔にするためにフォーカス表示を削除しません。",
        "モーダルとオーバーレイの例ではEscapeで閉じる操作と起動ボタンへのフォーカス復帰を検査します。",
        "カルーセル、サイズ変更パネル、コマンド一覧とメニューはネイティブまたは各ライブラリのキーボード操作を維持します。",
      ],
      semantics: [
        "フォームのラベル、説明、検証と無効状態の関係を明示的に維持します。",
        "持続する選択状態を支援技術に伝え、ホバーと視覚的に区別します。",
        "チャートは視覚表示に正確なデータ表を併設し、SVGだけに依存しません。",
        "Marqueeの複製内容は支援技術から隠し、Image Cardはfigureとfigcaptionの意味を維持します。",
      ],
      motion: [
        "動きを減らす設定ではフォーカス・押下・選択状態を保ちながら遷移を除去または短縮します。",
        "奥行きは状態と階層を補助します。破壊的な操作や選択状態には他の視覚的な手掛かりも提供します。",
        "テーマのプリセットはライト・ダークモードで意味に応じた前景・背景トークンを共有します。",
      ],
      evidence: [
        "通常のCIはデスクトップのライト・モバイルのダーク表示でChromiumの文書操作を検査し、代表的なVite・Next.jsの利用側プロジェクトに導入します。",
        "全項目のローカル検査と手動の包括的検証ではFirefox・WebKitの利用側検査と、ファイルがある全レジストリ項目の独立ビルドを追加します。",
        "回帰検査はテーマのコントラスト条件、生成一致、フォームの組み合わせと状態復帰を扱います。",
      ],
      limits:
        "これらは検証の根拠であり、網羅的なアクセシビリティ認証ではありません。すべての状態でのスクリーンリーダー動作、実際の韓国語・日本語・中国語IME入力、全タッチ操作、全プリセット・ブラウザ・支援技術の組み合わせを保証しません。",
    },
    verification: {
      ...referenceSearchCopy.ja["verification"],
      commands: "ローカルのソース・ビルド検査",
      sourceBody:
        "ブラウザ検査の前にレジストリテストで依存関係、文書の例、テーマ規則と生成ソースの前提を確認します。",
      generation: [
        "レジストリ一覧、二つの公開エンドポイントの複製、テーマCSSと初期化スクリプトはソースから生成します。",
        "check:generatedは生成結果のバイト単位の一致と項目一覧の一致を確認します。",
        "CIの最終生成検査は追跡ファイルの差分と予期しない未追跡ファイルを拒否します。",
      ],
      default: [
        "mainへのプッシュ、プルリクエストとcomprehensiveを有効にしない手動実行では、レジストリのリント・ビルド・規則、文書のリント・型・ビルドと生成一致を確認します。",
        "文書操作はデスクトップのライト・モバイルのダーク表示でChromiumを使って検査します。代表的なVite・Next.jsの利用側検査にはconsumer:verify --smokeを使います。",
        "開発ツールを含む依存関係監査で高または重大な脆弱性が見つかるとCIをブロックします。",
      ],
      comprehensive: [
        "広範なリリース前には利用側・独立項目の全検査をローカルで実行するか、Verifyをcomprehensiveオプションで手動実行します。",
        "独立インストールの対象はビルドされた一覧の、ファイルを持つ全項目です。",
        "テンプレートは新しいNext.jsプロジェクトで、その他の項目はNext.jsとViteで独立してビルドします。",
        "手動ワークフローは独立インストールを三つのジョブに分割し、Firefox・WebKitの利用側検査とdetail・materialの画面検査を追加します。",
      ],
      deployed: [
        "Published registryはbuild-info.jsonが起動元のmainコミットと一致するまで待機します。",
        "公開サイトではChromiumの主要シナリオ三つと代表的なレジストリエンドポイント三つだけを検査します。全インストール・ブラウザ検査はローカルまたは手動の包括的検証で行います。",
        "失敗の根拠はCIのアーティファクトに保存し、ローカルのブラウザ検査結果はdocs/test-resultsに記録します。",
      ],
      release: [
        "ローカルまたはCIのビルド成功は、shadcnディレクトリの承認や公開ドメインとの同等性を意味しません。",
        "公開ドメインの検査は正確なデプロイコミットと公開レジストリエンドポイントが一致する必要があります。",
      ],
    },
    credits: {
      ...referenceSearchCopy.ja["credits"],
      package: "パッケージ",
      role: "役割",
      roles: [
        "アクセシブルな操作の基本要素と状態管理",
        "レジストリのスキーマ、CLI導入とソース配布",
        "文書のルーティング、レイアウトと多言語基盤",
        "チャートの描画",
        "呼び出すアプリが管理する表の状態モデル",
        "カレンダーと日付選択",
        "コマンドパレットの絞り込みとキーボード操作",
        "ワンタイムコードの入力動作",
        "カルーセルのスクロールとドラッグ状態",
        "パネルのサイズ変更と区切り線の意味",
        "アプリに同梱するUIフォント",
        "自己ホストの日本語言語メニューラベル (OFL-1.1)",
        "自己ホストの中国語言語メニューラベル、太さ500 (OFL-1.1)",
      ],
      thirdPartyLicenses: "サードパーティーのライセンス",
      note: "プロジェクト独自のコードはMITライセンスで提供し、著作権表示はCopyright (c) 2026 andongmin94です。外部コードとアセットは元のライセンスと著作権表示を維持します。",
    },
  },
  zh: {
    "design-tokens": {
      ...referenceSearchCopy.zh["design-tokens"],
      semanticBody: "这些值描述角色与状态。组件使用这些令牌，而不是硬编码颜色。",
      surfacesBody: "凸起、凹陷、悬停与浮动表面的深度使用共享阴影令牌。",
      settingsBody: "Theme Studio只组合主题源码定义的有限值。以下名称为代码中使用的值。",
      axes: { depth: "深度", light: "光照方向", shape: "控件形状", motion: "动效时长" },
      presetDescriptions: {
        air: "冷蓝灰色 · 鲜明蓝色",
        lavender: "紫灰色 · 柔和对比",
        sage: "沉静鼠尾草绿 · 自然对比",
        clay: "暖米色 · 珊瑚色",
        graphite: "中性灰色 · 清晰对比",
      },
      rules: [
        "组件使用语义与表面变量，不维护独立配色。",
        "持续选中状态与临时悬停状态保持视觉区分。",
        "减少动态效果只调整过渡行为，不移除深度或焦点语义。",
        "生成的CSS、初始化脚本与注册表样式项来自同一个主题引擎。",
      ],
      themeStudio: "在Theme Studio中调整",
    },
    registry: {
      ...referenceSearchCopy.zh["registry"],
      path: "路径",
      responsibility: "负责内容",
      ownership: [
        "可安装的UI基础组件",
        "模板、工作界面与图表示例",
        "共享工具与分析数据模型",
        "预设数据与令牌计算",
        "条目元数据与依赖声明",
      ],
      generated: [
        "从注册表源码生成。",
        "为文档复制相同的安装端点。",
        "同步的构建输入，不纳入Git管理，并非第二份原始源码。",
        "生成的CSS与主题初始化脚本来自同一个主题引擎。",
      ],
      installBody:
        "命名空间通过一个URL模板解析。shadcn会安装各条目声明的注册表依赖。添加组件前，请先安装一次共享基础主题。",
      urlLabel: "注册表URL模板",
      installVerification:
        "完整独立安装检查在本地或手动完整验证工作流中执行。模板在全新Next.js项目中构建，其他包含文件的条目在Next.js与Vite中分别构建。默认CI检查代表性的使用方项目。",
      directoryBody:
        "保存命名空间、主页、端点模板、描述与内联标志。文件存在不代表已经提交目录或获得批准。",
      boundaries: [
        "注册表不负责应用的认证、授权、持久化、路由或业务数据。",
        "安装组件不得覆盖应用自有CSS、修改过的源码、别名或路由。",
        "废弃路径直接删除，不保留兼容别名。",
      ],
      next: "浏览组件",
    },
    resources: {
      ...referenceSearchCopy.zh["resources"],
      products: {
        components: ["组件", "可安装的UI基础组件与用法示例"],
        templates: ["模板", "工作界面与应用页面组合示例"],
        charts: ["图表", "产品分析与运营指标图表示例"],
        customize: ["主题设置", "调整预设、深度、光照、形状与动效"],
      },
      commands: "本地验证命令",
      verificationBody:
        "这些命令在本地检查源码与文档构建。使用方与浏览器检查、可选的完整矩阵以及已部署站点的核心检查，请参阅验证与发布文档。",
      verification: "验证与发布",
      catalogBody: "生成的公开目录",
      registryBody: "源码管理位置与生成边界",
      tokensBody: "共享主题规则与配置值",
    },
    accessibility: {
      ...referenceSearchCopy.zh["accessibility"],
      keyboard: [
        "对话框、菜单、标签页、组合框、抽屉、提示与相关浮层的键盘状态管理由Base UI负责。",
        "不会为了视觉简洁而移除可见焦点指示。",
        "模态框与浮层示例检查Escape关闭及焦点返回触发按钮。",
        "轮播、可调整面板、命令列表与菜单保留原生或相应库的键盘交互模型。",
      ],
      semantics: [
        "表单控件明确保留标签、描述、验证与禁用状态的关联。",
        "持续选中状态会向辅助技术公开，并与悬停状态保持视觉区分。",
        "图表在视觉标记旁提供精确数据表，避免只依赖SVG表达数据。",
        "Marquee的重复内容对辅助技术隐藏；Image Card保留figure与figcaption语义。",
      ],
      motion: [
        "减少动态效果会移除或缩短过渡，同时保留焦点、按下与选中状态。",
        "深度辅助表达状态与层级；破坏性操作或选中内容还提供其他可见信号。",
        "主题预设在明亮与深色模式中共享语义前景与背景令牌。",
      ],
      evidence: [
        "默认CI检查Chromium中的桌面明亮、移动深色文档交互，并安装代表性的Vite与Next.js使用方项目。",
        "完整本地检查与手动完整验证会增加Firefox、WebKit使用方检查，以及所有含文件注册表条目的独立构建。",
        "回归检查覆盖主题对比度约束、生成一致性、表单组合与状态恢复。",
      ],
      limits:
        "这些检查是验证依据，并非全面的无障碍认证。它们不保证所有组件状态的屏幕阅读器行为、真实韩语与日语及中文IME输入、全部触摸手势，或所有预设、浏览器与辅助技术的组合。",
    },
    verification: {
      ...referenceSearchCopy.zh["verification"],
      commands: "本地源码与构建检查",
      sourceBody: "在浏览器检查前，注册表测试会验证依赖关系、文档示例、主题规则与生成源码的前提。",
      generation: [
        "注册表目录、两份公开端点、主题CSS与初始化脚本均从源码生成。",
        "check:generated要求生成产物逐字节一致，且条目列表相同。",
        "CI最终生成检查会拒绝已跟踪文件的差异与意外的未跟踪文件。",
      ],
      default: [
        "main推送、拉取请求和未开启comprehensive的手动运行会检查注册表代码规范、构建与规则，文档代码规范、类型与构建，以及生成一致性。",
        "文档交互使用Chromium的桌面明亮与移动深色模式检查。代表性的Vite与Next.js使用方安装通过consumer:verify --smoke检查。",
        "依赖审计若发现高危或严重漏洞会阻止CI通过，包括开发工具中的漏洞。",
      ],
      comprehensive: [
        "广泛发布前，请在本地执行完整使用方与独立条目检查，或手动运行Verify并开启comprehensive。",
        "独立安装矩阵从已构建目录中选取所有含文件条目。",
        "模板在全新Next.js项目中构建，其他条目在Next.js与Vite中分别独立构建。",
        "手动工作流将独立安装矩阵分成三个任务，并增加Firefox、WebKit使用方检查和detail、material界面检查。",
      ],
      deployed: [
        "Published registry工作流会等待build-info.json与触发运行的main提交一致。",
        "已部署站点只检查三个Chromium核心场景与三个代表性注册表端点。完整安装与浏览器矩阵在本地或手动完整验证中运行。",
        "失败依据保存在CI产物中，本地浏览器检查依据写入docs/test-results。",
      ],
      release: [
        "本地或CI构建通过，不代表shadcn目录批准或与已部署域名等价。",
        "实际域名检查必须匹配准确的部署提交与公开注册表端点。",
      ],
    },
    credits: {
      ...referenceSearchCopy.zh["credits"],
      package: "软件包",
      role: "职责",
      roles: [
        "无障碍交互基础组件与状态管理",
        "注册表模式、CLI安装与源码分发",
        "文档路由、布局与国际化基础",
        "图表渲染",
        "由调用应用管理的表格状态模型",
        "日历与日期选择",
        "命令面板过滤与键盘导航",
        "一次性验证码输入行为",
        "轮播滚动与拖动状态",
        "面板尺寸调整与分隔线语义",
        "随应用提供的UI字体",
        "自行托管的日语语言菜单标签 (OFL-1.1)",
        "自行托管的中文语言菜单标签，字重500 (OFL-1.1)",
      ],
      thirdPartyLicenses: "第三方许可证",
      note: "项目自有代码采用MIT许可证，版权声明为Copyright (c) 2026 andongmin94。第三方代码与资源保留原有许可证和版权声明。",
    },
  },
} as const;
