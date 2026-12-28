export const componentDocCategories = [
  {
    id: "actions-overlays",
    label: "Actions & overlays",
    description: "행동을 시작하고 맥락을 유지하는 인터랙션",
  },
  {
    id: "forms-selection",
    label: "Forms & selection",
    description: "입력, 선택, 설정을 위한 뉴모피즘 폼 컨트롤",
  },
  {
    id: "navigation-disclosure",
    label: "Navigation & disclosure",
    description: "위치, 전환, 접힌 정보를 명확히 보여주는 구조",
  },
  {
    id: "data-feedback",
    label: "Data & feedback",
    description: "상태, 진행, 콘텐츠와 데이터를 표현하는 표면",
  },
] as const;

export type ComponentDocCategory = (typeof componentDocCategories)[number]["id"];

export type ComponentApiRow = {
  component: string;
  name: string;
  type: string;
  defaultValue?: string;
  required?: boolean;
  description: string;
};

export type ComponentDoc = {
  slug: string;
  title: string;
  category: ComponentDocCategory;
  summary: string;
  description: string;
  importCode: string;
  usageCode: string;
  props: readonly ComponentApiRow[];
  accessibility: readonly string[];
};

export const componentDocs = [
  {
    slug: "accordion",
    title: "Accordion",
    category: "navigation-disclosure",
    summary: "여러 섹션을 한 번에 하나씩 또는 동시에 펼치는 disclosure group.",
    description:
      "Base UI Accordion의 상태 관리와 접근성 연결을 유지하면서 열린 항목을 inset 표면으로 표현합니다. multiple 옵션과 controlled·uncontrolled 사용을 모두 지원합니다.",
    importCode:
      '"use client";\nimport { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";',
    usageCode:
      'export default function Example() {\n    const copy = {\n        "accordion": {\n            "items": [\n                {\n                    "question": "스타일 토큰도 함께 설치되나요?",\n                    "answer": "먼저 공통 스타일을 한 번 설치하세요. 뉴모피즘 surface, shadow, radius 토큰이 프로젝트 CSS에 연결되고 각 컴포넌트가 이를 사용합니다."\n                },\n                {\n                    "question": "설치 후 소스를 수정할 수 있나요?",\n                    "answer": "네. 패키지 안에 감추지 않고 실제 TSX 파일을 프로젝트로 복사합니다."\n                },\n                {\n                    "question": "키보드 조작을 지원하나요?",\n                    "answer": "Tab으로 trigger에 접근하고 Enter 또는 Space로 내용을 열 수 있습니다."\n                }\n            ]\n        }\n    };\n    return (<div className="mx-auto w-full max-w-[620px]">\n          <Accordion defaultValue={["tokens"]}>\n            <AccordionItem value="tokens">\n              <AccordionTrigger>\n                {copy.accordion.items[0].question}\n              </AccordionTrigger>\n              <AccordionContent>\n                {copy.accordion.items[0].answer}\n              </AccordionContent>\n            </AccordionItem>\n            <AccordionItem value="source">\n              <AccordionTrigger>\n                {copy.accordion.items[1].question}\n              </AccordionTrigger>\n              <AccordionContent>\n                {copy.accordion.items[1].answer}\n              </AccordionContent>\n            </AccordionItem>\n            <AccordionItem value="keyboard">\n              <AccordionTrigger>\n                {copy.accordion.items[2].question}\n              </AccordionTrigger>\n              <AccordionContent>\n                {copy.accordion.items[2].answer}\n              </AccordionContent>\n            </AccordionItem>\n          </Accordion>\n        </div>);\n}',
    props: [
      {
        component: "Accordion",
        name: "multiple",
        type: "boolean",
        defaultValue: "false",
        description: "여러 항목을 동시에 펼칠 수 있게 합니다.",
      },
      {
        component: "Accordion",
        name: "value / defaultValue",
        type: "Value[]",
        description:
          "열린 항목의 controlled 또는 초기 uncontrolled 값 배열입니다. 원소 타입 Value를 콜백과 상태에 그대로 유지합니다.",
      },
      {
        component: "Accordion",
        name: "onValueChange",
        type: "(value: Value[], eventDetails) => void",
        description: "열린 항목이 바뀔 때 Value[]와 이벤트 정보를 전달합니다.",
      },
      {
        component: "AccordionItem",
        name: "value",
        type: "any",
        description:
          "항목을 식별하는 고유 값입니다. 생략하면 ID를 자동 생성합니다. 제어값이나 초기 열림을 지정할 때는 루트 값과 일치시킵니다.",
      },
      {
        component: "AccordionItem",
        name: "disabled",
        type: "boolean",
        defaultValue: "false",
        description: "항목의 trigger를 비활성화합니다.",
      },
      {
        component: "AccordionContent",
        name: "keepMounted",
        type: "boolean",
        defaultValue: "false",
        description: "닫힌 상태에도 패널을 DOM에 유지합니다.",
      },
    ],
    accessibility: [
      "Base UI가 trigger와 panel의 aria-expanded, aria-controls 연결을 관리합니다.",
      "Tab으로 trigger에 접근하고 Enter 또는 Space로 항목을 열고 닫습니다.",
      "AccordionTrigger는 실제 버튼이므로 제목 안에 별도의 중첩 버튼을 넣지 않습니다.",
    ],
  },
  {
    slug: "alert",
    title: "Alert",
    category: "data-feedback",
    summary: "중요한 상태와 결과를 읽기 쉬운 메시지로 전달하는 표면.",
    description:
      "아이콘, 제목, 설명을 정렬하는 조합형 Alert입니다. default, success, destructive 변형은 공통 표면과 읽기 쉬운 텍스트를 유지하며, 제공한 아이콘의 색상으로 상태를 구분합니다. 상태 자체는 제목과 설명으로도 표현하세요. 긴 식별자와 URL은 좁은 영역에서도 줄바꿈됩니다.",
    importCode:
      '"use client";\nimport * as React from "react";\nimport { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";',
    usageCode:
      'function PreviewStack({ children, compact = false }: {\n    children: React.ReactNode;\n    compact?: boolean;\n}) {\n    return <div className={compact ? "mx-auto grid w-full max-w-[540px] gap-5" : "grid w-full gap-5"}>{children}</div>;\n}\nexport default function Example() {\n    const copy = {\n        "alert": {\n            "newVersion": "새 Registry 버전",\n            "newVersionBody": "로컬 소스를 다시 설치하면 변경점을 확인할 수 있습니다.",\n            "synced": "동기화 완료",\n            "syncedBody": "56개 컴포넌트가 현재 프로젝트와 일치합니다.",\n            "missingTokens": "토큰을 찾을 수 없습니다",\n            "missingTokensBody": "globals.css에 base 항목을 먼저 설치해 주세요."\n        }\n    };\n    return (<PreviewStack>\n          <Alert>\n            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7h.01"/></svg>\n            <AlertTitle>{copy.alert.newVersion}</AlertTitle>\n            <AlertDescription>{copy.alert.newVersionBody}</AlertDescription>\n          </Alert>\n          <Alert variant="success">\n            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 4 4L19 6"/></svg>\n            <AlertTitle>{copy.alert.synced}</AlertTitle>\n            <AlertDescription>{copy.alert.syncedBody}</AlertDescription>\n          </Alert>\n          <Alert variant="destructive">\n            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 17h.01"/></svg>\n            <AlertTitle>{copy.alert.missingTokens}</AlertTitle>\n            <AlertDescription>{copy.alert.missingTokensBody}</AlertDescription>\n          </Alert>\n        </PreviewStack>);\n}',
    props: [
      {
        component: "Alert",
        name: "variant",
        type: '"default" | "success" | "destructive"',
        defaultValue: '"default"',
        description: "메시지의 의미와 시각적 상태를 선택합니다.",
      },
      {
        component: "Alert",
        name: "children",
        type: "React.ReactNode",
        description: "아이콘, AlertTitle, AlertDescription을 배치합니다.",
      },
      {
        component: "Alert",
        name: "className",
        type: "string",
        description: "기본 표면 스타일을 확장합니다.",
      },
    ],
    accessibility: [
      "Alert는 role=alert를 사용하므로 동적으로 나타나는 중요한 메시지에 적합합니다.",
      "페이지 로드 때부터 보이는 일반 안내에는 role=alert의 즉시 읽기가 불필요할 수 있으므로 role을 덮어쓰거나 다른 컨테이너를 사용합니다.",
      "장식 아이콘에는 aria-hidden=true를 지정하고 의미는 제목과 설명 텍스트로도 전달합니다.",
    ],
  },
  {
    slug: "avatar",
    title: "Avatar",
    category: "data-feedback",
    summary: "이미지 로딩 실패에도 fallback을 유지하는 프로필 표면.",
    description:
      "Base UI Avatar 기반으로 이미지 로딩과 fallback 전환을 처리합니다. 세 가지 크기, 상태 badge, 겹쳐진 group과 잔여 인원 count를 제공합니다.",
    importCode:
      '"use client";\nimport * as React from "react";\nimport { Avatar, AvatarBadge, AvatarFallback, AvatarGroup, AvatarGroupCount } from "@/components/ui/avatar";',
    usageCode:
      'function PreviewStack({ children, compact = false }: {\n    children: React.ReactNode;\n    compact?: boolean;\n}) {\n    return <div className={compact ? "mx-auto grid w-full max-w-[540px] gap-5" : "grid w-full gap-5"}>{children}</div>;\n}\nexport default function Example() {\n    const copy = {\n        "avatar": {\n            "team": "팀",\n            "remaining": "추가 팀원 9명"\n        }\n    };\n    return (<PreviewStack compact>\n          <div className="flex items-center gap-3">\n            <Avatar size="sm">\n              <AvatarFallback>SM</AvatarFallback>\n            </Avatar>\n            <Avatar>\n              <AvatarFallback>AM</AvatarFallback>\n              <AvatarBadge />\n            </Avatar>\n            <Avatar size="lg">\n              <AvatarFallback>UI</AvatarFallback>\n              <AvatarBadge />\n            </Avatar>\n          </div>\n          <div className="flex flex-wrap items-center justify-between gap-8 p-4">\n            <span className="text-sm font-medium text-[var(--muted-foreground)]">{copy.avatar.team}</span>\n            <AvatarGroup>\n              <Avatar><AvatarFallback>AN</AvatarFallback></Avatar>\n              <Avatar><AvatarFallback>DE</AvatarFallback></Avatar>\n              <Avatar><AvatarFallback>SO</AvatarFallback></Avatar>\n              <AvatarGroupCount><span aria-hidden="true">+9</span><span className="sr-only">{copy.avatar.remaining}</span></AvatarGroupCount>\n            </AvatarGroup>\n          </div>\n        </PreviewStack>);\n}',
    props: [
      {
        component: "Avatar",
        name: "size",
        type: '"sm" | "default" | "lg"',
        defaultValue: '"default"',
        description: "Avatar와 badge의 크기를 함께 변경합니다.",
      },
      {
        component: "AvatarImage",
        name: "src",
        type: "string",
        description: "표시할 이미지 URL입니다.",
      },
      {
        component: "AvatarImage",
        name: "alt",
        type: "string",
        required: true,
        description: "이미지가 전달하는 사람이나 대상의 대체 텍스트입니다.",
      },
      {
        component: "AvatarFallback",
        name: "delay",
        type: "number",
        defaultValue: "0",
        description: "fallback을 표시하기 전 대기 시간입니다.",
      },
      {
        component: "AvatarBadge",
        name: "children",
        type: "React.ReactNode",
        description: "상태 점 또는 작은 상태 아이콘을 표시합니다.",
      },
    ],
    accessibility: [
      "사람을 식별하는 이미지에는 이름을 alt로 제공하고, 주변에 같은 이름이 있으면 빈 alt를 사용할 수 있습니다.",
      "AvatarBadge가 온라인 여부처럼 의미를 전달하면 aria-label이나 시각적으로 숨긴 텍스트를 제공합니다.",
      "AvatarGroupCount의 시각적 숫자는 aria-hidden으로 숨기고, sr-only 텍스트로 추가 인원 수의 의미를 설명합니다.",
    ],
  },
  {
    slug: "badge",
    title: "Badge",
    category: "data-feedback",
    summary: "상태와 분류를 짧고 선명하게 표시하는 inline label.",
    description:
      "다섯 가지 변형을 제공하는 가벼운 span 기반 컴포넌트입니다. 시각적 강조만 제공하고 별도의 상호작용이나 암묵적 ARIA role은 추가하지 않습니다.",
    importCode: '"use client";\nimport { Badge } from "@/components/ui/badge";',
    usageCode:
      'export default function Example() {\n    return (<div className="flex items-center gap-3 flex-wrap justify-center">\n          <Badge>Default</Badge>\n          <Badge variant="primary">Primary</Badge>\n          <Badge variant="soft">Soft</Badge>\n          <Badge variant="outline">Outline</Badge>\n          <Badge variant="destructive">Destructive</Badge>\n        </div>);\n}',
    props: [
      {
        component: "Badge",
        name: "variant",
        type: '"default" | "primary" | "soft" | "outline" | "destructive"',
        defaultValue: '"default"',
        description: "상태의 강조 수준과 색상을 선택합니다.",
      },
      {
        component: "Badge",
        name: "children",
        type: "React.ReactNode",
        required: true,
        description: "짧은 상태 또는 분류 텍스트입니다.",
      },
      {
        component: "Badge",
        name: "className",
        type: "string",
        description: "크기, 간격, 색상을 확장합니다.",
      },
    ],
    accessibility: [
      "Badge는 기본적으로 span이므로 상태에 맞는 텍스트를 직접 제공해야 합니다.",
      "색상만으로 상태를 구분하지 말고 Ready, Failed 같은 명시적 문구를 사용합니다.",
      "클릭 동작이 필요하면 Badge에 이벤트를 붙이지 말고 Button 또는 링크 안에서 사용합니다.",
    ],
  },
  {
    slug: "breadcrumb",
    title: "Breadcrumb",
    category: "navigation-disclosure",
    summary: "현재 페이지까지의 경로를 의미 있는 순서 목록으로 표시합니다.",
    description:
      "nav와 ol의 기본 시맨틱을 보존하며 링크, 현재 페이지, separator, 축약 표시를 조합할 수 있습니다. 현재 페이지는 aria-current=page로 자동 표시됩니다.",
    importCode:
      '"use client";\nimport { Breadcrumb, BreadcrumbEllipsis, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";',
    usageCode:
      'export default function Example() {\n    const copy = {\n        "breadcrumb": {\n            "label": "페이지 경로"\n        }\n    };\n    return (<Breadcrumb aria-label={copy.breadcrumb.label}>\n          <BreadcrumbList>\n            <BreadcrumbItem>\n              <BreadcrumbLink href={"/components"}>\n                Components\n              </BreadcrumbLink>\n            </BreadcrumbItem>\n            <BreadcrumbItem>\n              <BreadcrumbSeparator />\n              <BreadcrumbEllipsis />\n            </BreadcrumbItem>\n            <BreadcrumbItem>\n              <BreadcrumbSeparator />\n              <BreadcrumbLink href={"/components"}>\n                Navigation\n              </BreadcrumbLink>\n            </BreadcrumbItem>\n            <BreadcrumbItem>\n              <BreadcrumbSeparator />\n              <BreadcrumbPage>Breadcrumb</BreadcrumbPage>\n            </BreadcrumbItem>\n          </BreadcrumbList>\n        </Breadcrumb>);\n}',
    props: [
      {
        component: "Breadcrumb",
        name: "aria-label",
        type: "string",
        defaultValue: '"breadcrumb"',
        description: "경로 탐색 영역의 접근 가능한 이름입니다.",
      },
      {
        component: "BreadcrumbLink",
        name: "href",
        type: "string",
        required: true,
        description: "상위 경로의 실제 URL입니다.",
      },
      {
        component: "BreadcrumbPage",
        name: "children",
        type: "React.ReactNode",
        required: true,
        description: "현재 페이지 이름이며 aria-current=page가 적용됩니다.",
      },
      {
        component: "BreadcrumbSeparator",
        name: "children",
        type: "React.ReactNode",
        defaultValue: '"/"',
        description:
          "다음 BreadcrumbItem 안에 배치하는 시각적 구분자입니다. 항목과 함께 줄바꿈되며 보조기술에서는 숨겨집니다.",
      },
    ],
    accessibility: [
      "Breadcrumb는 aria-label=breadcrumb인 nav이고 목록은 순서 있는 ol입니다.",
      "마지막 항목에는 링크 대신 BreadcrumbPage를 사용해 aria-current=page를 전달합니다.",
      "Separator와 Ellipsis는 장식 요소로 보조기술에서 숨겨집니다.",
    ],
  },
  {
    slug: "button",
    title: "Button",
    category: "actions-overlays",
    summary: "raised, pressed, primary 상태를 갖는 기본 행동 컨트롤.",
    description:
      "네이티브 button을 사용해 폼과 키보드 동작을 그대로 유지합니다. 다섯 가지 variant와 네 가지 size를 제공하며 active 상태는 inset shadow로 눌림을 표현합니다.",
    importCode:
      '"use client";\nimport * as React from "react";\nimport { Button } from "@/components/ui/button";',
    usageCode:
      'function PreviewStack({ children, compact = false }: {\n    children: React.ReactNode;\n    compact?: boolean;\n}) {\n    return <div className={compact ? "mx-auto grid w-full max-w-[540px] gap-5" : "grid w-full gap-5"}>{children}</div>;\n}\nexport default function Example() {\n    const copy = {\n        "button": {\n            "delete": "삭제",\n            "small": "작게",\n            "large": "크게",\n            "addItem": "항목 추가",\n            "disabled": "비활성"\n        }\n    };\n    return (<PreviewStack>\n          <div className="flex items-center gap-3 flex-wrap justify-center">\n            <Button>Default</Button>\n            <Button variant="primary">Primary</Button>\n            <Button variant="soft">Soft</Button>\n            <Button variant="ghost">Ghost</Button>\n            <Button variant="destructive">{copy.button.delete}</Button>\n          </div>\n          <div className="flex items-center gap-3 flex-wrap justify-center">\n            <Button size="sm">{copy.button.small}</Button>\n            <Button>Default</Button>\n            <Button size="lg">{copy.button.large}</Button>\n            <Button size="icon" aria-label={copy.button.addItem}><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5v14"/></svg></Button>\n            <Button disabled>{copy.button.disabled}</Button>\n          </div>\n        </PreviewStack>);\n}',
    props: [
      {
        component: "Button",
        name: "variant",
        type: '"default" | "primary" | "soft" | "ghost" | "destructive"',
        defaultValue: '"default"',
        description: "버튼의 의미와 표면 강조를 선택합니다.",
      },
      {
        component: "Button",
        name: "size",
        type: '"sm" | "default" | "lg" | "icon"',
        defaultValue: '"default"',
        description: "높이와 좌우 여백을 선택합니다.",
      },
      {
        component: "Button",
        name: "type",
        type: '"button" | "submit" | "reset"',
        defaultValue: '"button"',
        description: "네이티브 버튼 동작을 결정합니다.",
      },
      {
        component: "Button",
        name: "disabled",
        type: "boolean",
        defaultValue: "false",
        description: "클릭과 키보드 동작을 비활성화합니다.",
      },
    ],
    accessibility: [
      "네이티브 button이므로 Space와 Enter 키 동작 및 disabled 의미를 유지합니다.",
      "icon 크기 버튼에는 동작을 설명하는 aria-label을 반드시 제공합니다.",
      "링크 이동에는 Button 클릭 핸들러 대신 의미에 맞는 anchor 또는 Link를 사용합니다.",
    ],
  },
  {
    slug: "card",
    title: "Card",
    category: "data-feedback",
    summary: "콘텐츠를 raised, soft, inset 또는 flat 표면으로 묶고 accent 면으로 강조합니다.",
    description:
      "Header, Title, Description, Action, Content, Footer를 조합하는 레이아웃 컴포넌트입니다. 기본 root는 div이므로 콘텐츠의 의미에 맞춰 제목과 상호작용 요소를 구성합니다.",
    importCode:
      '"use client";\nimport { Badge } from "@/components/ui/badge";\nimport { Button } from "@/components/ui/button";\nimport { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";\nimport { Progress } from "@/components/ui/progress";',
    usageCode:
      'export default function Example() {\n    const copy = {\n        "card": {\n            "marketOverview": "시장 요약",\n            "marketOverviewBody": "오늘 관심 종목의 흐름을 한눈에 확인하세요.",\n            "live": "실시간",\n            "details": "상세 보기",\n            "insetSurface": "함몰 표면",\n            "insetSurfaceBody": "보조 정보에는 눌린 깊이를 적용할 수 있습니다.",\n            "portfolioTarget": "포트폴리오 목표"\n        }\n    };\n    return (<div className="grid gap-5 sm:grid-cols-2">\n          <Card className="min-w-0">\n            <CardHeader>\n              <CardTitle>{copy.card.marketOverview}</CardTitle>\n              <CardDescription>{copy.card.marketOverviewBody}</CardDescription>\n              <CardAction>\n                <Badge variant="primary">{copy.card.live}</Badge>\n              </CardAction>\n            </CardHeader>\n            <CardContent>\n              <div className="flex items-baseline justify-between gap-4 [&_strong]:text-2xl [&_span]:text-[var(--success)]">\n                <strong>₩72,400</strong>\n                <span>+2.41%</span>\n              </div>\n            </CardContent>\n            <CardFooter>\n              <Button variant="soft" className="w-full">\n                {copy.card.details}\n              </Button>\n            </CardFooter>\n          </Card>\n          <Card className="min-w-0" variant="inset">\n            <CardHeader>\n              <CardTitle>{copy.card.insetSurface}</CardTitle>\n              <CardDescription>{copy.card.insetSurfaceBody}</CardDescription>\n            </CardHeader>\n            <CardContent>\n              <Progress aria-label={copy.card.portfolioTarget} value={68}/>\n            </CardContent>\n          </Card>\n        </div>);\n}',
    props: [
      {
        component: "Card",
        name: "variant",
        type: '"raised" | "accent" | "soft" | "inset" | "flat"',
        defaultValue: '"raised"',
        description: "표면의 깊이와 테두리 표현을 선택합니다.",
      },
      {
        component: "Card",
        name: "children",
        type: "React.ReactNode",
        required: true,
        description: "Card의 조합형 하위 요소를 배치합니다.",
      },
      {
        component: "CardAction",
        name: "children",
        type: "React.ReactNode",
        description: "Header 우측의 행동 또는 상태 영역입니다.",
      },
      {
        component: "CardTitle",
        name: "children",
        type: "React.ReactNode",
        required: true,
        description: "기본 h3로 렌더링되는 Card 제목입니다.",
      },
    ],
    accessibility: [
      "Card 자체는 div이며 landmark나 article role을 자동으로 추가하지 않습니다.",
      "페이지의 heading 순서에 맞지 않으면 CardTitle 대신 적절한 제목 요소를 구성합니다.",
      "Card 전체를 클릭 가능하게 만들 때 내부 버튼과 링크가 중첩되지 않도록 합니다.",
    ],
  },
  {
    slug: "checkbox",
    title: "Checkbox",
    category: "forms-selection",
    summary: "boolean과 indeterminate 상태를 지원하는 네이티브 체크박스.",
    description:
      "투명한 native input 위에 뉴모피즘 표면을 겹쳐 폼 제출과 브라우저 접근성을 유지합니다. controlled, uncontrolled, indeterminate 상태와 shadcn식 onCheckedChange를 제공합니다.",
    importCode:
      '"use client";\nimport * as React from "react";\nimport { Checkbox, type CheckedState } from "@/components/ui/checkbox";\nimport { Label } from "@/components/ui/label";',
    usageCode:
      'function PreviewStack({ children, compact = false }: {\n    children: React.ReactNode;\n    compact?: boolean;\n}) {\n    return <div className={compact ? "mx-auto grid w-full max-w-[540px] gap-5" : "grid w-full gap-5"}>{children}</div>;\n}\nexport default function Example() {\n    const [mixed, setMixed] = React.useState<CheckedState>("indeterminate");\n    const copy = {\n        "checkbox": {\n            "priceAlerts": "가격 알림 받기",\n            "partialWorkspace": "일부 워크스페이스에 적용됨",\n            "unavailable": "사용할 수 없는 옵션"\n        }\n    };\n    return (<PreviewStack compact>\n          <Label className="inline-flex w-fit cursor-pointer items-center gap-2.5 text-sm" htmlFor="docs-checkbox-checked">\n            <Checkbox id="docs-checkbox-checked" defaultChecked/>\n            {copy.checkbox.priceAlerts}\n          </Label>\n          <Label className="inline-flex w-fit cursor-pointer items-center gap-2.5 text-sm" htmlFor="docs-checkbox-mixed">\n            <Checkbox id="docs-checkbox-mixed" checked={mixed} onCheckedChange={setMixed}/>\n            {copy.checkbox.partialWorkspace}\n          </Label>\n          <Label className="inline-flex w-fit cursor-pointer items-center gap-2.5 text-sm" htmlFor="docs-checkbox-disabled">\n            <Checkbox id="docs-checkbox-disabled" disabled/>\n            {copy.checkbox.unavailable}\n          </Label>\n        </PreviewStack>);\n}',
    props: [
      {
        component: "Checkbox",
        name: "checked",
        type: 'boolean | "indeterminate"',
        description: "controlled 체크 또는 혼합 상태입니다.",
      },
      {
        component: "Checkbox",
        name: "defaultChecked",
        type: "boolean",
        defaultValue: "false",
        description: "uncontrolled 초기 체크 상태입니다.",
      },
      {
        component: "Checkbox",
        name: "onCheckedChange",
        type: "(checked: boolean) => void",
        description:
          "사용자 조작으로 변경된 실제 체크 여부를 boolean으로 전달합니다. 혼합 상태는 checked에 지정합니다.",
      },
      {
        component: "Checkbox",
        name: "onChange",
        type: "React.ChangeEventHandler<HTMLInputElement>",
        description:
          "실제 native checkbox의 change event를 받습니다. onCheckedChange보다 먼저 호출됩니다.",
      },
      {
        component: "Checkbox",
        name: "disabled",
        type: "boolean",
        defaultValue: "false",
        description: "입력과 포인터 동작을 비활성화합니다.",
      },
      {
        component: "Checkbox",
        name: "name / value / required",
        type: "native input props",
        description: "폼 제출에 사용하는 네이티브 checkbox 속성입니다.",
      },
    ],
    accessibility: [
      "실제 input[type=checkbox]를 사용하므로 폼 제출과 키보드 Space 동작을 유지합니다.",
      "Label의 htmlFor와 Checkbox의 id를 연결하거나 Checkbox를 label 안에 배치합니다.",
      "indeterminate 상태에서는 aria-checked=mixed와 DOM indeterminate 속성이 함께 설정됩니다.",
    ],
  },
  {
    slug: "dialog",
    title: "Dialog",
    category: "actions-overlays",
    summary: "포커스를 안전하게 가두고 원래 trigger로 돌려보내는 모달 표면.",
    description:
      "Base UI Dialog 기반으로 Portal, Backdrop, Popup, 제목, 설명, 닫기 동작을 조합합니다. Escape, 외부 클릭, focus trap과 복귀 동작을 primitive가 처리합니다.",
    importCode:
      '"use client";\nimport * as React from "react";\nimport { Button } from "@/components/ui/button";\nimport { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";\nimport { Input } from "@/components/ui/input";\nimport { Label } from "@/components/ui/label";',
    usageCode:
      'function PreviewStack({ children, compact = false }: {\n    children: React.ReactNode;\n    compact?: boolean;\n}) {\n    return <div className={compact ? "mx-auto grid w-full max-w-[540px] gap-5" : "grid w-full gap-5"}>{children}</div>;\n}\nfunction PreviewField({ children, htmlFor, label }: {\n    children: React.ReactNode;\n    htmlFor?: string;\n    label: string;\n}) {\n    return <div className="grid gap-2">{htmlFor ? <Label htmlFor={htmlFor}>{label}</Label> : <span className="text-sm font-medium">{label}</span>}{children}</div>;\n}\nexport default function Example() {\n    const copy = {\n        "dialog": {\n            "editProfile": "프로필 편집",\n            "description": "공개 프로필에 표시될 이름과 핸들을 변경합니다.",\n            "name": "이름",\n            "username": "사용자 이름",\n            "cancel": "취소",\n            "save": "저장",\n            "hint": "열어서 focus trap과 Escape 닫기를 확인하세요."\n        }\n    };\n    return (<div className="flex items-center gap-3">\n          <Dialog>\n            <DialogTrigger render={<Button variant="primary"/>}>\n              {copy.dialog.editProfile}\n            </DialogTrigger>\n            <DialogContent showCloseButton={false}>\n              <DialogHeader>\n                <DialogTitle>{copy.dialog.editProfile}</DialogTitle>\n                <DialogDescription>{copy.dialog.description}</DialogDescription>\n              </DialogHeader>\n              <PreviewStack compact>\n                <PreviewField htmlFor="docs-dialog-name" label={copy.dialog.name}>\n                  <Input defaultValue="Andongmin" id="docs-dialog-name"/>\n                </PreviewField>\n                <PreviewField htmlFor="docs-dialog-username" label={copy.dialog.username}>\n                  <Input defaultValue="@softsurface" id="docs-dialog-username"/>\n                </PreviewField>\n              </PreviewStack>\n              <DialogFooter>\n                <DialogClose render={<Button variant="soft"/>}>\n                  {copy.dialog.cancel}\n                </DialogClose>\n                <DialogClose render={<Button variant="primary"/>}>\n                  {copy.dialog.save}\n                </DialogClose>\n              </DialogFooter>\n            </DialogContent>\n          </Dialog>\n          <span className="text-xs text-[var(--muted-foreground)]">{copy.dialog.hint}</span>\n        </div>);\n}',
    props: [
      {
        component: "Dialog",
        name: "open / defaultOpen",
        type: "boolean",
        defaultValue: "false",
        description: "controlled 또는 초기 uncontrolled 열림 상태입니다.",
      },
      {
        component: "Dialog",
        name: "onOpenChange",
        type: "(open: boolean) => void",
        description: "열림 상태가 바뀔 때 호출됩니다.",
      },
      {
        component: "Dialog",
        name: "modal",
        type: 'boolean | "trap-focus"',
        defaultValue: "true",
        description:
          "true는 배경 조작과 스크롤을 막고 포커스를 가둡니다. false는 배경 조작을 허용하고, trap-focus는 포커스만 가둡니다.",
      },
      {
        component: "DialogTrigger / DialogClose",
        name: "render",
        type: "ReactElement | (props, state) => ReactElement",
        description: "버튼이나 링크에 trigger 또는 close 동작을 합성합니다.",
      },
      {
        component: "DialogContent",
        name: "showCloseButton",
        type: "boolean",
        defaultValue: "true",
        description: "우측 상단 기본 닫기 버튼을 표시합니다.",
      },
      {
        component: "DialogContent",
        name: "overlayClassName",
        type: "string | (state) => string",
        description: "Backdrop의 색상, blur, 전환을 별도로 확장합니다.",
      },
      {
        component: "Dialog",
        name: "disablePointerDismissal",
        type: "boolean",
        defaultValue: "false",
        description: "외부 pointer press로 Dialog가 닫히지 않게 합니다.",
      },
    ],
    accessibility: [
      "DialogContent 안에 DialogTitle을 제공하고 보조 설명은 DialogDescription으로 연결합니다.",
      "Base UI가 모달 포커스 트랩, Escape 닫기, 닫힌 뒤 trigger로의 포커스 복귀를 관리합니다.",
      "DialogFooter의 취소 버튼은 DialogClose로 감싸 명시적인 닫기 동작을 제공합니다.",
    ],
  },
  {
    slug: "dropdown-menu",
    title: "Dropdown Menu",
    category: "actions-overlays",
    summary: "행동, 선택, submenu를 키보드로 탐색하는 맥락 메뉴.",
    description:
      "Base UI Menu 기반의 완전한 조합 API입니다. 일반 item, checkbox, radio group, label, separator, shortcut, 중첩 submenu를 한 표면 안에서 구성할 수 있습니다.",
    importCode:
      '"use client";\nimport * as React from "react";\nimport { Button } from "@/components/ui/button";\nimport { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem, DropdownMenuGroup, DropdownMenuLabel, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";',
    usageCode:
      'export default function Example() {\n    const [pages, setPages] = React.useState<string[]>([]);\n    const [showDepthGrid, setShowDepthGrid] = React.useState(true);\n    const [dropdownTheme, setDropdownTheme] = React.useState("system");\n    const copy = {\n        "dropdown": {\n            "workspaceMenu": "워크스페이스 메뉴",\n            "workspace": "내 워크스페이스",\n            "newPage": "새 페이지",\n            "duplicate": "복제",\n            "showDepthGrid": "깊이 가이드 표시",\n            "theme": "테마",\n            "light": "라이트",\n            "dark": "다크",\n            "system": "시스템",\n            "resetWorkspace": "워크스페이스 초기화"\n        }\n    };\n    return (<div className="grid min-w-0 justify-items-center gap-3"><DropdownMenu>\n          <DropdownMenuTrigger render={<Button variant="soft"/>}>\n            {copy.dropdown.workspaceMenu} <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>\n          </DropdownMenuTrigger>\n          <DropdownMenuContent align="start">\n            <DropdownMenuGroup>\n              <DropdownMenuLabel>{copy.dropdown.workspace}</DropdownMenuLabel>\n              <DropdownMenuSeparator />\n              <DropdownMenuItem onClick={() => setPages(items => [...items, copy.dropdown.newPage])}>\n  {copy.dropdown.newPage}\n</DropdownMenuItem>\n              <DropdownMenuItem onClick={() => setPages(items => [...items, (items.at(-1) ?? copy.dropdown.workspace) + " · " + copy.dropdown.duplicate])}>{copy.dropdown.duplicate}</DropdownMenuItem>\n              <DropdownMenuCheckboxItem checked={showDepthGrid} onCheckedChange={setShowDepthGrid}>\n                {copy.dropdown.showDepthGrid}\n              </DropdownMenuCheckboxItem>\n              <DropdownMenuSub>\n                <DropdownMenuSubTrigger>{copy.dropdown.theme}</DropdownMenuSubTrigger>\n                <DropdownMenuSubContent>\n                  <DropdownMenuRadioGroup value={dropdownTheme} onValueChange={setDropdownTheme}>\n                    <DropdownMenuRadioItem value="light">\n                      {copy.dropdown.light}\n                    </DropdownMenuRadioItem>\n                    <DropdownMenuRadioItem value="dark">\n                      {copy.dropdown.dark}\n                    </DropdownMenuRadioItem>\n                    <DropdownMenuRadioItem value="system">\n                      {copy.dropdown.system}\n                    </DropdownMenuRadioItem>\n                  </DropdownMenuRadioGroup>\n                </DropdownMenuSubContent>\n              </DropdownMenuSub>\n              <DropdownMenuSeparator />\n              <DropdownMenuItem variant="destructive" onClick={() => setPages([])} disabled={pages.length === 0}>\n                {copy.dropdown.resetWorkspace}\n              </DropdownMenuItem>\n            </DropdownMenuGroup>\n          </DropdownMenuContent>\n        </DropdownMenu>\n<output className="text-sm text-[var(--muted-foreground)]" aria-live="polite">\n  {pages.length ? pages[pages.length-1] : copy.dropdown.workspace} · {pages.length + 1}\n</output>\n</div>);\n}',
    props: [
      {
        component: "DropdownMenu",
        name: "open / defaultOpen",
        type: "boolean",
        defaultValue: "false",
        description: "controlled 또는 초기 uncontrolled 열림 상태입니다.",
      },
      {
        component: "DropdownMenu",
        name: "onOpenChange",
        type: "(open: boolean) => void",
        description: "메뉴 열림 상태가 바뀔 때 호출됩니다.",
      },
      {
        component: "DropdownMenuTrigger",
        name: "render",
        type: "ReactElement | (props, state) => ReactElement",
        description: "버튼이나 링크에 trigger 동작을 합성합니다.",
      },
      {
        component: "DropdownMenuContent",
        name: "side / align",
        type: '"top" | "right" | "bottom" | "left" | "inline-start" | "inline-end" / "start" | "center" | "end"',
        defaultValue: '"bottom" / "start"',
        description: "trigger를 기준으로 popup 위치를 정합니다.",
      },
      {
        component: "DropdownMenuContent",
        name: "sideOffset",
        type: "number | ((data) => number)",
        defaultValue: "8",
        description:
          "trigger와 popup 사이의 간격(px)입니다. 함수는 anchor·positioner의 width와 height, side, align을 받아 간격을 반환합니다.",
      },
      {
        component: "DropdownMenuSubContent",
        name: "side",
        type: "Positioner side",
        defaultValue: '"inline-end"',
        description:
          "DirectionProvider의 방향을 따라 LTR에서는 오른쪽, RTL에서는 왼쪽으로 열립니다. side로 기본 방향을 바꿀 수 있습니다.",
      },
      {
        component: "DropdownMenuItem",
        name: "variant",
        type: '"default" | "destructive"',
        defaultValue: '"default"',
        description: "일반 또는 위험 행동 스타일을 선택합니다.",
      },
      {
        component: "DropdownMenuItem / Label",
        name: "inset",
        type: "boolean",
        defaultValue: "false",
        description: "indicator가 있는 행과 텍스트 시작 위치를 맞춥니다.",
      },
      {
        component: "DropdownMenuCheckboxItem",
        name: "checked",
        type: "boolean",
        description: "checkbox item의 controlled 상태입니다.",
      },
      {
        component: "DropdownMenuCheckboxItem",
        name: "onCheckedChange",
        type: "(checked) => void",
        description: "checkbox item 상태가 바뀔 때 호출됩니다.",
      },
    ],
    accessibility: [
      "Base UI가 Arrow 키 탐색, Home, End, typeahead, Escape 닫기와 포커스 복귀를 처리합니다.",
      "DropdownMenuItem에는 명령을 설명하는 명확한 텍스트를 제공하고 위험 행동은 variant뿐 아니라 문구로도 구분합니다.",
      "CheckboxItem은 checked와 onCheckedChange를 함께 사용해 상태를 직접 유지합니다.",
    ],
  },
  {
    slug: "input",
    title: "Input",
    category: "forms-selection",
    summary: "focus와 validation 상태가 선명한 inset 단일 행 입력.",
    description:
      "native input의 모든 속성을 전달하며 뉴모피즘 inset 표면, file input, disabled, aria-invalid 상태를 일관되게 표현합니다.",
    importCode:
      '"use client";\nimport * as React from "react";\nimport { Input } from "@/components/ui/input";\nimport { Label } from "@/components/ui/label";',
    usageCode:
      'function PreviewStack({ children, compact = false }: {\n    children: React.ReactNode;\n    compact?: boolean;\n}) {\n    return <div className={compact ? "mx-auto grid w-full max-w-[540px] gap-5" : "grid w-full gap-5"}>{children}</div>;\n}\nfunction PreviewField({ children, htmlFor, label }: {\n    children: React.ReactNode;\n    htmlFor?: string;\n    label: string;\n}) {\n    return <div className="grid gap-2">{htmlFor ? <Label htmlFor={htmlFor}>{label}</Label> : <span className="text-sm font-medium">{label}</span>}{children}</div>;\n}\nexport default function Example() {\n    const copy = {\n        "input": {\n            "email": "이메일",\n            "invalid": "오류 상태",\n            "error": "올바른 이메일 주소를 입력하세요.",\n            "disabled": "비활성",\n            "readOnlyWorkspace": "읽기 전용 워크스페이스"\n        }\n    };\n    return (<PreviewStack>\n          <PreviewField htmlFor="docs-input-email" label={copy.input.email}>\n            <Input id="docs-input-email" type="email" placeholder="you@example.com"/>\n          </PreviewField>\n          <PreviewField htmlFor="docs-input-invalid" label={copy.input.invalid}>\n            <Input aria-invalid aria-describedby="docs-input-error" defaultValue="wrong-address" id="docs-input-invalid"/>\n            <p id="docs-input-error" className="text-sm text-[var(--neu-error-text)]">{copy.input.error}</p>\n          </PreviewField>\n          <PreviewField htmlFor="docs-input-disabled" label={copy.input.disabled}>\n            <Input defaultValue={copy.input.readOnlyWorkspace} disabled id="docs-input-disabled"/>\n          </PreviewField>\n        </PreviewStack>);\n}',
    props: [
      {
        component: "Input",
        name: "type",
        type: "React.HTMLInputTypeAttribute",
        defaultValue: '"text" (browser default)',
        description: "email, password, file 등 native input 유형입니다.",
      },
      {
        component: "Input",
        name: "value / defaultValue",
        type: "string | number",
        description: "controlled 또는 초기 uncontrolled 값입니다.",
      },
      {
        component: "Input",
        name: "placeholder",
        type: "string",
        description: "값의 형식을 보조하는 짧은 예시입니다.",
      },
      {
        component: "Input",
        name: "disabled / required / readOnly",
        type: "boolean",
        defaultValue: "false",
        description: "native 입력 제약을 설정합니다.",
      },
      {
        component: "Input",
        name: "aria-invalid",
        type: "boolean | string",
        description: "오류 상태의 테두리와 focus ring을 활성화합니다.",
      },
    ],
    accessibility: [
      "Label의 htmlFor와 Input의 id를 연결하거나 aria-label을 제공합니다.",
      "placeholder는 Label을 대신하지 않으며 입력 형식의 예시로만 사용합니다.",
      "오류가 있으면 aria-invalid와 함께 오류 문구의 id를 aria-describedby로 연결합니다.",
    ],
  },
  {
    slug: "input-group",
    title: "Input Group",
    category: "forms-selection",
    summary: "입력, addon, action을 하나의 inset 표면으로 묶는 조합형 필드.",
    description:
      "InputGroupInput 또는 InputGroupTextarea에 앞뒤 addon, 보조 텍스트, button을 조합합니다. root의 focus-within 상태가 그룹 전체에 하나의 focus 표현을 제공합니다.",
    importCode:
      '"use client";\nimport * as React from "react";\nimport { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput, InputGroupText, InputGroupTextarea } from "@/components/ui/input-group";\nimport { Label } from "@/components/ui/label";',
    usageCode:
      'function PreviewStack({ children, compact = false }: {\n    children: React.ReactNode;\n    compact?: boolean;\n}) {\n    return <div className={compact ? "mx-auto grid w-full max-w-[540px] gap-5" : "grid w-full gap-5"}>{children}</div>;\n}\nfunction PreviewField({ children, htmlFor, label }: {\n    children: React.ReactNode;\n    htmlFor?: string;\n    label: string;\n}) {\n    return <div className="grid gap-2">{htmlFor ? <Label htmlFor={htmlFor}>{label}</Label> : <span className="text-sm font-medium">{label}</span>}{children}</div>;\n}\nexport default function Example() {\n    const copy = {\n        "inputGroup": {\n            "search": "검색",\n            "searchPlaceholder": "컴포넌트 검색...",\n            "website": "웹사이트",\n            "message": "메시지",\n            "messagePlaceholder": "짧은 메모를 입력하세요...",\n            "send": "보내기"\n        }\n    };\n    return (<PreviewStack>\n          <PreviewField htmlFor="docs-input-group-search" label={copy.inputGroup.search}>\n            <InputGroup>\n              <InputGroupAddon aria-hidden="true"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg></InputGroupAddon>\n              <InputGroupInput id="docs-input-group-search" placeholder={copy.inputGroup.searchPlaceholder}/>\n              <InputGroupButton>{copy.inputGroup.search}</InputGroupButton>\n            </InputGroup>\n          </PreviewField>\n          <PreviewField htmlFor="docs-input-group-website" label={copy.inputGroup.website}>\n            <InputGroup>\n              <InputGroupAddon><InputGroupText>https://</InputGroupText></InputGroupAddon>\n              <InputGroupInput defaultValue="neumorphism.local" id="docs-input-group-website"/>\n            </InputGroup>\n          </PreviewField>\n          <PreviewField htmlFor="docs-input-group-message" label={copy.inputGroup.message}>\n            <InputGroup>\n              <InputGroupTextarea id="docs-input-group-message" placeholder={copy.inputGroup.messagePlaceholder}/>\n              <InputGroupButton>{copy.inputGroup.send}</InputGroupButton>\n            </InputGroup>\n          </PreviewField>\n        </PreviewStack>);\n}',
    props: [
      {
        component: "InputGroup",
        name: "children",
        type: "React.ReactNode",
        required: true,
        description: "control, addon, text, button을 순서대로 배치합니다.",
      },
      {
        component: "InputGroup",
        name: "aria-label / aria-labelledby",
        type: "string",
        description: "role=group에 필요한 경우 그룹 전체의 이름을 제공합니다.",
      },
      {
        component: "InputGroupInput",
        name: "native input props",
        type: 'React.ComponentProps<"input">',
        description: "id, name, type, value, onChange 등의 native 속성입니다.",
      },
      {
        component: "InputGroupTextarea",
        name: "native textarea props",
        type: 'React.ComponentProps<"textarea">',
        description: "여러 줄 control의 native 속성입니다.",
      },
      {
        component: "InputGroupButton",
        name: "type",
        type: '"button" | "submit" | "reset"',
        defaultValue: '"button"',
        description: "그룹 action의 버튼 유형입니다.",
      },
    ],
    accessibility: [
      "root의 role=group은 input의 이름을 만들지 않으므로 control 자체를 Label과 연결해야 합니다.",
      "순수 장식 addon은 aria-hidden=true로 숨기고 단위나 접두어처럼 필요한 텍스트는 그대로 읽히게 둡니다.",
      "아이콘만 있는 InputGroupButton에는 aria-label을 제공합니다.",
    ],
  },
  {
    slug: "label",
    title: "Label",
    category: "forms-selection",
    summary: "폼 control의 이름과 클릭 영역을 연결하는 native label.",
    description:
      "native label을 얇게 감싼 컴포넌트로 모든 표준 속성을 전달합니다. peer-disabled 상태와 일치하는 글자색과 cursor를 제공합니다.",
    importCode:
      '"use client";\nimport * as React from "react";\nimport { Input } from "@/components/ui/input";\nimport { Label } from "@/components/ui/label";\nimport { Switch } from "@/components/ui/switch";',
    usageCode:
      'function PreviewStack({ children, compact = false }: {\n    children: React.ReactNode;\n    compact?: boolean;\n}) {\n    return <div className={compact ? "mx-auto grid w-full max-w-[540px] gap-5" : "grid w-full gap-5"}>{children}</div>;\n}\nfunction PreviewField({ children, htmlFor, label }: {\n    children: React.ReactNode;\n    htmlFor?: string;\n    label: string;\n}) {\n    return <div className="grid gap-2">{htmlFor ? <Label htmlFor={htmlFor}>{label}</Label> : <span className="text-sm font-medium">{label}</span>}{children}</div>;\n}\nexport default function Example() {\n    const copy = {\n        "label": {\n            "caption": "레이블을 클릭하면 연결된 입력으로 이동합니다.",\n            "email": "이메일 주소",\n            "weeklyReport": "주간 리포트 받기"\n        }\n    };\n    return (<PreviewStack>\n          <PreviewField label={copy.label.caption}>\n            <Label htmlFor="docs-label-email">{copy.label.email}</Label>\n            <Input id="docs-label-email" type="email" placeholder="name@company.com"/>\n          </PreviewField>\n          <Label className="inline-flex w-fit cursor-pointer items-center gap-2.5 text-sm" htmlFor="docs-label-switch">\n            <Switch id="docs-label-switch" defaultChecked/>\n            {copy.label.weeklyReport}\n          </Label>\n        </PreviewStack>);\n}',
    props: [
      {
        component: "Label",
        name: "htmlFor",
        type: "string",
        description: "연결할 form control의 id입니다.",
      },
      {
        component: "Label",
        name: "children",
        type: "React.ReactNode",
        required: true,
        description: "control의 목적을 설명하는 텍스트입니다.",
      },
      {
        component: "Label",
        name: "className",
        type: "string",
        description: "레이아웃과 상태 스타일을 확장합니다.",
      },
    ],
    accessibility: [
      "htmlFor는 대상 control의 id와 정확히 일치해야 합니다.",
      "RadioGroup처럼 여러 control을 묶는 이름에는 단독 Label 대신 fieldset/legend 또는 aria-labelledby를 사용합니다.",
      "필수 여부와 보조 설명은 시각적 표시뿐 아니라 required, aria-describedby로도 전달합니다.",
    ],
  },
  {
    slug: "pagination",
    title: "Pagination",
    category: "navigation-disclosure",
    summary: "현재 페이지와 이전·다음 이동을 명시하는 raised 링크 모음.",
    description:
      "nav, ul, li, anchor의 시맨틱을 유지하는 조합형 pagination입니다. 활성 페이지, 이전·다음 링크, 축약 표시를 제공합니다.",
    importCode:
      '"use client";\nimport * as React from "react";\nimport { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination";',
    usageCode:
      'export default function Example() {\n    const [paginationPage, setPaginationPage] = React.useState(2);\n    const copy = {\n        "pagination": {\n            "label": "페이지 이동",\n            "previous": "이전",\n            "previousLabel": "이전 페이지로 이동",\n            "next": "다음",\n            "nextLabel": "다음 페이지로 이동"\n        }\n    };\n    return (<Pagination aria-label={copy.pagination.label}>\n          <PaginationContent>\n            <PaginationItem>\n              <PaginationPrevious aria-label={copy.pagination.previousLabel} aria-disabled={paginationPage === 1} href={paginationPage === 1 ? undefined : "#pagination-example"} tabIndex={paginationPage === 1 ? -1 : undefined} onClick={event => { event.preventDefault(); setPaginationPage(value => Math.max(1, value - 1)); }}>{copy.pagination.previous}</PaginationPrevious>\n            </PaginationItem>\n            {[1, 2, 3].map(value => <PaginationItem key={value}>\n              <PaginationLink href="#pagination-example" isActive={paginationPage === value} onClick={event => { event.preventDefault(); setPaginationPage(value); }}>{value}</PaginationLink>\n            </PaginationItem>)}\n            <PaginationItem>\n              <PaginationNext aria-label={copy.pagination.nextLabel} aria-disabled={paginationPage === 3} href={paginationPage === 3 ? undefined : "#pagination-example"} tabIndex={paginationPage === 3 ? -1 : undefined} onClick={event => { event.preventDefault(); setPaginationPage(value => Math.min(3, value + 1)); }}>{copy.pagination.next}</PaginationNext>\n            </PaginationItem>\n          </PaginationContent>\n        </Pagination>);\n}',
    props: [
      {
        component: "Pagination",
        name: "aria-label",
        type: "string",
        defaultValue: '"pagination"',
        description: "pagination navigation 영역의 접근 가능한 이름입니다.",
      },
      {
        component: "PaginationLink",
        name: "href",
        type: "string",
        description:
          "이동 가능한 페이지의 실제 URL입니다. 이동할 수 없는 이전·다음 항목에는 생략합니다.",
      },
      {
        component: "PaginationLink",
        name: "isActive",
        type: "boolean",
        defaultValue: "false",
        description: "현재 페이지 스타일과 aria-current=page를 설정합니다.",
      },
      {
        component: "PaginationPrevious / PaginationNext",
        name: "children",
        type: "React.ReactNode",
        defaultValue: '"Previous" / "Next"',
        description:
          "기본 이동 문구를 교체합니다. 좁은 컨테이너에서는 문구를 시각적으로 숨기고 방향 아이콘을 유지합니다.",
      },
    ],
    accessibility: [
      "각 페이지는 실제 href가 있는 링크여야 브라우저 탐색과 새 탭 열기를 유지합니다. 이동할 수 없는 이전·다음 항목은 href를 생략하고 aria-disabled와 tabIndex=-1을 지정하거나 비대화형 텍스트로 표시합니다. aria-disabled만으로는 링크 이동이 차단되지 않습니다.",
      "현재 페이지 하나에만 isActive를 지정해 aria-current=page를 설정합니다.",
      "Previous와 Next에는 기본 aria-label이 있으며 지역화가 필요하면 덮어씁니다. 매우 좁은 컨테이너에서는 생략 표시 항목을 숨겨 이동 링크가 공간을 확보합니다.",
    ],
  },
  {
    slug: "progress",
    title: "Progress",
    category: "data-feedback",
    summary: "완료 정도를 inset track과 primary fill로 표시하는 진행 상태.",
    description:
      "Base UI Progress의 progressbar 시맨틱을 사용합니다. value는 필수이며 null을 전달하면 indeterminate 상태가 됩니다. min과 max로 범위를 정하고 유효한 value를 그 범위로 정규화합니다. 트랙과 인디케이터는 자동으로 렌더링하며 children을 받지 않습니다. 보이는 레이블은 외부에 배치합니다.",
    importCode:
      '"use client";\nimport * as React from "react";\nimport { Progress } from "@/components/ui/progress";',
    usageCode:
      'function PreviewStack({ children, compact = false }: {\n    children: React.ReactNode;\n    compact?: boolean;\n}) {\n    return <div className={compact ? "mx-auto grid w-full max-w-[540px] gap-5" : "grid w-full gap-5"}>{children}</div>;\n}\nexport default function Example() {\n    const copy = {\n        "progress": {\n            "registryBuild": "Registry 빌드",\n            "themeTokens": "테마 토큰",\n            "waiting": "데이터 대기 중"\n        }\n    };\n    return (<PreviewStack>\n          <div className="grid gap-3 border-b border-[var(--border)] py-3.5 [&>div]:flex [&>div]:items-center [&>div]:justify-between [&>div]:gap-4 [&>div]:text-sm">\n            <div>\n              <span>{copy.progress.registryBuild}</span>\n              <strong>82%</strong>\n            </div>\n            <Progress aria-label={copy.progress.registryBuild} value={82}/>\n          </div>\n          <div className="grid gap-3 border-b border-[var(--border)] py-3.5 [&>div]:flex [&>div]:items-center [&>div]:justify-between [&>div]:gap-4 [&>div]:text-sm">\n            <div>\n              <span>{copy.progress.themeTokens}</span>\n              <strong>12 / 16</strong>\n            </div>\n            <Progress aria-label={copy.progress.themeTokens} max={16} value={12}/>\n          </div>\n          <div className="grid gap-3 border-b border-[var(--border)] py-3.5 [&>div]:flex [&>div]:items-center [&>div]:justify-between [&>div]:gap-4 [&>div]:text-sm">\n            <div>\n              <span>{copy.progress.waiting}</span>\n              <strong>—</strong>\n            </div>\n            <Progress aria-label={copy.progress.waiting} aria-valuetext={copy.progress.waiting} value={null}/>\n          </div>\n        </PreviewStack>);\n}',
    props: [
      {
        component: "Progress",
        name: "value",
        type: "number | null",
        required: true,
        description:
          "min과 max 사이로 제한되는 현재 진행 값입니다. 진행률을 알 수 없으면 null을 전달합니다.",
      },
      {
        component: "Progress",
        name: "min",
        type: "number",
        defaultValue: "0",
        description: "범위의 최솟값입니다. 유한한 숫자가 아니면 0을 사용합니다.",
      },
      {
        component: "Progress",
        name: "max",
        type: "number",
        defaultValue: "100",
        description:
          "min보다 큰 최댓값입니다. 유한한 숫자가 아니거나 min 이하이면 Math.max(min + 100, 100)을 사용합니다.",
      },
      {
        component: "Progress",
        name: "aria-label / aria-labelledby",
        type: "string",
        description: "진행 중인 작업의 접근 가능한 이름입니다.",
      },
      {
        component: "Progress",
        name: "getAriaValueText",
        type: "(formattedValue: string, value: number | null) => string",
        description: "수치 외 설명이 필요한 경우 aria-valuetext를 만듭니다.",
      },
    ],
    accessibility: [
      "Progress에는 '파일 업로드'처럼 작업을 설명하는 aria-label 또는 aria-labelledby가 필요합니다.",
      "화면에 백분율을 표시해도 progressbar와 자동 연결되지 않으므로 명시적으로 레이블을 연결합니다.",
      "value를 null로 두면 indeterminate 상태이며 완료 비율 텍스트를 함께 표시하지 않습니다.",
    ],
  },
  {
    slug: "radio-group",
    title: "Radio Group",
    category: "forms-selection",
    summary: "하나의 값을 선택하는 native radio input 그룹.",
    description:
      "React context로 name과 선택 상태를 공유하면서 각 항목은 실제 input[type=radio]로 렌더링합니다. controlled와 uncontrolled 값, 가로·세로 배치, disabled와 required를 지원합니다.",
    importCode:
      '"use client";\nimport { Label } from "@/components/ui/label";\nimport { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";',
    usageCode:
      'export default function Example() {\n    const copy = {\n        "radio": {\n            "label": "인터페이스 밀도",\n            "compact": "좁게",\n            "compactBody": "한 화면에 더 많은 정보를 표시합니다.",\n            "comfortable": "기본",\n            "comfortableBody": "기본 간격과 부드러운 깊이를 사용합니다.",\n            "spacious": "넓게",\n            "spaciousBody": "터치 환경에 넉넉한 간격을 제공합니다."\n        }\n    };\n    return (<RadioGroup defaultValue="comfortable" aria-label={copy.radio.label}>\n          <Label className="flex w-full max-w-[560px] cursor-pointer items-center gap-3 border-b border-[var(--border)] px-1 py-3.5 [&_small]:text-[var(--muted-foreground)]" htmlFor="density-compact-doc">\n            <RadioGroupItem id="density-compact-doc" value="compact"/>\n            <span className="grid flex-1 gap-1">\n              <strong>{copy.radio.compact}</strong>\n              <small>{copy.radio.compactBody}</small>\n            </span>\n          </Label>\n          <Label className="flex w-full max-w-[560px] cursor-pointer items-center gap-3 border-b border-[var(--border)] px-1 py-3.5 [&_small]:text-[var(--muted-foreground)]" htmlFor="density-comfortable-doc">\n            <RadioGroupItem id="density-comfortable-doc" value="comfortable"/>\n            <span className="grid flex-1 gap-1">\n              <strong>{copy.radio.comfortable}</strong>\n              <small>{copy.radio.comfortableBody}</small>\n            </span>\n          </Label>\n          <Label className="flex w-full max-w-[560px] cursor-pointer items-center gap-3 border-b border-[var(--border)] px-1 py-3.5 [&_small]:text-[var(--muted-foreground)]" htmlFor="density-spacious-doc">\n            <RadioGroupItem id="density-spacious-doc" value="spacious"/>\n            <span className="grid flex-1 gap-1">\n              <strong>{copy.radio.spacious}</strong>\n              <small>{copy.radio.spaciousBody}</small>\n            </span>\n          </Label>\n        </RadioGroup>);\n}',
    props: [
      {
        component: "RadioGroup",
        name: "value / defaultValue",
        type: "string",
        description: "controlled 또는 초기 uncontrolled 선택 값입니다.",
      },
      {
        component: "RadioGroup",
        name: "onValueChange",
        type: "(value: string) => void",
        description: "선택 값이 바뀔 때 호출됩니다.",
      },
      {
        component: "RadioGroup",
        name: "orientation",
        type: '"horizontal" | "vertical"',
        defaultValue: '"vertical"',
        description: "배치 방향과 aria-orientation을 설정합니다.",
      },
      {
        component: "RadioGroup",
        name: "name",
        type: "string",
        defaultValue: "generated id",
        description: "항목이 공유하는 native radio name입니다.",
      },
      {
        component: "RadioGroup",
        name: "disabled / required",
        type: "boolean",
        defaultValue: "false",
        description:
          "모든 항목의 입력 제약을 설정합니다. required인 그룹은 개별 항목에 required={false}를 전달해도 필수 선택 상태를 유지합니다.",
      },
      {
        component: "RadioGroupItem",
        name: "value",
        type: "string",
        required: true,
        description: "항목이 선택됐을 때 그룹에 전달할 값입니다.",
      },
    ],
    accessibility: [
      "RadioGroup root에는 aria-label 또는 aria-labelledby로 그룹 전체의 이름을 제공합니다.",
      "각 RadioGroupItem은 id와 Label htmlFor를 연결합니다.",
      "실제 radio input을 사용하므로 브라우저의 폼 제출과 키보드 선택 동작을 유지합니다. 필수 선택 여부는 그룹의 aria-required와 각 input의 required에 반영됩니다.",
    ],
  },
  {
    slug: "scroll-area",
    title: "Scroll Area",
    category: "data-feedback",
    summary: "브라우저의 native scrolling을 유지하는 테마형 overflow 표면.",
    description:
      "overflow-auto와 native scrollbar를 사용해 휠, 터치, 키보드, 브라우저 접근성을 그대로 유지합니다.",
    importCode:
      '"use client";\nimport { Badge } from "@/components/ui/badge";\nimport { ScrollArea } from "@/components/ui/scroll-area";',
    usageCode:
      'export default function Example() {\n    const copy = {\n        "scrollArea": {\n            "label": "컴포넌트 상태 목록",\n            "categories": {\n                "accessibility": "접근성",\n                "overlay": "오버레이",\n                "data": "데이터",\n                "input": "입력",\n                "composite": "복합"\n            },\n            "statuses": {\n                "ready": "준비됨",\n                "review": "검토",\n                "planned": "예정"\n            }\n        }\n    };\n    return (<ScrollArea role="region" tabIndex={0} aria-label={copy.scrollArea.label} className="h-[280px] w-full max-w-[580px] p-2.5">\n          {[\n            [\n                "NVDA",\n                copy.scrollArea.categories.accessibility,\n                copy.scrollArea.statuses.ready,\n                "ready",\n            ],\n            [\n                "Dialog",\n                copy.scrollArea.categories.overlay,\n                copy.scrollArea.statuses.ready,\n                "ready",\n            ],\n            [\n                "Data table",\n                copy.scrollArea.categories.data,\n                copy.scrollArea.statuses.review,\n                "review",\n            ],\n            [\n                "Slider",\n                copy.scrollArea.categories.input,\n                copy.scrollArea.statuses.ready,\n                "ready",\n            ],\n            [\n                "Tooltip",\n                copy.scrollArea.categories.overlay,\n                copy.scrollArea.statuses.ready,\n                "ready",\n            ],\n            [\n                "Calendar",\n                copy.scrollArea.categories.composite,\n                copy.scrollArea.statuses.planned,\n                "planned",\n            ],\n            [\n                "Command",\n                copy.scrollArea.categories.composite,\n                copy.scrollArea.statuses.planned,\n                "planned",\n            ],\n        ].map(([name, category, state, stateId]) => (<div className="flex items-center justify-between gap-4 border-b border-[var(--border)] p-3.5 last:border-0 [&>span]:grid [&>span]:gap-1 [&_small]:text-[var(--muted-foreground)]" key={name}>\n              <span><strong>{name}</strong><small>{category}</small></span>\n              <Badge variant={stateId === "ready" ? "primary" : "soft"}>\n                {state}\n              </Badge>\n            </div>))}\n        </ScrollArea>);\n}',
    props: [
      {
        component: "ScrollArea",
        name: "className",
        type: "string",
        description: "높이 또는 너비를 제한해 overflow 영역을 만듭니다.",
      },
      {
        component: "ScrollArea",
        name: "tabIndex",
        type: "number",
        description: "내부에 focusable 요소가 없을 때 키보드 스크롤 진입점을 제공합니다.",
      },
      {
        component: "ScrollArea",
        name: "aria-label / aria-labelledby",
        type: "string",
        description: '독립적으로 탐색할 영역이면 role="region"과 함께 콘텐츠 이름을 제공합니다.',
      },
    ],
    accessibility: [
      "native overflow를 사용하므로 화면 읽기 도구와 터치 스크롤을 가로채지 않습니다.",
      "내부에 링크나 버튼이 전혀 없다면 tabIndex=0으로 키보드 사용자가 영역에 진입하게 합니다.",
    ],
  },
  {
    slug: "select",
    title: "Select",
    category: "forms-selection",
    summary: "브라우저 접근성을 보존한 native select 표면.",
    description:
      "native select, optgroup, option을 그대로 사용하면서 inset field와 장식 chevron을 적용합니다. 모바일 플랫폼의 기본 picker와 폼 제출 동작을 유지합니다.",
    importCode:
      '"use client";\nimport * as React from "react";\nimport { Label } from "@/components/ui/label";\nimport { Select, SelectGroup, SelectItem } from "@/components/ui/select";',
    usageCode:
      'function PreviewStack({ children, compact = false }: {\n    children: React.ReactNode;\n    compact?: boolean;\n}) {\n    return <div className={compact ? "mx-auto grid w-full max-w-[540px] gap-5" : "grid w-full gap-5"}>{children}</div>;\n}\nfunction PreviewField({ children, htmlFor, label }: {\n    children: React.ReactNode;\n    htmlFor?: string;\n    label: string;\n}) {\n    return <div className="grid gap-2">{htmlFor ? <Label htmlFor={htmlFor}>{label}</Label> : <span className="text-sm font-medium">{label}</span>}{children}</div>;\n}\nexport default function Example() {\n    const copy = {\n        "select": {\n            "region": "지역",\n            "asiaPacific": "아시아 태평양",\n            "seoul": "대한민국 서울",\n            "tokyo": "일본 도쿄",\n            "singapore": "싱가포르",\n            "northAmerica": "북아메리카",\n            "sanFrancisco": "미국 샌프란시스코",\n            "disabled": "비활성",\n            "selectedByAdmin": "관리자가 선택함"\n        }\n    };\n    return (<PreviewStack>\n          <PreviewField htmlFor="docs-select-region" label={copy.select.region}>\n            <Select defaultValue="kr" id="docs-select-region">\n              <SelectGroup label={copy.select.asiaPacific}>\n                <SelectItem value="kr">{copy.select.seoul}</SelectItem>\n                <SelectItem value="jp">{copy.select.tokyo}</SelectItem>\n                <SelectItem value="sg">{copy.select.singapore}</SelectItem>\n              </SelectGroup>\n              <SelectGroup label={copy.select.northAmerica}>\n                <SelectItem value="us-west">\n                  {copy.select.sanFrancisco}\n                </SelectItem>\n              </SelectGroup>\n            </Select>\n          </PreviewField>\n          <PreviewField htmlFor="docs-select-disabled" label={copy.select.disabled}>\n            <Select disabled defaultValue="locked" id="docs-select-disabled">\n              <SelectItem value="locked">\n                {copy.select.selectedByAdmin}\n              </SelectItem>\n            </Select>\n          </PreviewField>\n        </PreviewStack>);\n}',
    props: [
      {
        component: "Select",
        name: "value / defaultValue",
        type: "string | number | readonly string[]",
        description: "controlled 또는 초기 uncontrolled 선택 값입니다.",
      },
      {
        component: "Select",
        name: "onChange",
        type: "React.ChangeEventHandler<HTMLSelectElement>",
        description: "native select 값이 바뀔 때 호출됩니다.",
      },
      {
        component: "Select",
        name: "disabled / required / multiple",
        type: "boolean",
        defaultValue: "false",
        description: "native select의 입력 제약과 다중 선택을 설정합니다.",
      },
      {
        component: "SelectItem",
        name: "value",
        type: "string | number | readonly string[]",
        required: true,
        description: "option이 제출하는 값입니다.",
      },
      {
        component: "SelectGroup",
        name: "label",
        type: "string",
        required: true,
        description: "optgroup의 선택지 묶음 이름입니다.",
      },
    ],
    accessibility: [
      "Label의 htmlFor와 Select의 id를 연결합니다.",
      "첫 option을 placeholder로 사용할 때 빈 value와 disabled를 조합하고 실제 Label은 유지합니다.",
      "native select를 사용하므로 운영체제의 키보드 및 모바일 picker 동작을 그대로 제공합니다.",
    ],
  },
  {
    slug: "separator",
    title: "Separator",
    category: "data-feedback",
    summary: "관련 콘텐츠 사이의 경계를 빛과 얇은 그림자로 표현하는 구분선.",
    description:
      "수평과 수직 방향을 지원하며 기본값은 장식용입니다. 의미 있는 섹션 경계가 필요하면 decorative=false로 separator role과 aria-orientation을 활성화할 수 있습니다.",
    importCode:
      '"use client";\nimport * as React from "react";\nimport { Separator } from "@/components/ui/separator";',
    usageCode:
      'function PreviewStack({ children, compact = false }: {\n    children: React.ReactNode;\n    compact?: boolean;\n}) {\n    return <div className={compact ? "mx-auto grid w-full max-w-[540px] gap-5" : "grid w-full gap-5"}>{children}</div>;\n}\nexport default function Example() {\n    const copy = {\n        "separator": {\n            "title": "컴포넌트 문서",\n            "description": "예제, 설치 방법, 속성 정보를 확인하세요.",\n            "preview": "미리보기",\n            "installation": "설치"\n        }\n    };\n    return (<PreviewStack>\n          <div className="grid gap-1 [&_span]:text-sm [&_span]:text-[var(--muted-foreground)]">\n            <strong>{copy.separator.title}</strong>\n            <span>{copy.separator.description}</span>\n          </div>\n          <Separator />\n          <div className="flex items-center gap-3 h-5 text-sm">\n            <a href="#preview">{copy.separator.preview}</a>\n            <Separator decorative={false} orientation="vertical"/>\n            <a href="#installation">{copy.separator.installation}</a>\n            <Separator decorative={false} orientation="vertical"/>\n            <a href="#api-reference">API</a>\n          </div>\n        </PreviewStack>);\n}',
    props: [
      {
        component: "Separator",
        name: "orientation",
        type: '"horizontal" | "vertical"',
        defaultValue: '"horizontal"',
        description: "구분선의 방향과 크기 스타일을 설정합니다.",
      },
      {
        component: "Separator",
        name: "decorative",
        type: "boolean",
        defaultValue: "true",
        description: "true면 장식 요소로 숨기고 false면 role=separator를 사용합니다.",
      },
      {
        component: "Separator",
        name: "className",
        type: "string",
        description: "여백, 길이, 최소 높이를 확장합니다.",
      },
    ],
    accessibility: [
      "단순 시각적 경계에는 기본 decorative=true를 유지합니다.",
      "문서 구조상 의미 있는 경계라면 decorative=false를 사용해 role=separator를 노출합니다.",
      "수직 separator는 부모가 높이를 제공하거나 className으로 명시적인 높이를 설정해야 합니다.",
    ],
  },
  {
    slug: "skeleton",
    title: "Skeleton",
    category: "data-feedback",
    summary: "로딩될 콘텐츠의 크기와 위치를 미리 보여주는 inset placeholder.",
    description:
      "단순 div 기반의 pulse placeholder입니다. 시각적 로딩 형태만 제공하며 aria-hidden=true로 보조기술에서 숨겨집니다.",
    importCode: '"use client";\nimport { Skeleton } from "@/components/ui/skeleton";',
    usageCode:
      'export default function Example() {\n    const copy = {\n        "skeleton": {\n            "loading": "콘텐츠 로딩 중"\n        }\n    };\n    return (<div className="w-full max-w-[520px] overflow-hidden rounded-[var(--neu-radius-surface)] border border-[var(--border)]" role="status">\n          <span className="sr-only">{copy.skeleton.loading}</span>\n          <Skeleton className="h-[150px] w-full rounded-none"/>\n          <div className="grid gap-4 p-5">\n            <div className="flex items-center gap-3">\n              <Skeleton className="size-12 rounded-full"/>\n              <div className="grid flex-1 gap-2.5">\n                <Skeleton className="h-3.5 w-[58%]"/>\n                <Skeleton className="h-2.5 w-full"/>\n              </div>\n            </div>\n            <Skeleton className="h-2.5 w-full"/>\n            <Skeleton className="h-2.5 w-full max-w-[72%]"/>\n          </div>\n        </div>);\n}',
    props: [
      {
        component: "Skeleton",
        name: "className",
        type: "string",
        required: true,
        description: "placeholder의 너비, 높이, radius를 설정합니다.",
      },
      {
        component: "Skeleton",
        name: "aria-hidden",
        type: "boolean",
        defaultValue: "true",
        description: "장식 placeholder를 접근성 트리에서 숨깁니다.",
      },
    ],
    accessibility: [
      "Skeleton 자체는 aria-hidden이므로 별도의 sr-only 상태 문구나 role=status를 주변에 제공합니다.",
      "로딩 영역에는 필요에 따라 aria-busy=true를 설정하고 완료되면 제거합니다.",
      "pulse 애니메이션은 전역 prefers-reduced-motion 규칙에 따라 사실상 비활성화됩니다.",
    ],
  },
  {
    slug: "slider",
    title: "Slider",
    category: "forms-selection",
    summary: "하나 또는 여러 값을 가로·세로 track에서 조정하는 범위 컨트롤.",
    description:
      "Base UI Slider 기반으로 단일 값과 number[] range API를 제공합니다. 배열 항목 수만큼 thumb를 만들고 thumbLabels로 각 input의 이름을 지정하며, 가로·세로 방향과 controlled·uncontrolled 값을 지원합니다.",
    importCode:
      '"use client";\nimport * as React from "react";\nimport { Slider } from "@/components/ui/slider";',
    usageCode:
      'function PreviewStack({ children, compact = false }: {\n    children: React.ReactNode;\n    compact?: boolean;\n}) {\n    return <div className={compact ? "mx-auto grid w-full max-w-[540px] gap-5" : "grid w-full gap-5"}>{children}</div>;\n}\nexport default function Example() {\n    const [sliderValue, setSliderValue] = React.useState([32, 72]);\n    const priceFormatter = new Intl.NumberFormat("ko", { style: "currency", currency: "KRW", maximumFractionDigits: 0 });\n    const copy = {\n        "slider": {\n            "priceRange": "가격 범위",\n            "minimumPrice": "최저 가격",\n            "maximumPrice": "최고 가격",\n            "verticalVolume": "세로 음량",\n            "verticalOrientation": "세로 방향"\n        }\n    };\n    return (<PreviewStack>\n          <div className="grid gap-3 border-b border-[var(--border)] py-3.5 [&>div]:flex [&>div]:items-center [&>div]:justify-between [&>div]:gap-4 [&>div]:text-sm">\n            <div>\n              <span>{copy.slider.priceRange}</span>\n              <strong>₩{sliderValue[0]}K – ₩{sliderValue[1]}K</strong>\n            </div>\n            <Slider aria-label={copy.slider.priceRange} max={100} min={0} step={1} thumbLabels={[\n            copy.slider.minimumPrice,\n            copy.slider.maximumPrice,\n        ]} getAriaValueText={(_, value) => priceFormatter.format(value * 1000)} value={sliderValue} onValueChange={setSliderValue}/>\n          </div>\n          <div className="flex items-center gap-3 min-h-[200px] justify-center text-sm">\n            <Slider aria-label={copy.slider.verticalVolume} defaultValue={[60]} orientation="vertical" thumbLabels={[copy.slider.verticalVolume]}/>\n            <span>{copy.slider.verticalOrientation}</span>\n          </div>\n        </PreviewStack>);\n}',
    props: [
      {
        component: "Slider",
        name: "value / defaultValue",
        type: "number | readonly number[]",
        defaultValue: "min",
        description: "thumb별 controlled 또는 초기 uncontrolled 값입니다.",
      },
      {
        component: "Slider",
        name: "min / max",
        type: "number",
        defaultValue: "0 / 100",
        description: "선택 가능한 숫자 범위입니다.",
      },
      {
        component: "Slider",
        name: "step",
        type: "number",
        defaultValue: "1",
        description: "키보드와 포인터 조정 단위입니다.",
      },
      {
        component: "Slider",
        name: "orientation",
        type: '"horizontal" | "vertical"',
        defaultValue: '"horizontal"',
        description: "track 방향과 키보드 축을 설정합니다.",
      },
      {
        component: "Slider",
        name: "thumbLabels",
        type: "readonly string[]",
        description: "값 순서대로 실제 thumb input에 전달할 접근 가능한 이름입니다.",
      },
      {
        component: "Slider",
        name: "getAriaValueText",
        type: "(formattedValue: string, value: number, index: number) => string",
        description:
          "Base UI의 thumb 콜백을 그대로 전달합니다. 실제 input의 값 설명에 지역별 단위나 환산한 금액을 포함할 수 있습니다.",
      },
      {
        component: "Slider",
        name: "onValueChange / onValueCommitted",
        type: "(value: Value, eventDetails) => void",
        description:
          "조정 중 또는 값 변경이 확정될 때 호출됩니다. 값은 숫자 또는 해당 배열 타입을 유지합니다. 각각 ChangeEventDetails와 CommitEventDetails를 받으며, 값이 바뀌지 않았거나 변경이 취소되면 commit 콜백은 호출되지 않습니다.",
      },
      {
        component: "Slider",
        name: "thumbAlignment",
        type: '"center" | "edge" | "edge-client-only"',
        defaultValue: '"edge"',
        description:
          "최솟값·최댓값에서 thumb의 중심 또는 가장자리를 control 경계에 맞춥니다. edge-client-only는 edge와 같지만 hydration 후에 표시합니다.",
      },
      {
        component: "Slider",
        name: "thumbCollisionBehavior",
        type: '"push" | "swap" | "none"',
        defaultValue: '"push"',
        description:
          "포인터로 thumb를 이동할 때 충돌하면 다른 thumb를 밀거나, 위치를 교환하거나, 교차를 금지합니다.",
      },
      {
        component: "Slider",
        name: "disabled",
        type: "boolean",
        defaultValue: "false",
        description: "모든 thumb의 상호작용을 비활성화합니다.",
      },
    ],
    accessibility: [
      "Slider root는 aria-label 또는 aria-labelledby로 그룹의 이름을 제공하고, thumbLabels에는 각 조절점의 이름을 값 순서대로 제공합니다.",
      "Base UI가 각 thumb의 role=slider, 현재 값, 최소·최대 값과 Arrow/Page/Home/End 키 동작을 관리합니다.",
      "단일 값은 한 개, 범위 값은 최소·최대처럼 서로 구분되는 이름을 thumbLabels에 전달합니다.",
      "표시 값에 통화나 단위가 포함되면 getAriaValueText로 실제 값과 일치하는 설명을 제공합니다. Root의 aria-valuetext는 thumb input에 전달되지 않습니다.",
    ],
  },
  {
    slug: "switch",
    title: "Switch",
    category: "forms-selection",
    summary: "즉시 적용되는 켜짐·꺼짐 설정을 눌린 track으로 표현하는 control.",
    description:
      "native checkbox input에 role=switch를 적용해 폼과 브라우저 동작을 유지합니다. checked, defaultChecked, onCheckedChange를 모두 사용할 수 있습니다.",
    importCode:
      '"use client";\nimport * as React from "react";\nimport { Label } from "@/components/ui/label";\nimport { Switch } from "@/components/ui/switch";',
    usageCode:
      'function PreviewStack({ children, compact = false }: {\n    children: React.ReactNode;\n    compact?: boolean;\n}) {\n    return <div className={compact ? "mx-auto grid w-full max-w-[540px] gap-5" : "grid w-full gap-5"}>{children}</div>;\n}\nexport default function Example() {\n    const [switchValue, setSwitchValue] = React.useState(true);\n    const copy = {\n        "switch": {\n            "livePrices": "실시간 가격",\n            "livePricesBody": "시장 가격을 자동으로 갱신합니다.",\n            "emailAlerts": "이메일 알림",\n            "emailAlertsBody": "중요한 변동만 받아봅니다.",\n            "adminPolicy": "관리자 정책",\n            "adminPolicyBody": "현재 워크스페이스에서 잠겨 있습니다."\n        }\n    };\n    return (<PreviewStack compact>\n          <Label className="flex w-full max-w-[560px] cursor-pointer items-center gap-3 border-b border-[var(--border)] px-1 py-3.5 [&_small]:text-[var(--muted-foreground)]" htmlFor="docs-switch-live">\n            <span className="grid flex-1 gap-1">\n              <strong>{copy.switch.livePrices}</strong>\n              <small>{copy.switch.livePricesBody}</small>\n            </span>\n            <Switch id="docs-switch-live" checked={switchValue} onCheckedChange={setSwitchValue}/>\n          </Label>\n          <Label className="flex w-full max-w-[560px] cursor-pointer items-center gap-3 border-b border-[var(--border)] px-1 py-3.5 [&_small]:text-[var(--muted-foreground)]" htmlFor="docs-switch-email">\n            <span className="grid flex-1 gap-1">\n              <strong>{copy.switch.emailAlerts}</strong>\n              <small>{copy.switch.emailAlertsBody}</small>\n            </span>\n            <Switch id="docs-switch-email"/>\n          </Label>\n          <Label className="flex w-full max-w-[560px] cursor-pointer items-center gap-3 border-b border-[var(--border)] px-1 py-3.5 [&_small]:text-[var(--muted-foreground)]" htmlFor="docs-switch-locked">\n            <span className="grid flex-1 gap-1">\n              <strong>{copy.switch.adminPolicy}</strong>\n              <small>{copy.switch.adminPolicyBody}</small>\n            </span>\n            <Switch id="docs-switch-locked" disabled/>\n          </Label>\n        </PreviewStack>);\n}',
    props: [
      {
        component: "Switch",
        name: "checked / defaultChecked",
        type: "boolean",
        description: "controlled 또는 초기 uncontrolled 켜짐 상태입니다.",
      },
      {
        component: "Switch",
        name: "onCheckedChange",
        type: "(checked: boolean) => void",
        description: "켜짐 상태가 바뀔 때 호출됩니다.",
      },
      {
        component: "Switch",
        name: "onChange",
        type: "React.ChangeEventHandler<HTMLInputElement>",
        description: "native checkbox change event를 받습니다.",
      },
      {
        component: "Switch",
        name: "disabled",
        type: "boolean",
        defaultValue: "false",
        description: "입력과 포인터 동작을 비활성화합니다.",
      },
      {
        component: "Switch",
        name: "name / value / required",
        type: "native input props",
        description: "폼 제출에 사용하는 native checkbox 속성입니다.",
      },
    ],
    accessibility: [
      "실제 checkbox에 role=switch를 적용하므로 Space 키와 checked 상태를 보조기술에 전달합니다.",
      "Label의 htmlFor와 Switch의 id를 연결하거나 aria-label을 제공합니다.",
      "즉시 적용되지 않고 별도 저장이 필요한 boolean 선택에는 Checkbox가 더 자연스러울 수 있습니다.",
    ],
  },
  {
    slug: "table",
    title: "Table",
    category: "data-feedback",
    summary: "작은 화면에서 가로 스크롤되는 의미 있는 데이터 표.",
    description:
      "native table 요소와 caption, thead, tbody, tfoot, tr, th, td를 조합합니다. 외부 container가 overflow-x-auto와 뉴모피즘 raised 표면을 제공합니다. 헤더와 캡션은 읽기 시작 방향에 정렬하며, 체크박스가 있는 셀은 읽기 끝 방향의 패딩을 줄입니다.",
    importCode:
      '"use client";\nimport { Badge } from "@/components/ui/badge";\nimport { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";',
    usageCode:
      'export default function Example() {\n    const copy = {\n        "table": {\n            "caption": "관심 종목 · 10분 지연 데이터",\n            "symbol": "종목",\n            "price": "가격",\n            "change": "변동",\n            "status": "상태",\n            "open": "장중",\n            "selected": "선택됨",\n            "watch": "관심"\n        }\n    };\n    return (<Table containerProps={{ role: "region", "aria-label": copy.table.caption, tabIndex: 0 }}>\n          <TableCaption>{copy.table.caption}</TableCaption>\n          <TableHeader>\n            <TableRow>\n              <TableHead>{copy.table.symbol}</TableHead>\n              <TableHead>{copy.table.price}</TableHead>\n              <TableHead>{copy.table.change}</TableHead>\n              <TableHead>{copy.table.status}</TableHead>\n            </TableRow>\n          </TableHeader>\n          <TableBody>\n            <TableRow>\n              <TableCell><strong>NVDA</strong></TableCell>\n              <TableCell>$181.92</TableCell>\n              <TableCell className="font-semibold text-[var(--success)]">+2.41%</TableCell>\n              <TableCell>\n                <Badge variant="primary">{copy.table.open}</Badge>\n              </TableCell>\n            </TableRow>\n            <TableRow data-state="selected">\n              <TableCell><strong>005930</strong></TableCell>\n              <TableCell>₩72,400</TableCell>\n              <TableCell className="font-semibold text-[var(--success)]">+1.08%</TableCell>\n              <TableCell>\n                <Badge variant="soft">{copy.table.selected}</Badge>\n              </TableCell>\n            </TableRow>\n            <TableRow>\n              <TableCell><strong>TSLA</strong></TableCell>\n              <TableCell>$318.27</TableCell>\n              <TableCell className="font-semibold text-[var(--destructive)]">−0.64%</TableCell>\n              <TableCell>\n                <Badge variant="outline">{copy.table.watch}</Badge>\n              </TableCell>\n            </TableRow>\n          </TableBody>\n        </Table>);\n}',
    props: [
      {
        component: "Table",
        name: "children",
        type: "React.ReactNode",
        required: true,
        description: "caption과 table section을 배치합니다.",
      },
      {
        component: "Table",
        name: "containerProps",
        type: 'React.ComponentProps<"div">',
        description:
          '바깥 스크롤 영역의 속성입니다. role="region", 접근 가능한 이름, tabIndex=0을 지정해 키보드 스크롤 진입점을 제공합니다. 스크롤 영역에는 기본 focus-visible 표시가 적용됩니다.',
      },
      {
        component: "TableCaption",
        name: "children",
        type: "React.ReactNode",
        description: "표의 목적과 데이터 범위를 설명합니다.",
      },
      {
        component: "TableHead",
        name: "scope",
        type: '"col" | "row" | "colgroup" | "rowgroup"',
        description: "header가 설명하는 cell 방향을 명시합니다.",
      },
      {
        component: "TableRow",
        name: "data-state",
        type: '"selected" | string',
        description: "선택된 행에 hover와 구분되는 지속적인 선택 배경을 적용합니다.",
      },
      {
        component: "TableCell",
        name: "colSpan / rowSpan",
        type: "number",
        description: "native table cell 병합 범위입니다.",
      },
    ],
    accessibility: [
      "표의 목적을 TableCaption으로 제공하고 시각적으로 숨기려면 sr-only class를 사용합니다.",
      "열과 행 header에는 의미에 맞는 scope를 지정합니다.",
      "레이아웃만 맞추기 위한 표에는 Table을 사용하지 말고 CSS grid나 flex를 사용합니다.",
    ],
  },
  {
    slug: "tabs",
    title: "Tabs",
    category: "navigation-disclosure",
    summary: "같은 맥락 안의 panel을 키보드로 전환하는 tab interface.",
    description:
      "Base UI Tabs 기반으로 active trigger를 raised 표면으로, list를 inset track으로 표현합니다. controlled와 uncontrolled 값, 자동·수동 활성화, 가로·세로 방향을 지원합니다.",
    importCode:
      '"use client";\nimport { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";',
    usageCode:
      'export default function Example() {\n    const copy = {\n        "tabs": {\n            "label": "포트폴리오 보기",\n            "overview": "개요",\n            "activity": "활동",\n            "settings": "설정",\n            "portfolioValue": "포트폴리오 가치",\n            "monthlyChange": "이번 달 +6.8%",\n            "activityBody": "최근 7일 동안 12개의 거래와 4개의 가격 알림이 있었습니다.",\n            "settingsBody": "계좌 동기화와 알림 설정을 이 영역에 구성할 수 있습니다."\n        }\n    };\n    return (<Tabs defaultValue="overview">\n          <TabsList aria-label={copy.tabs.label}>\n            <TabsTrigger value="overview">{copy.tabs.overview}</TabsTrigger>\n            <TabsTrigger value="activity">{copy.tabs.activity}</TabsTrigger>\n            <TabsTrigger value="settings">{copy.tabs.settings}</TabsTrigger>\n          </TabsList>\n          <TabsContent value="overview" className="grid min-h-[140px] content-center gap-2 py-6 text-sm [&_strong]:text-3xl [&_small]:text-[var(--success)]">\n            <span className="text-sm font-medium text-[var(--muted-foreground)]">\n              {copy.tabs.portfolioValue}\n            </span>\n            <strong>₩18,420,000</strong>\n            <small>{copy.tabs.monthlyChange}</small>\n          </TabsContent>\n          <TabsContent value="activity" className="grid min-h-[140px] content-center gap-2 py-6 text-sm [&_strong]:text-3xl [&_small]:text-[var(--success)]">\n            {copy.tabs.activityBody}\n          </TabsContent>\n          <TabsContent value="settings" className="grid min-h-[140px] content-center gap-2 py-6 text-sm [&_strong]:text-3xl [&_small]:text-[var(--success)]">\n            {copy.tabs.settingsBody}\n          </TabsContent>\n        </Tabs>);\n}',
    props: [
      {
        component: "Tabs",
        name: "value / defaultValue",
        type: "any | null",
        defaultValue: "0",
        description:
          "value로 활성 tab을 제어하거나 defaultValue로 초기값을 지정합니다. 0은 defaultValue의 기본값이며, 생략 시 해당 값의 탭이 없으면 첫 활성화 가능한 탭을 선택합니다. null이면 활성 tab이 없습니다.",
      },
      {
        component: "Tabs",
        name: "onValueChange",
        type: "(value: any | null, eventDetails) => void",
        description:
          "새 값과 eventDetails를 받습니다. 비제어 Tabs의 자동 선택 변경도 알리며, 활성화할 tab이 없으면 null을 받을 수 있습니다.",
      },
      {
        component: "Tabs",
        name: "orientation",
        type: '"horizontal" | "vertical"',
        defaultValue: '"horizontal"',
        description: "list 방향과 Arrow 키 탐색 축을 설정합니다.",
      },
      {
        component: "TabsList",
        name: "activateOnFocus",
        type: "boolean",
        defaultValue: "false",
        description: "Arrow 키로 focus를 옮길 때 panel도 함께 활성화할지 결정합니다.",
      },
      {
        component: "TabsList",
        name: "loopFocus",
        type: "boolean",
        defaultValue: "true",
        description:
          "Arrow 키로 마지막 탭에서 첫 탭으로, 첫 탭에서 마지막 탭으로 포커스를 순환할지 결정합니다.",
      },
      {
        component: "TabsTrigger",
        name: "value",
        type: "any | null",
        required: true,
        description: "연결할 TabsContent와 공유하는 고유 값입니다.",
      },
      {
        component: "TabsContent",
        name: "value",
        type: "any | null",
        required: true,
        description: "해당 panel을 여는 trigger 값입니다.",
      },
    ],
    accessibility: [
      "TabsList에 aria-label 또는 aria-labelledby로 tab 묶음의 이름을 제공합니다.",
      "Base UI가 tab, tablist, tabpanel 역할과 aria-controls, aria-selected 연결을 관리합니다.",
      "panel 전환이 즉시 가능할 때만 TabsList의 activateOnFocus를 사용합니다.",
      "가로 목록은 탭을 모두 표시할 공간이 없으면 스크롤됩니다. 목록보다 긴 개별 탭 라벨은 줄바꿈되어 포커스된 탭 전체를 볼 수 있습니다.",
    ],
  },
  {
    slug: "textarea",
    title: "Textarea",
    category: "forms-selection",
    summary: "여러 줄 텍스트를 입력하는 resizable inset field.",
    description:
      "native textarea의 모든 속성을 전달하며 최소 높이, 세로 resize, focus와 aria-invalid 상태를 뉴모피즘 토큰으로 표현합니다.",
    importCode:
      '"use client";\nimport * as React from "react";\nimport { Label } from "@/components/ui/label";\nimport { Textarea } from "@/components/ui/textarea";',
    usageCode:
      'function PreviewStack({ children, compact = false }: {\n    children: React.ReactNode;\n    compact?: boolean;\n}) {\n    return <div className={compact ? "mx-auto grid w-full max-w-[540px] gap-5" : "grid w-full gap-5"}>{children}</div>;\n}\nfunction PreviewField({ children, htmlFor, label }: {\n    children: React.ReactNode;\n    htmlFor?: string;\n    label: string;\n}) {\n    return <div className="grid gap-2">{htmlFor ? <Label htmlFor={htmlFor}>{label}</Label> : <span className="text-sm font-medium">{label}</span>}{children}</div>;\n}\nexport default function Example() {\n    const copy = {\n        "textarea": {\n            "investmentNote": "투자 메모",\n            "investmentNoteValue": "실적 발표 이후 거래량과 지지선을 다시 확인한다.",\n            "validationState": "오류 상태",\n            "invalidValue": "너무 짧은 메모",\n            "error": "메모에 내용을 더 자세히 작성하세요.",\n            "disabled": "비활성",\n            "disabledValue": "공유된 메모는 편집할 수 없습니다."\n        }\n    };\n    return (<PreviewStack>\n          <PreviewField htmlFor="docs-textarea-note" label={copy.textarea.investmentNote}>\n            <Textarea defaultValue={copy.textarea.investmentNoteValue} id="docs-textarea-note" maxLength={240}/>\n          </PreviewField>\n          <PreviewField htmlFor="docs-textarea-invalid" label={copy.textarea.validationState}>\n            <Textarea aria-invalid aria-describedby="docs-textarea-error" defaultValue={copy.textarea.invalidValue} id="docs-textarea-invalid"/>\n            <p id="docs-textarea-error" className="text-sm text-[var(--neu-error-text)]">{copy.textarea.error}</p>\n          </PreviewField>\n          <PreviewField htmlFor="docs-textarea-disabled" label={copy.textarea.disabled}>\n            <Textarea defaultValue={copy.textarea.disabledValue} disabled id="docs-textarea-disabled"/>\n          </PreviewField>\n        </PreviewStack>);\n}',
    props: [
      {
        component: "Textarea",
        name: "value / defaultValue",
        type: "string",
        description: "controlled 또는 초기 uncontrolled 텍스트입니다.",
      },
      {
        component: "Textarea",
        name: "rows",
        type: "number",
        description: "초기 표시 행 수입니다.",
      },
      {
        component: "Textarea",
        name: "placeholder",
        type: "string",
        description: "입력 형식을 보조하는 짧은 예시입니다.",
      },
      {
        component: "Textarea",
        name: "disabled / required / readOnly",
        type: "boolean",
        defaultValue: "false",
        description: "native 입력 제약을 설정합니다.",
      },
      {
        component: "Textarea",
        name: "aria-invalid",
        type: "boolean | string",
        description: "오류 테두리와 focus ring을 활성화합니다.",
      },
    ],
    accessibility: [
      "Label의 htmlFor와 Textarea의 id를 연결하고 placeholder로 Label을 대체하지 않습니다.",
      "글자 수 제한이 있으면 maxLength와 현재 글자 수를 함께 제공하고 필요한 경우 aria-describedby로 연결합니다.",
      "오류 문구에는 id를 부여하고 aria-invalid, aria-describedby로 control과 연결합니다.",
    ],
  },
  {
    slug: "tooltip",
    title: "Tooltip",
    category: "navigation-disclosure",
    summary: "hover와 keyboard focus에 짧은 보조 설명을 제공하는 popup.",
    description:
      "Base UI Tooltip 기반으로 Provider, Root, Trigger, Portal, Positioner와 Popup을 조합합니다. 기본 provider 지연은 250ms이며 popup은 trigger 주변 충돌을 자동으로 피합니다.",
    importCode:
      '"use client";\nimport { Button } from "@/components/ui/button";\nimport { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";',
    usageCode:
      'export default function Example() {\n    const copy = {\n        "tooltip": {\n            "addToWatchlist": "관심 종목에 추가",\n            "keyboardFocus": "키보드 포커스",\n            "keyboardFocusBody": "Tab으로 이동해도 같은 설명이 표시됩니다.",\n            "hint": "버튼에 hover하거나 focus하세요."\n        }\n    };\n    return (<TooltipProvider delay={100}>\n          <div className="flex items-center gap-3">\n            <Tooltip>\n              <TooltipTrigger render={<Button size="icon" variant="soft" aria-label={copy.tooltip.addToWatchlist}/>}>\n                <svg aria-hidden="true" className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">\n                  <path d="M12 5v14M5 12h14"/>\n                </svg>\n              </TooltipTrigger>\n              <TooltipContent side="top">\n                {copy.tooltip.addToWatchlist}\n              </TooltipContent>\n            </Tooltip>\n            <Tooltip>\n              <TooltipTrigger render={<Button variant="ghost"/>}>\n                {copy.tooltip.keyboardFocus}\n              </TooltipTrigger>\n              <TooltipContent side="bottom">\n                {copy.tooltip.keyboardFocusBody}\n              </TooltipContent>\n            </Tooltip>\n            <span className="text-xs text-[var(--muted-foreground)]">{copy.tooltip.hint}</span>\n          </div>\n        </TooltipProvider>);\n}',
    props: [
      {
        component: "TooltipProvider",
        name: "delay",
        type: "number",
        defaultValue: "250",
        description: "pointer hover 후 tooltip을 열기까지의 지연 시간(ms)입니다.",
      },
      {
        component: "Tooltip",
        name: "open / defaultOpen",
        type: "boolean",
        defaultValue: "false",
        description: "controlled 또는 초기 uncontrolled 열림 상태입니다.",
      },
      {
        component: "Tooltip",
        name: "onOpenChange",
        type: "(open: boolean) => void",
        description: "열림 상태가 바뀔 때 호출됩니다.",
      },
      {
        component: "TooltipTrigger",
        name: "render",
        type: "ReactElement | (props, state) => ReactElement",
        description: "버튼이나 링크에 tooltip trigger 동작을 합성합니다.",
      },
      {
        component: "TooltipContent",
        name: "side / align",
        type: '"top" | "right" | "bottom" | "left" | "inline-start" | "inline-end" / "start" | "center" | "end"',
        defaultValue: '"top" / "center"',
        description: "trigger를 기준으로 popup 위치를 정합니다.",
      },
      {
        component: "TooltipContent",
        name: "sideOffset",
        type: "number | ((data) => number)",
        defaultValue: "8",
        description:
          "trigger와 popup 사이의 간격(px)입니다. 함수는 anchor·positioner의 width와 height, side, align을 받아 간격을 반환합니다.",
      },
      {
        component: "TooltipContent",
        name: "alignOffset",
        type: "number | ((data) => number)",
        defaultValue: "0",
        description:
          "정렬 축의 오프셋(px)입니다. 함수는 sideOffset과 동일한 위치 계산 데이터를 받습니다.",
      },
    ],
    accessibility: [
      "Tooltip은 trigger의 접근 가능한 이름을 대신하지 않으므로 아이콘 버튼에는 별도 aria-label이 필요합니다.",
      "내용은 짧고 보조적이어야 하며 필수 지침이나 오류 메시지를 Tooltip에만 넣지 않습니다.",
      "Base UI가 hover뿐 아니라 keyboard focus에서 열고 Escape로 닫는 동작을 제공합니다.",
    ],
  },
  {
    slug: "alert-dialog",
    title: "Alert Dialog",
    category: "actions-overlays",
    summary: "되돌릴 수 없는 작업을 명시적으로 확인하는 대화상자.",
    description:
      "되돌릴 수 없는 작업을 명시적으로 확인하는 대화상자. Cancel을 먼저 배치하세요. AlertDialogAction은 클릭하면 바로 닫히는 Close입니다. 비동기 작업은 일반 Button과 controlled open을 사용하고 성공 후 직접 닫으세요.",
    importCode:
      '"use client";\n\nimport * as React from "react";\nimport { Button } from "@/components/ui/button";\nimport { AlertDialog, AlertDialogTrigger, AlertDialogContent, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogCancel, AlertDialogAction } from "@/components/ui/alert-dialog";',
    usageCode:
      'export default function Example() {\n  const [message, setMessage] = React.useState("");\n  return (<div className="grid gap-3"><AlertDialog><AlertDialogTrigger render={<Button variant="destructive" />}>{"초안 삭제"}</AlertDialogTrigger><AlertDialogContent><AlertDialogTitle>{"초안을 삭제할까요?"}</AlertDialogTitle><AlertDialogDescription>{"이 작업은 되돌릴 수 없습니다. 계속하려면 직접 확인하세요."}</AlertDialogDescription><AlertDialogFooter><AlertDialogCancel>{"돌아가기"}</AlertDialogCancel><AlertDialogAction onClick={() => setMessage("초안을 삭제했습니다.")}>{"초안 삭제"}</AlertDialogAction></AlertDialogFooter></AlertDialogContent></AlertDialog><p role="status" className="text-sm text-[var(--muted-foreground)]">{message}</p></div>);\n}',
    props: [
      {
        component: "AlertDialog",
        name: "open / defaultOpen",
        type: "boolean",
        description: "제어 상태 또는 최초 상태를 지정합니다.",
      },
      {
        component: "AlertDialogContent",
        name: "initialFocus",
        type: "boolean | React.RefObject | function",
        description: "열릴 때 포커스를 받을 요소를 지정합니다.",
      },
      {
        component: "AlertDialogAction",
        name: "onClick",
        type: "React.MouseEventHandler",
        description:
          "동기 확인을 실행하고 즉시 닫습니다. 비동기 작업에는 일반 Button을 사용합니다.",
      },
    ],
    accessibility: [
      "Cancel을 먼저 배치하세요. AlertDialogAction은 클릭하면 바로 닫히는 Close입니다. 비동기 작업은 일반 Button과 controlled open을 사용하고 성공 후 직접 닫으세요.",
      "render나 className을 바꿀 때 라벨 연결과 포커스 표시를 유지하세요.",
    ],
  },
  {
    slug: "popover",
    title: "Popover",
    category: "actions-overlays",
    summary: "버튼 옆에서 맥락을 유지하는 작은 설정 패널.",
    description:
      "버튼 옆에서 맥락을 유지하는 작은 설정 패널. PopoverTitle과 설명을 제공하고 키보드로 닫기 동작을 확인하세요.",
    importCode:
      '"use client";\n\nimport { Button } from "@/components/ui/button";\nimport { Popover, PopoverTrigger, PopoverContent, PopoverTitle, PopoverDescription, PopoverClose } from "@/components/ui/popover";',
    usageCode:
      'export default function Example() {\n\n  return (<Popover><PopoverTrigger render={<Button />}>{"알림 설정"}</PopoverTrigger><PopoverContent><PopoverTitle>{"알림을 조절하세요"}</PopoverTitle><PopoverDescription>{"중요한 업데이트만 받아 집중을 유지하세요."}</PopoverDescription><PopoverClose render={<Button variant="primary" />}>{"닫기"}</PopoverClose></PopoverContent></Popover>);\n}',
    props: [
      {
        component: "Popover",
        name: "open / defaultOpen",
        type: "boolean",
        description: "제어 상태 또는 최초 상태를 지정합니다.",
      },
      {
        component: "PopoverContent",
        name: "side / align",
        type: '"top" | "right" | "bottom" | "left" | "inline-start" | "inline-end" / "start" | "center" | "end"',
        defaultValue: '"bottom" / "center"',
        description: "트리거를 기준으로 패널의 방향과 정렬을 지정합니다.",
      },
      {
        component: "PopoverContent",
        name: "sideOffset / alignOffset",
        type: "number | ((data) => number)",
        defaultValue: "10 / 0",
        description:
          "트리거와 패널 사이의 간격 및 정렬 축의 이동량(px)입니다. 함수는 Base UI의 anchor·positioner 크기와 side, align을 받습니다.",
      },
      {
        component: "PopoverTrigger",
        name: "render",
        type: "React.ReactElement | function",
        description: "기존 요소와 이벤트·ref를 합성합니다.",
      },
    ],
    accessibility: [
      "PopoverTitle과 설명을 제공하고 키보드로 닫기 동작을 확인하세요.",
      "render나 className을 바꿀 때 라벨 연결과 포커스 표시를 유지하세요.",
    ],
  },
  {
    slug: "hover-card",
    title: "Hover Card",
    category: "actions-overlays",
    summary: "링크의 목적지를 보조적으로 설명하는 미리보기 카드.",
    description:
      "링크의 목적지를 보조적으로 설명하는 미리보기 카드. 필수 정보나 행동을 hover에만 두지 마세요. 원래 링크만으로도 목적지를 알 수 있어야 합니다.",
    importCode:
      '"use client";\n\nimport * as React from "react";\nimport { HoverCard, HoverCardTrigger, HoverCardContent } from "@/components/ui/hover-card";',
    usageCode:
      'export default function Example() {\n  const id = React.useId();\n  return (<div className="grid w-full max-w-sm gap-4"><HoverCard><HoverCardTrigger href={`#${id}-profile`} className="inline-flex w-fit items-center gap-3 rounded-[var(--neu-radius-control)] border border-[color:var(--neu-edge)] bg-[var(--neu-surface)] px-4 py-3 font-semibold text-[var(--foreground)] [box-shadow:var(--neu-shadow-raised-sm)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]">{"프로필 미리보기"} <svg aria-hidden="true" className="size-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7M7 7h10v10" /></svg></HoverCardTrigger><HoverCardContent><strong>Alex Kim</strong><p>{"제품 디자이너 · 서울"}</p></HoverCardContent></HoverCard><section id={`${id}-profile`} tabIndex={-1} aria-label="Alex Kim" className="scroll-mt-24 border-t border-[var(--border)] pt-4 outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"><strong>Alex Kim</strong><p className="mt-1 text-sm text-[var(--muted-foreground)]">{"제품 디자이너 · 서울"}</p></section></div>);\n}',
    props: [
      {
        component: "HoverCard",
        name: "open / defaultOpen",
        type: "boolean",
        description: "제어 상태 또는 최초 상태를 지정합니다.",
      },
      {
        component: "HoverCardTrigger",
        name: "delay / closeDelay",
        type: "number",
        description: "열기와 닫기의 지연 시간(ms)입니다.",
      },
      {
        component: "HoverCardContent",
        name: "side / align",
        type: '"top" | "right" | "bottom" | "left" | "inline-start" | "inline-end" / "start" | "center" | "end"',
        defaultValue: '"bottom" / "center"',
        description: "트리거를 기준으로 카드의 방향과 정렬을 지정합니다.",
      },
      {
        component: "HoverCardContent",
        name: "sideOffset / alignOffset",
        type: "number | ((data) => number)",
        defaultValue: "10 / 0",
        description:
          "트리거와 카드 사이의 간격 및 정렬 축의 이동량(px)입니다. 함수는 Base UI의 anchor·positioner 크기와 side, align을 받습니다.",
      },
    ],
    accessibility: [
      "필수 정보나 행동을 hover에만 두지 마세요. 원래 링크만으로도 목적지를 알 수 있어야 합니다.",
      "render나 className을 바꿀 때 라벨 연결과 포커스 표시를 유지하세요.",
    ],
  },
  {
    slug: "sheet",
    title: "Sheet",
    category: "actions-overlays",
    summary: "화면 가장자리에서 여는 스크롤 가능한 작업 패널.",
    description:
      "화면 가장자리에서 여는 스크롤 가능한 작업 패널. SheetTitle과 설명을 포함하세요. 작은 화면에서도 닫기와 마지막 필드에 도달할 수 있어야 합니다.",
    importCode:
      '"use client";\n\nimport * as React from "react";\nimport { Button } from "@/components/ui/button";\nimport { Sheet, SheetTrigger, SheetContent, SheetTitle, SheetDescription, SheetClose } from "@/components/ui/sheet";\nimport { Field, FieldLabel, FieldControl, FieldDescription, FieldError } from "@/components/ui/field";',
    usageCode:
      'export default function Example() {\n  const [name, setName] = React.useState("Alex");\n  const nameField = <Field name="displayName"><FieldLabel>{"표시 이름"}</FieldLabel><FieldControl required value={name} onValueChange={setName} /><FieldDescription>{"프로필에 표시할 이름을 입력하세요."}</FieldDescription><FieldError match="valueMissing">{"이름을 입력하세요."}</FieldError></Field>;\n  return (<Sheet><SheetTrigger render={<Button />}>{"프로필 설정"}</SheetTrigger><SheetContent closeLabel={"닫기"}><SheetTitle>{"프로필 설정"}</SheetTitle><SheetDescription>{"프로필에 표시할 이름을 입력하세요."}</SheetDescription>{nameField}<SheetClose render={<Button variant="primary" />}>{"닫기"}</SheetClose></SheetContent></Sheet>);\n}',
    props: [
      {
        component: "SheetContent",
        name: "side",
        type: '"left" | "right" | "top" | "bottom"',
        defaultValue: '"right"',
        description: "패널이 나타날 화면의 가장자리를 선택합니다.",
      },
      {
        component: "SheetContent",
        name: "closeLabel",
        type: "string",
        defaultValue: '"Close"',
        description: "닫기 버튼의 접근 가능한 이름입니다.",
      },
      {
        component: "Sheet",
        name: "open / defaultOpen",
        type: "boolean",
        defaultValue: "false",
        description: "open으로 열림 상태를 제어하거나 defaultOpen으로 초기 열림 상태를 지정합니다.",
      },
      {
        component: "Sheet",
        name: "onOpenChange",
        type: "(open: boolean, eventDetails) => void",
        description: "열림 상태가 바뀔 때 새 상태와 eventDetails를 받습니다.",
      },
      {
        component: "Sheet",
        name: "modal",
        type: 'boolean | "trap-focus"',
        defaultValue: "true",
        description:
          "true는 배경 조작과 스크롤을 막고 포커스를 가둡니다. false는 배경 조작을 허용하고, trap-focus는 포커스만 가둡니다.",
      },
    ],
    accessibility: [
      "SheetTitle과 설명을 포함하세요. 작은 화면에서도 닫기와 마지막 필드에 도달할 수 있어야 합니다.",
      "render나 className을 바꿀 때 라벨 연결과 포커스 표시를 유지하세요.",
    ],
  },
  {
    slug: "collapsible",
    title: "Collapsible",
    category: "navigation-disclosure",
    summary: "추가 설정 한 묶음을 펼치거나 접는 컨테이너.",
    description:
      "추가 설정 한 묶음을 펼치거나 접는 컨테이너. 트리거의 이름은 내용과 관계를 설명해야 합니다. Enter와 Space로 펼침을 확인하세요.",
    importCode:
      '"use client";\n\nimport * as React from "react";\nimport { Collapsible, CollapsibleTrigger, CollapsibleContent } from "@/components/ui/collapsible";',
    usageCode:
      'export default function Example() {\n  const [expanded, setExpanded] = React.useState(false);\n  return (<Collapsible open={expanded} onOpenChange={setExpanded}><CollapsibleTrigger>{"세부 설정"}</CollapsibleTrigger><CollapsibleContent><div>{"기본 동작은 그대로 두고 추가 설정만 펼칩니다."}</div></CollapsibleContent></Collapsible>);\n}',
    props: [
      {
        component: "Collapsible",
        name: "open / defaultOpen",
        type: "boolean",
        description: "제어 상태 또는 최초 상태를 지정합니다.",
      },
      {
        component: "CollapsibleTrigger",
        name: "disabled",
        type: "boolean",
        description: "사용자 조작을 비활성화합니다.",
      },
      {
        component: "CollapsibleContent",
        name: "keepMounted",
        type: "boolean",
        description: "접혀 있을 때도 패널을 DOM에 유지합니다.",
      },
    ],
    accessibility: [
      "트리거의 이름은 내용과 관계를 설명해야 합니다. Enter와 Space로 펼침을 확인하세요.",
      "render나 className을 바꿀 때 라벨 연결과 포커스 표시를 유지하세요.",
    ],
  },
  {
    slug: "toggle",
    title: "Toggle",
    category: "forms-selection",
    summary: "눌린 선택 상태가 유지되는 독립 토글 버튼.",
    description:
      "눌린 선택 상태가 유지되는 독립 토글 버튼. 아이콘만 쓰면 aria-label을 제공하세요. 색뿐 아니라 inset과 테두리로 선택 상태를 표시합니다.",
    importCode: '"use client";\n\nimport { Toggle } from "@/components/ui/toggle";',
    usageCode:
      'export default function Example() {\n\n  return (<div className="flex flex-wrap gap-3"><Toggle aria-label={"고정"}><svg aria-hidden="true" className="size-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M16 3l5 5-4 1-4 4-1 4-5-5 4-1 4-4Z" /><path d="m7 17-4 4" /></svg>{"고정"}</Toggle><Toggle defaultPressed>{"고정"}</Toggle><Toggle disabled>{"잠김"}</Toggle></div>);\n}',
    props: [
      {
        component: "Toggle",
        name: "pressed / defaultPressed",
        type: "boolean",
        defaultValue: "false",
        description: "제어 상태 또는 최초 상태를 지정합니다.",
      },
      {
        component: "Toggle",
        name: "size",
        type: '"sm" | "default" | "lg"',
        defaultValue: '"default"',
        description: "컨트롤 크기를 선택합니다.",
      },
      {
        component: "Toggle",
        name: "disabled",
        type: "boolean",
        defaultValue: "false",
        description: "사용자 조작을 비활성화합니다.",
      },
      {
        component: "Toggle",
        name: "onPressedChange",
        type: "(pressed: boolean, eventDetails) => void",
        description: "눌림 상태가 바뀔 때 새 값과 변경 이벤트 정보를 받습니다.",
      },
    ],
    accessibility: [
      "아이콘만 쓰면 aria-label을 제공하세요. 색뿐 아니라 inset과 테두리로 선택 상태를 표시합니다.",
      "render나 className을 바꿀 때 라벨 연결과 포커스 표시를 유지하세요.",
    ],
  },
  {
    slug: "toggle-group",
    title: "Toggle Group",
    category: "forms-selection",
    summary: "단일 또는 복수 선택을 묶는 키보드 탐색 토글 그룹.",
    description:
      "단일 또는 복수 선택을 묶는 키보드 탐색 토글 그룹. 그룹의 aria-label과 각 항목 이름을 제공하세요. 방향키 이동과 선택 상태를 구분합니다.",
    importCode:
      '"use client";\n\nimport * as React from "react";\nimport { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";',
    usageCode:
      'export default function Example() {\n  const text = {"open":"알림 설정","title":"알림을 조절하세요","body":"중요한 업데이트만 받아 집중을 유지하세요.","close":"닫기","discard":"초안 삭제","confirm":"초안을 삭제할까요?","warning":"이 작업은 되돌릴 수 없습니다. 계속하려면 직접 확인하세요.","cancel":"돌아가기","done":"초안을 삭제했습니다.","profile":"프로필 미리보기","person":"제품 디자이너 · 서울","details":"세부 설정","detailBody":"기본 동작은 그대로 두고 추가 설정만 펼칩니다.","pin":"고정","locked":"잠김","align":"정렬","left":"왼쪽","center":"가운데","right":"오른쪽","tools":"문서 도구","undo":"실행 취소","redo":"다시 실행","save":"변경 저장","saved":"로컬 예제를 저장했습니다.","name":"표시 이름","hint":"프로필에 표시할 이름을 입력하세요.","required":"이름을 입력하세요.","settings":"프로필 설정","quantity":"좌석 수","increase":"좌석 늘리기","decrease":"좌석 줄이기","storage":"저장 공간","city":"도시 검색","empty":"일치하는 도시가 없습니다.","reset":"초기화","editing":"저장 전 변경 사항","quiet":"저장된 상태"};\n  const [alignment, setAlignment] = React.useState<("left" | "center" | "right")[]>(["left"]);\n  return (<div className="grid gap-3"><ToggleGroup aria-label={"정렬"} value={alignment} onValueChange={setAlignment}><ToggleGroupItem value="left">{"왼쪽"}</ToggleGroupItem><ToggleGroupItem value="center">{"가운데"}</ToggleGroupItem><ToggleGroupItem value="right">{"오른쪽"}</ToggleGroupItem></ToggleGroup><output className="text-sm text-[var(--muted-foreground)]">{alignment.map(value => text[value]).join(", ")}</output></div>);\n}',
    props: [
      {
        component: "ToggleGroup",
        name: "value / defaultValue",
        type: "readonly string[]",
        description: "제어 상태 또는 최초 상태를 지정합니다.",
      },
      {
        component: "ToggleGroup",
        name: "multiple",
        type: "boolean",
        defaultValue: "false",
        description: "복수 항목 선택을 허용합니다.",
      },
      {
        component: "ToggleGroup",
        name: "orientation",
        type: '"horizontal" | "vertical"',
        defaultValue: '"horizontal"',
        description: "배치 방향과 키보드 이동 방향입니다.",
      },
      {
        component: "ToggleGroup",
        name: "onValueChange",
        type: "(value: Value[], eventDetails) => void",
        description: "선택된 항목의 값 배열과 변경 이벤트 정보를 받습니다.",
      },
      {
        component: "ToggleGroup",
        name: "loopFocus",
        type: "boolean",
        defaultValue: "true",
        description: "방향키로 처음과 마지막 항목 사이에서 포커스를 순환합니다.",
      },
    ],
    accessibility: [
      "그룹의 aria-label과 각 항목 이름을 제공하세요. 방향키 이동과 선택 상태를 구분합니다.",
      "render나 className을 바꿀 때 라벨 연결과 포커스 표시를 유지하세요.",
    ],
  },
  {
    slug: "toolbar",
    title: "Toolbar",
    category: "navigation-disclosure",
    summary: "문서 작업을 한 곳에 묶는 방향키 탐색 도구 모음.",
    description:
      "문서 작업을 한 곳에 묶는 방향키 탐색 도구 모음. Toolbar에 이름을 제공하세요. 비활성 항목도 기본적으로 방향키로 탐색되지만 실행되지 않습니다. 필요하면 focusableWhenDisabled={false}로 탐색에서 제외하세요.",
    importCode:
      '"use client";\n\nimport * as React from "react";\nimport { Toolbar, ToolbarGroup, ToolbarButton, ToolbarSeparator } from "@/components/ui/toolbar";',
    usageCode:
      'export default function Example() {\n  const [message, setMessage] = React.useState("");\n  return (<div className="grid gap-3"><Toolbar aria-label={"문서 도구"}><ToolbarGroup><ToolbarButton onClick={() => setMessage("실행 취소")}>{"실행 취소"}</ToolbarButton><ToolbarButton disabled>{"다시 실행"}</ToolbarButton></ToolbarGroup><ToolbarSeparator /><ToolbarButton onClick={() => setMessage("로컬 예제를 저장했습니다.")}>{"변경 저장"}</ToolbarButton></Toolbar><p role="status" className="text-sm text-[var(--muted-foreground)]">{message}</p></div>);\n}',
    props: [
      {
        component: "Toolbar",
        name: "orientation",
        type: '"horizontal" | "vertical"',
        description: "배치 방향과 키보드 이동 방향입니다.",
      },
      {
        component: "Toolbar",
        name: "loopFocus",
        type: "boolean",
        description: "끝에서 처음으로 키보드 포커스를 순환합니다.",
      },
      {
        component: "ToolbarButton",
        name: "disabled",
        type: "boolean",
        description: "사용자 조작을 비활성화합니다.",
      },
    ],
    accessibility: [
      "Toolbar에 이름을 제공하세요. 비활성 항목도 기본적으로 방향키로 탐색되지만 실행되지 않습니다. 필요하면 focusableWhenDisabled={false}로 탐색에서 제외하세요.",
      "render나 className을 바꿀 때 라벨 연결과 포커스 표시를 유지하세요.",
    ],
  },
  {
    slug: "field",
    title: "Field",
    category: "forms-selection",
    summary: "라벨·설명·오류를 입력과 연결하는 검증 단위.",
    description:
      "라벨·설명·오류를 입력과 연결하는 검증 단위. FieldControl 또는 render로 연결한 입력을 사용하세요. 오류는 색 외에 FieldError 텍스트로 제공합니다.",
    importCode:
      '"use client";\n\nimport * as React from "react";\nimport { Field, FieldLabel, FieldControl, FieldDescription, FieldError } from "@/components/ui/field";',
    usageCode:
      'export default function Example() {\n  const [name, setName] = React.useState("Alex");\n  const nameField = <Field name="displayName"><FieldLabel>{"표시 이름"}</FieldLabel><FieldControl required value={name} onValueChange={setName} /><FieldDescription>{"프로필에 표시할 이름을 입력하세요."}</FieldDescription><FieldError match="valueMissing">{"이름을 입력하세요."}</FieldError></Field>;\n  return (<div className="grid w-full max-w-sm gap-5">{nameField}<Field invalid><FieldLabel>{"표시 이름"}</FieldLabel><FieldControl defaultValue="" /><FieldError match>{"이름을 입력하세요."}</FieldError></Field></div>);\n}',
    props: [
      {
        component: "Field",
        name: "name",
        type: "string",
        description: "폼 값과 서버 오류를 연결하는 필드 이름입니다.",
      },
      {
        component: "Field",
        name: "validate",
        type: "(value: unknown, formValues: Form.Values) => string | string[] | null | void | Promise<string | string[] | null | void>",
        description:
          '현재 값과 전체 폼 값을 받아 오류 문자열 또는 배열을 반환합니다. 반환하지 않거나 null·빈 문자열·빈 배열이면 유효합니다. 비동기 검증도 지원하지만 validationMode="onSubmit"에서는 제출을 대기시키지 않습니다.',
      },
      {
        component: "Field",
        name: "validationMode",
        type: '"onSubmit" | "onBlur" | "onChange"',
        description:
          "검증 시점을 지정하며 Form의 설정보다 우선합니다. 생략하면 Form의 설정을 따르고, Form도 지정하지 않으면 onSubmit입니다.",
      },
    ],
    accessibility: [
      "FieldControl 또는 render로 연결한 입력을 사용하세요. 오류는 색 외에 FieldError 텍스트로 제공합니다.",
      "render나 className을 바꿀 때 라벨 연결과 포커스 표시를 유지하세요.",
    ],
  },
  {
    slug: "fieldset",
    title: "Fieldset",
    category: "forms-selection",
    summary: "관련 입력에 공통 제목과 비활성 상태를 제공하는 그룹.",
    description:
      "관련 입력에 공통 제목과 비활성 상태를 제공하는 그룹. FieldsetLegend로 그룹의 목적을 설명하고 개별 입력에도 라벨을 남겨 두세요.",
    importCode:
      '"use client";\n\nimport * as React from "react";\nimport { Field, FieldLabel, FieldControl, FieldDescription, FieldError } from "@/components/ui/field";\nimport { Fieldset, FieldsetLegend } from "@/components/ui/fieldset";',
    usageCode:
      'export default function Example() {\n  const [name, setName] = React.useState("Alex");\n  const nameField = <Field name="displayName"><FieldLabel>{"표시 이름"}</FieldLabel><FieldControl required value={name} onValueChange={setName} /><FieldDescription>{"프로필에 표시할 이름을 입력하세요."}</FieldDescription><FieldError match="valueMissing">{"이름을 입력하세요."}</FieldError></Field>;\n  return (<Fieldset className="w-full max-w-sm"><FieldsetLegend>{"프로필 설정"}</FieldsetLegend>{nameField}</Fieldset>);\n}',
    props: [
      {
        component: "Fieldset",
        name: "disabled",
        type: "boolean",
        description: "사용자 조작을 비활성화합니다.",
      },
      {
        component: "FieldsetLegend",
        name: "children",
        type: "React.ReactNode",
        description: "관련 필드 그룹의 제목입니다.",
      },
      {
        component: "Fieldset",
        name: "className",
        type: "string | function",
        description: "기본 스타일을 확장하며 상태 함수도 지원합니다.",
      },
    ],
    accessibility: [
      "FieldsetLegend로 그룹의 목적을 설명하고 개별 입력에도 라벨을 남겨 두세요.",
      "render나 className을 바꿀 때 라벨 연결과 포커스 표시를 유지하세요.",
    ],
  },
  {
    slug: "form",
    title: "Form",
    category: "forms-selection",
    summary: "필드 검증과 제출 오류를 함께 다루는 네이티브 폼.",
    description:
      "필드 검증과 제출 오류를 함께 다루는 네이티브 폼. 저장과 초기화를 명확히 구분하세요. 예제는 로컬 상태만 갱신하며 서버 저장은 별도 구현입니다.",
    importCode:
      '"use client";\n\nimport * as React from "react";\nimport { Button } from "@/components/ui/button";\nimport { Field, FieldLabel, FieldControl, FieldDescription, FieldError } from "@/components/ui/field";\nimport { Form } from "@/components/ui/form";',
    usageCode:
      'export default function Example() {\n  const [message, setMessage] = React.useState("");\n  const [name, setName] = React.useState("Alex");\n  const [savedName, setSavedName] = React.useState("Alex");\n  const nameField = <Field name="displayName"><FieldLabel>{"표시 이름"}</FieldLabel><FieldControl required value={name} onValueChange={setName} /><FieldDescription>{"프로필에 표시할 이름을 입력하세요."}</FieldDescription><FieldError match="valueMissing">{"이름을 입력하세요."}</FieldError></Field>;\n  return (<Form className="w-full max-w-sm" onFormSubmit={() => { setSavedName(name); setMessage("로컬 예제를 저장했습니다."); }} onReset={() => { setName(savedName); setMessage(""); }}>\n      {nameField}<div className="flex flex-wrap gap-3"><Button type="submit" variant="primary">{"변경 저장"}</Button><Button type="reset">{"초기화"}</Button></div><p role="status" className="text-sm text-[var(--muted-foreground)]">{name !== savedName ? "저장 전 변경 사항" : message || "저장된 상태"}</p>\n    </Form>);\n}',
    props: [
      {
        component: "Form",
        name: "onFormSubmit",
        type: "(values, eventDetails) => void",
        description: "검증된 폼 값을 받습니다. 네이티브 제출은 방지됩니다.",
      },
      {
        component: "Form",
        name: "errors",
        type: "Record<string, string | string[]>",
        description: "필드 이름별 외부 오류를 연결합니다.",
      },
      {
        component: "Form",
        name: "validationMode",
        type: '"onSubmit" | "onBlur" | "onChange"',
        defaultValue: '"onSubmit"',
        description: "검증을 실행할 시점을 선택합니다.",
      },
    ],
    accessibility: [
      "저장과 초기화를 명확히 구분하세요. 예제는 로컬 상태만 갱신하며 서버 저장은 별도 구현입니다.",
      "render나 className을 바꿀 때 라벨 연결과 포커스 표시를 유지하세요.",
    ],
  },
  {
    slug: "number-field",
    title: "Number Field",
    category: "forms-selection",
    summary: "범위·간격·지역별 표시를 지원하는 수량 입력.",
    description:
      "범위·간격·지역별 표시를 지원하는 수량 입력. 증감 버튼마다 이름을 제공하세요. 최솟값·최댓값과 직접 입력을 함께 확인하세요.",
    importCode:
      '"use client";\n\nimport * as React from "react";\nimport { NumberField, NumberFieldGroup, NumberFieldInput, NumberFieldIncrement, NumberFieldDecrement } from "@/components/ui/number-field";',
    usageCode:
      'export default function Example() {\n  const id = React.useId();\n  return (<NumberField id={id} defaultValue={3} min={1} max={8}><label htmlFor={id} className="text-sm font-semibold">{"좌석 수"}</label><NumberFieldGroup><NumberFieldDecrement aria-label={"좌석 줄이기"} /><NumberFieldInput /><NumberFieldIncrement aria-label={"좌석 늘리기"} /></NumberFieldGroup></NumberField>);\n}',
    props: [
      {
        component: "NumberField",
        name: "min / max",
        type: "number",
        description: "허용하는 최솟값과 최댓값입니다.",
      },
      {
        component: "NumberField",
        name: "step",
        type: 'number | "any"',
        defaultValue: "1",
        description:
          '증감 간격입니다. "any"는 단계 배수 검증을 끄며 기본 증감은 1을 사용합니다. Alt와 Shift는 각각 smallStep과 largeStep을 사용합니다.',
      },
      {
        component: "NumberField",
        name: "locale / format",
        type: "Intl.LocalesArgument / Intl.NumberFormatOptions",
        description:
          "locale은 언어 태그·Intl.Locale 또는 그 배열을, format은 숫자 서식 옵션을 받습니다.",
      },
    ],
    accessibility: [
      "증감 버튼마다 이름을 제공하세요. 최솟값·최댓값과 직접 입력을 함께 확인하세요.",
      "render나 className을 바꿀 때 라벨 연결과 포커스 표시를 유지하세요.",
    ],
  },
  {
    slug: "meter",
    title: "Meter",
    category: "data-feedback",
    summary: "알려진 범위 안에서 사용량을 나타내는 측정 막대.",
    description:
      "알려진 범위 안에서 사용량을 나타내는 측정 막대. 작업 진행률에는 Progress를 사용하세요. MeterLabel과 숫자 표시를 함께 제공하세요.",
    importCode:
      '"use client";\n\nimport { Meter, MeterLabel, MeterValue, MeterTrack, MeterIndicator } from "@/components/ui/meter";',
    usageCode:
      'export default function Example() {\n\n  return (<Meter value={64} className="w-full max-w-sm"><div className="flex justify-between gap-4"><MeterLabel>{"저장 공간"}</MeterLabel><MeterValue /></div><MeterTrack><MeterIndicator /></MeterTrack><p className="text-xs text-[var(--muted-foreground)]">64 GB / 100 GB</p></Meter>);\n}',
    props: [
      {
        component: "Meter",
        name: "value",
        type: "number",
        required: true,
        description: "범위 안의 현재 측정값입니다.",
      },
      {
        component: "Meter",
        name: "min / max",
        type: "number",
        description: "허용하는 최솟값과 최댓값입니다.",
      },
      {
        component: "Meter",
        name: "format",
        type: "Intl.NumberFormatOptions",
        description: "숫자의 지역별 표시 형식을 설정합니다.",
      },
    ],
    accessibility: [
      "작업 진행률에는 Progress를 사용하세요. MeterLabel과 숫자 표시를 함께 제공하세요.",
      "render나 className을 바꿀 때 라벨 연결과 포커스 표시를 유지하세요.",
    ],
  },
  {
    slug: "combobox",
    title: "Combobox",
    category: "forms-selection",
    summary: "필터링·빈 결과·키보드 선택을 지원하는 검색형 입력.",
    description:
      "필터링·빈 결과·키보드 선택을 지원하는 검색형 입력. ComboboxLabel과 빈 결과 문구를 제공하세요. 방향키·Enter·Escape 및 실제 IME 입력을 확인하세요.",
    importCode:
      '"use client";\n\nimport { Combobox, ComboboxLabel, ComboboxInput, ComboboxContent, ComboboxList, ComboboxItem, ComboboxEmpty } from "@/components/ui/combobox";',
    usageCode:
      'export default function Example() {\n  const cities = ["Busan", "London", "Seoul", "Tokyo"];\n  return (<div className="w-full max-w-sm"><Combobox items={cities}><ComboboxLabel>{"도시 검색"}</ComboboxLabel><ComboboxInput placeholder={"도시 검색"} /><ComboboxContent><ComboboxEmpty>{"일치하는 도시가 없습니다."}</ComboboxEmpty><ComboboxList>{(city: string) => <ComboboxItem key={city} value={city}>{city}</ComboboxItem>}</ComboboxList></ComboboxContent></Combobox></div>);\n}',
    props: [
      {
        component: "Combobox",
        name: "items",
        type: "unknown[]",
        description: "검색하고 선택할 원본 항목입니다.",
      },
      {
        component: "Combobox",
        name: "value / defaultValue",
        type: "Value | readonly Value[] | null",
        description:
          "value로 선택 값을 제어하거나 defaultValue로 초기값을 지정합니다. 단일 선택은 Value 또는 null, 복수 선택은 readonly Value[] 또는 null을 받습니다.",
      },
      {
        component: "Combobox",
        name: "onValueChange",
        type: "(value: Multiple extends true ? Value[] : Value | null, eventDetails) => void",
        description:
          "선택 값과 eventDetails를 받습니다. multiple=true이면 Value[]를, 그 외에는 Value 또는 null을 전달합니다.",
      },
      {
        component: "Combobox",
        name: "multiple",
        type: "boolean",
        defaultValue: "false",
        description: "복수 항목 선택을 허용하고 선택 값을 배열로 전달합니다.",
      },
      {
        component: "ComboboxContent",
        name: "align",
        type: '"start" | "center" | "end"',
        defaultValue: '"start"',
        description: "입력 요소를 기준으로 팝업을 정렬합니다.",
      },
      {
        component: "ComboboxContent",
        name: "sideOffset",
        type: "number",
        defaultValue: "8",
        description:
          "입력 요소와 팝업 사이의 간격(px)입니다. 팝업 너비는 사용 가능한 공간으로 제한됩니다.",
      },
    ],
    accessibility: [
      "ComboboxLabel과 빈 결과 문구를 제공하세요. 방향키·Enter·Escape 및 실제 IME 입력을 확인하세요.",
      "render나 className을 바꿀 때 라벨 연결과 포커스 표시를 유지하세요.",
    ],
  },
  {
    slug: "calendar",
    title: "Calendar",
    category: "forms-selection",
    summary: "단일 날짜와 기간을 선택하는 뉴모피즘 달력.",
    description:
      "DayPicker v10의 날짜 계산과 키보드 탐색을 유지합니다. 선택 날짜와 기간의 양끝은 raised 표면과 강조색 글자로 표시하고, 기간의 중간 날짜는 연결된 표면으로 구분합니다.",
    importCode:
      '"use client";\n\nimport * as React from "react";\nimport type { DateRange } from "@daypicker/react";\nimport { enUS, ko, ja, zhCN } from "@daypicker/react/locale";\nimport { Calendar } from "@/components/ui/calendar";\nimport { Button } from "@/components/ui/button";',
    usageCode:
      'const locales = { en: enUS, ko, ja, zh: zhCN };\nconst copy = {\n  en: { single: "Single date", range: "Date range", clear: "Clear range", empty: "No date selected" },\n  ko: { single: "날짜 선택", range: "기간 선택", clear: "기간 초기화", empty: "선택한 날짜 없음" },\n  ja: { single: "日付選択", range: "期間選択", clear: "期間をクリア", empty: "日付未選択" },\n  zh: { single: "选择日期", range: "选择范围", clear: "清除范围", empty: "未选择日期" },\n};\nfunction stamp(date: Date) {\n  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;\n}\n\nexport default function CalendarExample({ locale = "ko" }: { locale?: keyof typeof copy }) {\n  const text = copy[locale];\n  const [date, setDate] = React.useState<Date | undefined>(new Date(2026, 8, 15));\n  const [range, setRange] = React.useState<DateRange | undefined>({ from: new Date(2026, 8, 12), to: new Date(2026, 8, 17) });\n  return <div className="flex max-w-full flex-wrap items-start gap-6">\n    <section data-calendar="single" aria-label={text.single} className="grid max-w-full gap-3"><h3 className="text-sm font-semibold">{text.single}</h3><Calendar mode="single" selected={date} onSelect={setDate} defaultMonth={new Date(2026, 8)} today={new Date(2026, 8, 15)} disabled={new Date(2026, 8, 20)} locale={locales[locale]} /><output aria-live="polite" data-testid="calendar-value" className="text-sm text-[var(--muted-foreground)]">{date ? stamp(date) : text.empty}</output></section>\n    <section data-calendar="range" aria-label={text.range} className="grid max-w-full gap-3"><h3 className="text-sm font-semibold">{text.range}</h3><Calendar mode="range" selected={range} onSelect={setRange} defaultMonth={new Date(2026, 8)} today={new Date(2026, 8, 15)} locale={locales[locale]} /><output aria-live="polite" data-testid="calendar-range" className="text-sm text-[var(--muted-foreground)]">{range?.from ? `${stamp(range.from)} / ${range.to ? stamp(range.to) : "…"}` : text.empty}</output><Button size="sm" variant="ghost" className="w-fit justify-self-start" onClick={() => setRange(undefined)}>{text.clear}</Button></section>\n  </div>;\n}',
    props: [
      {
        component: "Calendar",
        name: "mode",
        type: '"single" | "multiple" | "range"',
        description: "날짜 선택 방식을 지정합니다.",
      },
      {
        component: "Calendar",
        name: "selected / onSelect",
        type: "Date | Date[] | DateRange / callback",
        description: "선택 값과 변경 콜백을 연결합니다.",
      },
      {
        component: "Calendar",
        name: "disabled / locale / startMonth / endMonth",
        type: "DayPickerProps",
        description: "비활성 날짜, 언어, 이동 가능한 월을 지정합니다.",
      },
      {
        component: "Calendar",
        name: "navLayout",
        type: '"around" | "after"',
        defaultValue: "undefined",
        description:
          "around는 월 제목의 양쪽에, after는 제목 뒤에 이전·다음 버튼을 배치합니다. 드롭다운 제목에는 둘 중 하나를 지정해 Tab 순서와 시각적 순서를 맞추세요.",
      },
    ],
    accessibility: [
      "방향키로 날짜를 이동하고 Enter 또는 Space로 선택합니다.",
      "기간의 시작·끝, 오늘, 비활성 날짜를 별도로 표시합니다. 라이브러리의 접근성 라벨을 유지하세요.",
    ],
  },
  {
    slug: "date-picker",
    title: "Date Picker",
    category: "forms-selection",
    summary: "팝오버에서 날짜를 고르고 지우는 날짜 입력.",
    description:
      "상위 컴포넌트가 선택 값을 관리합니다. name을 지정하면 숨겨진 입력에 현지 날짜를 YYYY-MM-DD 형식으로 기록하며 UTC 변환으로 날짜가 바뀌지 않습니다. 예제의 초기화도 상위 상태를 갱신합니다.",
    importCode:
      '"use client";\n\nimport * as React from "react";\nimport { enUS, ko, ja, zhCN } from "@daypicker/react/locale";\nimport { DatePicker } from "@/components/ui/date-picker";\nimport { Button } from "@/components/ui/button";',
    usageCode:
      'const locales = { en: enUS, ko, ja, zh: zhCN };\nconst copy = {\n  en: { label: "Due date", choose: "Select date", clear: "Clear date", locked: "Locked date", reset: "Reset date", hint: "Dates are stored as local calendar dates, not UTC timestamps." },\n  ko: { label: "마감일", choose: "날짜 선택", clear: "날짜 지우기", locked: "변경 불가 날짜", reset: "날짜 초기화", hint: "날짜는 UTC 시각이 아닌 현지 달력의 날짜로 저장됩니다." },\n  ja: { label: "期限", choose: "日付を選択", clear: "日付をクリア", locked: "変更不可の日付", reset: "日付をリセット", hint: "UTC時刻ではなく、現地のカレンダー日付として保存します。" },\n  zh: { label: "截止日期", choose: "选择日期", clear: "清除日期", locked: "锁定日期", reset: "重置日期", hint: "日期按本地日历保存，而非 UTC 时间戳。" },\n};\n\nexport default function DatePickerExample({ locale = "ko" }: { locale?: keyof typeof copy }) {\n  const text = copy[locale];\n  const id = React.useId();\n  const [date, setDate] = React.useState<Date | undefined>(new Date(2026, 8, 15));\n  return <form className="grid w-full max-w-sm gap-4" onSubmit={event => event.preventDefault()} onReset={() => setDate(new Date(2026, 8, 15))}>\n    <label htmlFor={id} className="text-sm font-semibold">{text.label}</label>\n    <DatePicker id={id} name="dueDate" label={text.label} value={date} onValueChange={setDate} locale={locales[locale]} placeholder={text.choose} clearLabel={text.clear} describedBy={`${id}-hint`} disabledDates={{ before: new Date(2026, 8, 10) }} startMonth={new Date(2026, 8)} endMonth={new Date(2027, 11)} />\n    <p id={`${id}-hint`} className="text-sm leading-relaxed text-[var(--muted-foreground)]">{text.hint}</p>\n    <Button type="reset" size="sm" className="w-fit">{text.reset}</Button>\n    <DatePicker label={text.locked} value={new Date(2026, 8, 15)} onValueChange={() => {}} disabled locale={locales[locale]} clearLabel={text.clear} />\n  </form>;\n}',
    props: [
      {
        component: "DatePicker",
        name: "label",
        type: "string",
        required: true,
        description:
          "트리거와 팝오버의 접근 가능한 이름입니다. 트리거에는 선택된 날짜도 포함됩니다.",
      },
      {
        component: "DatePicker",
        name: "value",
        type: "Date | undefined",
        description: "상위 컴포넌트가 제어하는 날짜입니다. 빈 값은 undefined입니다.",
      },
      {
        component: "DatePicker",
        name: "onValueChange",
        type: "(value: Date | undefined) => void",
        required: true,
        description: "날짜를 선택하거나 지울 때 호출되는 변경 콜백입니다.",
      },
      {
        component: "DatePicker",
        name: "id / name / describedBy",
        type: "string",
        description: "트리거의 ID, 숨겨진 폼 입력의 이름, 설명 요소의 ID입니다.",
      },
      {
        component: "DatePicker",
        name: "placeholder / clearLabel",
        type: "string",
        defaultValue: '"Select date" / "Clear date"',
        description: "빈 상태와 지우기 버튼의 지역화된 문구입니다.",
      },
      {
        component: "DatePicker",
        name: "locale",
        type: "Partial<Locale>",
        description: "DayPicker의 로케일입니다. 날짜 표시는 그레고리력을 사용합니다.",
      },
      {
        component: "DatePicker",
        name: "disabled / invalid",
        type: "boolean",
        description:
          "비활성화하면 팝오버가 닫히고 입력이 제출되지 않습니다. invalid는 오류 상태를 표시합니다.",
      },
      {
        component: "DatePicker",
        name: "disabledDates / startMonth / endMonth",
        type: "Matcher | Matcher[] / Date",
        description: "선택 불가 날짜와 달력 이동 범위를 지정합니다.",
      },
    ],
    accessibility: [
      "열리면 달력으로 포커스가 이동하고 닫히면 트리거로 돌아옵니다.",
      "폼의 필수값 검증은 상위 폼에서 처리하세요. invalid와 describedBy로 오류를 연결할 수 있습니다.",
    ],
  },
  {
    slug: "data-table",
    title: "Data Table",
    category: "data-feedback",
    summary: "검색·필터·정렬·선택·페이지 이동을 조합하는 데이터 표.",
    description:
      "데이터와 상태는 TanStack Table 인스턴스가 소유하며 UI는 표의 렌더링을 담당합니다. 예제는 고정된 행 ID로 페이지와 필터가 바뀌어도 선택을 유지합니다. 데이터는 예시입니다.",
    importCode:
      '"use client";\n\nimport * as React from "react";\nimport {\n  useTable,\n  tableFeatures,\n  columnFilteringFeature,\n  columnVisibilityFeature,\n  globalFilteringFeature,\n  rowPaginationFeature,\n  rowSelectionFeature,\n  rowSortingFeature,\n  createFilteredRowModel,\n  createSortedRowModel,\n  createPaginatedRowModel,\n  filterFn_includesString,\n  filterFn_equalsString,\n  sortFn_alphanumeric,\n  sortFn_text,\n  type ColumnDef,\n} from "@tanstack/react-table";\nimport {\n  DataTable,\n  DataTableColumnHeader,\n  DataTablePagination,\n} from "@/components/ui/data-table";\nimport { Checkbox } from "@/components/ui/checkbox";\nimport { Input } from "@/components/ui/input";\nimport { Select, SelectItem } from "@/components/ui/select";\nimport { Button } from "@/components/ui/button";',
    usageCode:
      'type Project = { id: string; name: string; status: "active" | "paused"; seats: number };\nconst features = tableFeatures({\n  columnFilteringFeature, columnVisibilityFeature, globalFilteringFeature,\n  rowPaginationFeature, rowSelectionFeature, rowSortingFeature,\n  filteredRowModel: createFilteredRowModel(), sortedRowModel: createSortedRowModel(), paginatedRowModel: createPaginatedRowModel(),\n  filterFns: { includesString: filterFn_includesString, equalsString: filterFn_equalsString },\n  sortFns: { alphanumeric: sortFn_alphanumeric, text: sortFn_text },\n});\nconst data: Project[] = [\n  { id: "p1", name: "Atlas", status: "active", seats: 12 },\n  { id: "p2", name: "Beacon", status: "paused", seats: 4 },\n  { id: "p3", name: "Cedar", status: "active", seats: 8 },\n  { id: "p4", name: "Delta", status: "active", seats: 20 },\n  { id: "p5", name: "Echo", status: "paused", seats: 6 },\n  { id: "p6", name: "Foxtrot", status: "active", seats: 16 },\n  { id: "p7", name: "Grove", status: "active", seats: 3 },\n  { id: "p8", name: "Harbor", status: "paused", seats: 10 },\n];\nconst copy = {\n  en: { name: "Project", status: "Status", seats: "Seats", search: "Search projects", all: "All statuses", active: "Active", paused: "Paused", selectPage: "Select current page", select: "Select", selected: "Selected across all pages", clear: "Clear selection", empty: "No matching projects.", caption: "Workspace projects — illustrative data", previous: "Previous", next: "Next", rows: "Rows per page", page: "Page" },\n  ko: { name: "프로젝트", status: "상태", seats: "좌석", search: "프로젝트 검색", all: "전체 상태", active: "활성", paused: "일시 중지", selectPage: "현재 페이지 전체 선택", select: "선택", selected: "전체 페이지에서 선택됨", clear: "선택 해제", empty: "일치하는 프로젝트가 없습니다.", caption: "워크스페이스 프로젝트 — 예시 데이터", previous: "이전", next: "다음", rows: "페이지당 행", page: "페이지" },\n  ja: { name: "プロジェクト", status: "状態", seats: "座席", search: "プロジェクトを検索", all: "すべての状態", active: "有効", paused: "一時停止", selectPage: "現在のページを選択", select: "選択", selected: "全ページの選択数", clear: "選択解除", empty: "一致するプロジェクトはありません。", caption: "ワークスペース — サンプルデータ", previous: "前へ", next: "次へ", rows: "ページあたりの行", page: "ページ" },\n  zh: { name: "项目", status: "状态", seats: "座位", search: "搜索项目", all: "全部状态", active: "活跃", paused: "暂停", selectPage: "选择当前页", select: "选择", selected: "所有页面已选", clear: "清除选择", empty: "没有匹配的项目。", caption: "工作区项目 — 示例数据", previous: "上一页", next: "下一页", rows: "每页行数", page: "页" },\n};\n\nexport default function DataTableExample({ locale = "ko" }: { locale?: keyof typeof copy }) {\n  const text = copy[locale];\n  const searchField = React.useRef<HTMLInputElement>(null);\n  const columns = React.useMemo<ColumnDef<typeof features, Project>[]>(() => [\n    { id: "selection", enableSorting: false, enableGlobalFilter: false,\n      header: ({ table }) => <Checkbox aria-label={text.selectPage} disabled={!table.getRowModel().rows.length} checked={table.getIsAllPageRowsSelected() ? true : table.getIsSomePageRowsSelected() ? "indeterminate" : false} onCheckedChange={checked => table.toggleAllPageRowsSelected(checked === true)} />,\n      cell: ({ row }) => <Checkbox aria-label={`${text.select} ${row.original.name}`} checked={row.getIsSelected()} onCheckedChange={checked => row.toggleSelected(checked === true)} /> },\n    { accessorKey: "name", header: ({ column }) => <DataTableColumnHeader column={column} title={text.name} /> },\n    { accessorKey: "status", header: text.status, enableSorting: false, filterFn: "equalsString", cell: ({ row }) => <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[var(--border)] px-2.5 py-1 text-xs font-medium"><span aria-hidden="true">{row.original.status === "active" ? "●" : "Ⅱ"}</span>{text[row.original.status]}</span> },\n    { accessorKey: "seats", header: ({ column }) => <DataTableColumnHeader column={column} title={text.seats} />, cell: ({ row }) => <span className="tabular-nums">{row.original.seats}</span> },\n  ], [text]);\n  const table = useTable({ features, data, columns, getRowId: row => row.id, globalFilterFn: "includesString", initialState: { pagination: { pageIndex: 0, pageSize: 5 } } });\n  return <div className="grid w-full min-w-0 gap-4">\n    <DataTable table={table} caption={text.caption} emptyMessage={text.empty}>\n      <div className="flex flex-wrap items-center gap-3"><Input ref={searchField} aria-label={text.search} placeholder={text.search} className="min-w-0 flex-1 basis-44" value={(table.state.globalFilter as string) ?? ""} onChange={event => { table.setGlobalFilter(event.target.value); table.setPageIndex(0); }} /><div className="w-40 max-w-full"><Select aria-label={text.status} value={(table.getColumn("status")?.getFilterValue() as string) ?? ""} onChange={event => { table.getColumn("status")?.setFilterValue(event.target.value || undefined); table.setPageIndex(0); }}><SelectItem value="">{text.all}</SelectItem><SelectItem value="active">{text.active}</SelectItem><SelectItem value="paused">{text.paused}</SelectItem></Select></div></div>\n    </DataTable>\n    <div className="flex flex-wrap items-center justify-between gap-2"><output data-testid="selected-rows" className="text-sm text-[var(--muted-foreground)]">{text.selected}: {table.getSelectedRowModel().rows.length}</output><Button variant="ghost" size="sm" disabled={!table.getSelectedRowModel().rows.length} onClick={() => { table.resetRowSelection(); searchField.current?.focus(); }}>{text.clear}</Button></div>\n    <DataTablePagination table={table} labels={{ previous: text.previous, next: text.next, rowsPerPage: text.rows, page: (current, total) => `${text.page} ${current} / ${total}` }} />\n  </div>;\n}',
    props: [
      {
        component: "DataTable",
        name: "table",
        type: "ReactTable<TFeatures, TData>",
        description: "행 모델과 상태를 가진 TanStack Table 인스턴스입니다.",
      },
      {
        component: "DataTable",
        name: "caption / emptyMessage / children",
        type: "string / ReactNode",
        description: "표 제목, 빈 결과 문구, 검색·필터 도구를 전달합니다.",
      },
      {
        component: "DataTablePagination",
        name: "labels / pageSizes",
        type: "PaginationLabels / number[]",
        description: "이전·다음 버튼, 페이지 문구와 페이지 크기를 지정합니다.",
      },
    ],
    accessibility: [
      "표 제목과 열의 aria-sort, 키보드로 접근할 수 있는 스크롤 영역을 제공합니다.",
      "현재 페이지 선택과 전체 선택 개수를 구분하세요. 서버 페이지 방식에서는 선택 상태를 별도로 관리해야 합니다.",
    ],
  },
  {
    slug: "toast",
    title: "Toast",
    category: "data-feedback",
    summary: "결과 안내와 실행 취소를 제공하는 알림.",
    description:
      "기존 Base UI Toast로 알림 수명과 접근성을 처리합니다. 예제는 성공·오류·실행 취소와 자동 닫힘을 보여주며 서버에 저장하지 않습니다. 알림 본문은 읽기 쉬운 전경색을 유지합니다.",
    importCode:
      '"use client";\n\nimport * as React from "react";\nimport { Button } from "@/components/ui/button";\nimport { ToastProvider, Toaster, useToast } from "@/components/ui/toast";',
    usageCode:
      'const copy = {\n  en: { save: "Show success", success: "Changes saved", body: "This is a local demonstration. No server request was made.", fail: "Show error", error: "Could not save", retry: "Your changes are retained. Try again.", archive: "Archive draft", archived: "Draft archived", undo: "Undo", undone: "Archive undone", idle: "Draft available", timed: "Show timed toast", quick: "Quick update", region: "Notifications", close: "Dismiss notification" },\n  ko: { save: "성공 알림", success: "변경 사항 저장됨", body: "로컬 예제이며 서버 요청은 전송하지 않습니다.", fail: "오류 알림", error: "저장하지 못했습니다", retry: "변경 사항은 유지됩니다. 다시 시도하세요.", archive: "초안 보관", archived: "초안이 보관되었습니다", undo: "실행 취소", undone: "보관을 취소했습니다", idle: "초안 사용 가능", timed: "자동 닫힘 알림", quick: "업데이트 알림", region: "알림", close: "알림 닫기" },\n  ja: { save: "成功通知", success: "変更を保存しました", body: "ローカル例です。サーバーへの送信は行いません。", fail: "エラー通知", error: "保存できませんでした", retry: "変更は保持されています。再試行してください。", archive: "下書きを保管", archived: "下書きを保管しました", undo: "元に戻す", undone: "保管を取り消しました", idle: "下書き利用可能", timed: "自動で閉じる通知", quick: "更新通知", region: "通知", close: "通知を閉じる" },\n  zh: { save: "成功通知", success: "更改已保存", body: "这是本地示例，未发送服务器请求。", fail: "错误通知", error: "保存失败", retry: "更改仍然保留，请重试。", archive: "归档草稿", archived: "草稿已归档", undo: "撤销", undone: "已撤销归档", idle: "草稿可用", timed: "自动关闭通知", quick: "更新通知", region: "通知", close: "关闭通知" },\n};\n\nfunction ToastActions({ locale }: { locale: keyof typeof copy }) {\n  const text = copy[locale];\n  const manager = useToast();\n  const [status, setStatus] = React.useState<string>(text.idle);\n  return <div className="grid gap-4"><div className="flex flex-wrap gap-3">\n    <Button onClick={() => manager.add({ title: text.success, description: text.body, type: "success" })}>{text.save}</Button>\n    <Button onClick={() => manager.add({ title: text.error, description: text.retry, type: "error" })}>{text.fail}</Button>\n    <Button onClick={() => { setStatus(text.archived); const id = manager.add({ title: text.archived, description: text.body, actionProps: { children: text.undo, onClick: () => { setStatus(text.undone); manager.close(id); } } }); }}>{text.archive}</Button>\n    <Button onClick={() => manager.add({ title: text.quick, timeout: 1200 })}>{text.timed}</Button>\n  </div><p role="status" className="text-sm text-[var(--muted-foreground)]">{status}</p></div>;\n}\n\nexport default function ToastExample({ locale = "ko" }: { locale?: keyof typeof copy }) {\n  // Keep examples available for inspection; the timed example overrides this.\n  return <ToastProvider timeout={0}><ToastActions locale={locale} /><Toaster label={copy[locale].region} closeLabel={copy[locale].close} /></ToastProvider>;\n}',
    props: [
      {
        component: "ToastProvider",
        name: "timeout / limit / toastManager",
        type: "number / ToastManager",
        description:
          "표시 시간, 최대 표시 개수와 선택적 외부 매니저입니다. timeout 0은 자동 닫힘을 끕니다.",
      },
      {
        component: "useToast",
        name: "add / close / update / promise",
        type: "Base UI toast manager methods",
        description: "알림 생성·닫기·갱신·비동기 상태를 제어합니다.",
      },
      {
        component: "Toaster",
        name: "label / closeLabel",
        type: "string",
        description: "알림 영역과 닫기 버튼의 접근성 문구입니다.",
      },
    ],
    accessibility: [
      "F6로 알림 영역에 접근할 수 있습니다. 색상만이 아닌 제목과 설명으로 결과를 전달하세요.",
      "중요한 복구 동작은 알림에만 두지 말고 화면에도 제공하세요. 예제는 검토를 위해 수동 닫힘을 기본으로 사용합니다.",
    ],
  },
  {
    slug: "navigation-menu",
    title: "Navigation Menu",
    category: "navigation-disclosure",
    summary: "링크와 팝업을 결합한 키보드 접근 가능한 사이트 탐색.",
    description:
      "Base UI의 탐색 상태를 유지하고 열린 메뉴를 inset 표면으로 표현합니다. NavigationMenuViewport를 루트 안에 한 번 배치합니다.",
    props: [
      {
        component: "NavigationMenu",
        name: "value / defaultValue",
        type: "Value | null",
        defaultValue: "null",
        description:
          "열린 항목의 값을 value로 제어하거나 defaultValue로 초기값을 지정합니다. null이면 메뉴가 닫힙니다.",
      },
      {
        component: "NavigationMenu",
        name: "onValueChange",
        type: "(value: Value | null, eventDetails) => void",
        description: "열린 항목의 값과 eventDetails를 받습니다. 메뉴가 닫히면 값은 null입니다.",
      },
      {
        component: "NavigationMenuLink",
        name: "render",
        type: "ReactElement",
        description: "프레임워크 링크를 render로 연결합니다.",
      },
      {
        component: "NavigationMenuViewport",
        name: "side / align / sideOffset",
        type: '"top" | "right" | "bottom" | "left" | "inline-start" | "inline-end" / "start" | "center" | "end" / number | ((data) => number)',
        defaultValue: '"bottom" / "start" / 8',
        description:
          "팝업의 방향과 정렬, 트리거와의 간격(px)을 지정합니다. sideOffset 함수는 anchor·positioner의 width와 height, side, align을 받아 간격을 반환합니다.",
      },
      {
        component: "NavigationMenuViewport",
        name: "alignOffset",
        type: "number | ((data) => number)",
        defaultValue: "0",
        description:
          "정렬 축의 오프셋(px)입니다. 함수는 sideOffset과 동일한 위치 계산 데이터를 받습니다.",
      },
      {
        component: "NavigationMenuLink",
        name: "closeOnClick",
        type: "boolean",
        defaultValue: "false",
        description: "링크를 선택할 때 메뉴를 닫을지 지정합니다.",
      },
      {
        component: "NavigationMenuLink",
        name: "active",
        type: "boolean",
        defaultValue: "false",
        description: "현재 페이지의 링크를 선택 표면으로 표시하고 aria-current=page를 설정합니다.",
      },
    ],
    accessibility: [
      "사이트 이동에는 실제 href 링크를 사용하고 nav에 이름을 부여하세요.",
      "Tab·방향키·Escape로 조작하고, 포커스 표시를 제거하지 마세요.",
    ],
    importCode:
      '"use client";\n\nimport * as React from "react";\nimport { NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuTrigger, NavigationMenuContent, NavigationMenuLink, NavigationMenuViewport } from "@/components/ui/navigation-menu";',
    usageCode:
      'export default function Example() {\n    const t = {\n        "product": "제품",\n        "components": "컴포넌트",\n        "themes": "테마",\n        "guides": "안내",\n        "guideText": "메뉴에서 이동할 섹션을 선택하세요."\n    };\n    const id = React.useId();\n    const componentCount = 56;\n    return <div className="grid w-full gap-5"><NavigationMenu aria-label={t.product}><NavigationMenuList><NavigationMenuItem><NavigationMenuTrigger>{t.product}</NavigationMenuTrigger><NavigationMenuContent><NavigationMenuLink href={`#${id}-components`}>{t.components}</NavigationMenuLink><NavigationMenuLink href={`#${id}-themes`}>{t.themes}</NavigationMenuLink></NavigationMenuContent></NavigationMenuItem><NavigationMenuItem><NavigationMenuLink href={`#${id}-guide`}>{t.guides}</NavigationMenuLink></NavigationMenuItem></NavigationMenuList><NavigationMenuViewport /></NavigationMenu><div className="grid gap-2 text-sm text-[var(--muted-foreground)] [&>p[id]]:scroll-mt-24"><p id={`${id}-guide`}>{t.guideText}</p><p id={`${id}-components`}>{t.components} · {componentCount}</p><p id={`${id}-themes`}>{t.themes} · 5</p></div></div>;\n}',
  },
  {
    slug: "menubar",
    title: "Menubar",
    category: "navigation-disclosure",
    summary: "방향키로 이동하는 애플리케이션 명령 메뉴.",
    description: "Menubar는 포커스 이동을, 기존 Dropdown Menu 부품은 팝업·선택 동작을 담당합니다.",
    props: [
      {
        component: "Menubar",
        name: "orientation",
        type: '"horizontal" | "vertical"',
        defaultValue: '"horizontal"',
        description:
          "트리거 배치와 키보드 이동 방향을 지정합니다. 가로는 좌우, 세로는 상하 방향키를 사용합니다.",
      },
      {
        component: "MenubarTrigger",
        name: "disabled",
        type: "boolean",
        description: "메뉴 트리거를 비활성화합니다.",
      },
      {
        component: "MenubarCheckboxItem",
        name: "checked / onCheckedChange",
        type: "boolean / (checked: boolean) => void",
        description: "체크 항목의 제어 상태입니다.",
      },
    ],
    accessibility: [
      "페이지 이동이 아닌 명령에 사용하고 menubar에 이름을 부여하세요.",
      "방향키로 메뉴 사이를 이동합니다. 비활성 항목은 실행되지 않습니다.",
    ],
    importCode:
      '"use client";\n\nimport * as React from "react";\nimport { Menubar, MenubarMenu, MenubarTrigger, MenubarContent, MenubarItem, MenubarCheckboxItem } from "@/components/ui/menubar";',
    usageCode:
      'export default function Example() {\n    const t = {\n        "file": "파일",\n        "create": "새 문서",\n        "archived": "보관",\n        "view": "보기",\n        "status": "상태 표시",\n        "created": "새 문서를 만들었습니다",\n        "ready": "준비됨"\n    };\n    const [showStatus, setShowStatus] = React.useState(true);\n    const [created, setCreated] = React.useState(false);\n    return <div className="grid w-full gap-4"><Menubar aria-label={t.file}><MenubarMenu><MenubarTrigger>{t.file}</MenubarTrigger><MenubarContent><MenubarItem onClick={() => setCreated(true)}>{t.create}</MenubarItem><MenubarItem disabled>{t.archived}</MenubarItem></MenubarContent></MenubarMenu><MenubarMenu><MenubarTrigger>{t.view}</MenubarTrigger><MenubarContent><MenubarCheckboxItem checked={showStatus} onCheckedChange={setShowStatus}>{t.status}</MenubarCheckboxItem></MenubarContent></MenubarMenu></Menubar>{showStatus && <p role="status" className="text-sm text-[var(--muted-foreground)]">{created ? t.created : t.ready}</p>}</div>;\n}',
  },
  {
    slug: "chart",
    title: "Chart",
    category: "data-feedback",
    summary: "반응형 차트 표면, 툴팁과 정확한 데이터 표.",
    description:
      "Recharts의 축과 시리즈를 직접 조합합니다. 차트는 평면으로 읽기 쉽게 유지하고 패널에 뉴모피즘을 적용합니다.",
    importCode:
      '"use client";\nimport { Bar, BarChart, XAxis } from "recharts";\nimport { ChartContainer, ChartTooltip } from "@/components/ui/chart";',
    usageCode:
      'export default function Example() {\n  const data = [{ date: "09-01", visits: 140 }, { date: "09-02", visits: 220 }, { date: "09-03", visits: 175 }];\n  return <ChartContainer title="일별 방문" description="예시 데이터. 정확한 값은 표에서 확인하세요." tableLabel="데이터 보기" table={<table><caption>일별 방문</caption><thead><tr><th scope="col">날짜</th><th scope="col">방문</th></tr></thead><tbody>{data.map(row => <tr key={row.date}><th scope="row">{row.date}</th><td>{row.visits}</td></tr>)}</tbody></table>}>\n    <BarChart data={data} accessibilityLayer><XAxis dataKey="date" tick={{ fill: "var(--muted-foreground)" }} /><ChartTooltip /><Bar dataKey="visits" name="방문" fill="var(--primary)" isAnimationActive={false} /></BarChart>\n  </ChartContainer>;\n}',
    props: [
      {
        component: "ChartContainer",
        name: "title / description",
        type: "string",
        required: true,
        description: "차트 제목과 읽을 수 있는 설명입니다.",
      },
      {
        component: "ChartContainer",
        name: "table / tableLabel",
        type: "ReactNode / string",
        required: true,
        description: "동일 원본의 데이터 표와 펼치기 문구입니다.",
      },
      {
        component: "ChartContainer",
        name: "empty / emptyLabel",
        type: "boolean / string",
        required: false,
        description: "기록이 없을 때 표시할 상태입니다.",
      },
      {
        component: "ChartContainer",
        name: "children",
        type: "ReactElement",
        required: true,
        description: "반응형 컨테이너에 렌더링할 Recharts 차트입니다.",
      },
      {
        component: "ChartContainer",
        name: "summary / actions",
        type: "ReactNode",
        description: "플롯 위의 요약과 제목 옆의 조작 요소입니다.",
      },
      {
        component: "ChartTooltip",
        name: "props",
        type: "Recharts Tooltip props",
        required: false,
        description:
          "뉴모피즘 스타일을 기본으로 적용하고 Recharts 옵션을 전달합니다. 애니메이션은 기본적으로 꺼져 있습니다.",
      },
      {
        component: "ChartLegend",
        name: "reference",
        type: "{ value: string; color: string; dashArray?: string }",
        description: "기본 범례에 기준선 항목을 추가합니다.",
      },
      {
        component: "ChartLegend",
        name: "content",
        type: "Recharts Legend content",
        description:
          "사용자 정의 렌더러로 기본 범례를 대체합니다. reference 항목의 렌더링도 사용자 정의 렌더러가 담당합니다.",
      },
    ],
    accessibility: [
      "accessibilityLayer를 사용하고 색상 외에 선 모양·라벨과 원본 표를 함께 제공하세요.",
      "예제는 애니메이션을 사용하지 않습니다. 사용자 정의 시리즈의 모션 정책은 사용자가 관리합니다.",
    ],
  },
  {
    slug: "command",
    title: "Command",
    category: "navigation-disclosure",
    summary: "검색과 키보드 선택을 결합한 명령 팔레트와 빠른 이동 목록.",
    description:
      "cmdk의 검색·활성 항목·키보드 탐색을 유지하면서 입력 영역은 inset, 선택된 항목은 눌린 표면으로 표현합니다. CommandDialog로 기존 Dialog와 조합할 수 있습니다.",
    importCode:
      '"use client";\n\nimport * as React from "react";\nimport { Command, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem, CommandShortcut } from "@/components/ui/command";',
    usageCode:
      'export default function Example() {\n    const text = {\n        "city": "도시 검색",\n        "empty": "일치하는 도시가 없습니다.",\n        "commandPrompt": "도시를 선택하세요."\n    };\n    const cities = ["Busan", "London", "Seoul", "Tokyo"];\n    const [message, setMessage] = React.useState("");\n    return <div className="grid w-full max-w-sm gap-3"><Command><CommandInput placeholder={text.city} aria-label={text.city}/><CommandList><CommandEmpty>{text.empty}</CommandEmpty><CommandGroup heading={text.city}>{cities.map((city, index) => <CommandItem key={city} value={city} onSelect={() => setMessage(city)}>{city}<CommandShortcut>⌘{index + 1}</CommandShortcut></CommandItem>)}</CommandGroup></CommandList></Command><p role="status" className="text-sm text-[var(--muted-foreground)]">{message || text.commandPrompt}</p></div>;\n}',
    props: [
      {
        component: "Command",
        name: "shouldFilter",
        type: "boolean",
        defaultValue: "true",
        description: "cmdk의 내장 검색 필터를 사용할지 결정합니다.",
      },
      {
        component: "Command",
        name: "value / onValueChange",
        type: "string / (value: string) => void",
        description: "현재 활성 항목을 제어합니다.",
      },
      {
        component: "CommandInput",
        name: "value / onValueChange",
        type: "string / (value: string) => void",
        description: "검색어를 제어하거나 uncontrolled 입력으로 사용합니다.",
      },
      {
        component: "CommandItem",
        name: "value / onSelect",
        type: "string / (value: string) => void",
        description: "검색 값과 항목 선택 동작을 지정합니다.",
      },
      {
        component: "CommandItem",
        name: "disabled",
        type: "boolean",
        defaultValue: "false",
        description: "항목을 검색 결과에는 유지하면서 선택할 수 없게 합니다.",
      },
    ],
    accessibility: [
      "CommandInput에는 검색 목적을 설명하는 placeholder 또는 aria-label을 제공합니다.",
      "방향키로 활성 항목을 이동하고 Enter로 선택할 수 있으며, 포커스 표시를 제거하지 않습니다.",
      "검색 결과가 없을 때 CommandEmpty로 명시적인 빈 상태를 제공합니다.",
    ],
  },
  {
    slug: "context-menu",
    title: "Context Menu",
    category: "actions-overlays",
    summary: "포인터 위치에서 열리는 작업 메뉴와 체크·라디오·하위 메뉴.",
    description:
      "Base UI Context Menu의 포인터 anchoring과 키보드 탐색을 유지하면서 팝업을 floating 뉴모피즘 표면으로 표현합니다. 일반 항목, 체크·라디오 항목, 하위 메뉴와 destructive 상태를 조합할 수 있습니다.",
    importCode:
      '"use client";\n\nimport * as React from "react";\nimport { ContextMenu, ContextMenuTrigger, ContextMenuContent, ContextMenuGroup, ContextMenuLabel, ContextMenuItem, ContextMenuCheckboxItem, ContextMenuShortcut } from "@/components/ui/context-menu";',
    usageCode:
      'export default function Example() {\n    const text = {\n        "tools": "문서 도구",\n        "undo": "실행 취소",\n        "details": "세부 설정",\n        "contextMenuPrompt": "오른쪽 클릭하거나 대상에 초점을 맞춘 뒤 Shift+F10을 눌러 작업을 선택하세요."\n    };\n    const [message, setMessage] = React.useState("");\n    const [expanded, setExpanded] = React.useState(false);\n    return <div className="grid w-full max-w-sm gap-3"><ContextMenu><ContextMenuTrigger tabIndex={0} className="grid min-h-32 place-items-center rounded-[var(--neu-radius-surface)] border border-[color:var(--neu-edge)] bg-[var(--neu-surface)] p-5 text-center text-sm font-medium [box-shadow:var(--neu-shadow-inset)] focus-visible:ring-2 focus-visible:ring-[var(--ring)]">{text.tools}</ContextMenuTrigger><ContextMenuContent><ContextMenuGroup><ContextMenuLabel>{text.tools}</ContextMenuLabel><ContextMenuItem onClick={() => setMessage(text.undo)}>{text.undo}<ContextMenuShortcut>⌘Z</ContextMenuShortcut></ContextMenuItem><ContextMenuCheckboxItem checked={expanded} onCheckedChange={setExpanded}>{text.details}</ContextMenuCheckboxItem></ContextMenuGroup></ContextMenuContent></ContextMenu><p role="status" className="text-sm text-[var(--muted-foreground)]">{message || text.contextMenuPrompt}</p></div>;\n}',
    props: [
      {
        component: "ContextMenu",
        name: "open / onOpenChange",
        type: "boolean / (open: boolean) => void",
        description: "메뉴의 controlled 열림 상태를 관리합니다.",
      },
      {
        component: "ContextMenuContent",
        name: "side / align / sideOffset",
        type: '"top" | "right" | "bottom" | "left" | "inline-start" | "inline-end" / "start" | "center" | "end" / number | ((data) => number)',
        defaultValue: '"inline-end" / "start" / 4',
        description:
          "포인터 기준 위치와 간격(px)을 정합니다. 기본 방향은 dir 또는 DirectionProvider에 따라 LTR에서 오른쪽, RTL에서 왼쪽입니다. sideOffset 함수는 anchor·positioner의 width와 height, side, align을 받아 간격을 반환합니다.",
      },
      {
        component: "ContextMenuSubContent",
        name: "side / sideOffset",
        type: '"top" | "right" | "bottom" | "left" | "inline-start" | "inline-end" / number | ((data) => number)',
        defaultValue: '"inline-end" / 8',
        description:
          "하위 메뉴도 읽기 방향을 따라 열리며 side로 기본 방향을 바꿀 수 있습니다. sideOffset은 간격(px)이며, 함수는 anchor·positioner의 width와 height, side, align을 받아 간격을 반환합니다.",
      },
      {
        component: "ContextMenuItem",
        name: "disabled",
        type: "boolean",
        defaultValue: "false",
        description: "항목을 보이게 유지하면서 실행할 수 없게 합니다.",
      },
      {
        component: "ContextMenuCheckboxItem",
        name: "checked / onCheckedChange",
        type: "boolean / (checked: boolean) => void",
        description: "체크 가능한 메뉴 항목의 상태를 제어합니다.",
      },
      {
        component: "ContextMenuRadioGroup",
        name: "value / onValueChange",
        type: "any / (value: any, eventDetails) => void",
        description:
          "ContextMenuRadioItem.value와 일치하는 값을 사용하며, 변경 콜백은 값과 eventDetails를 받습니다.",
      },
    ],
    accessibility: [
      "ContextMenuTrigger 영역은 키보드와 포인터 사용자가 모두 이해할 수 있는 명확한 대상이어야 합니다.",
      "메뉴가 열리면 방향키로 항목을 이동하고 Enter 또는 Space로 실행하며 Escape로 닫을 수 있습니다.",
      "destructive 항목은 색상뿐 아니라 명확한 문구로 위험한 동작임을 전달합니다.",
    ],
  },
  {
    slug: "drawer",
    title: "Drawer",
    category: "actions-overlays",
    summary: "스와이프로 닫을 수 있는 하단·측면 작업 패널.",
    description:
      "Base UI Drawer의 swipe gesture와 포커스 관리를 사용합니다. Sheet가 고정된 작업 패널이라면 Drawer는 터치 환경에서 손가락으로 닫거나 방향을 바꿀 수 있는 임시 작업 표면에 적합합니다.",
    importCode:
      '"use client";\nimport {\n  Drawer,\n  DrawerClose,\n  DrawerContent,\n  DrawerDescription,\n  DrawerFooter,\n  DrawerHeader,\n  DrawerTitle,\n  DrawerTrigger,\n} from "@/components/ui/drawer";\nimport { Button } from "@/components/ui/button";',
    usageCode:
      'export default function Example() {\n  return <Drawer swipeDirection="down">\n    <DrawerTrigger render={<Button />}>빠른 설정</DrawerTrigger>\n    <DrawerContent>\n      <DrawerHeader>\n        <DrawerTitle>빠른 설정</DrawerTitle>\n        <DrawerDescription>화면을 떠나지 않고 자주 쓰는 옵션을 조절합니다.</DrawerDescription>\n      </DrawerHeader>\n      <div className="grid gap-3 px-5 py-4"><p>알림과 표시 옵션을 이 영역에 배치할 수 있습니다.</p></div>\n      <DrawerFooter><DrawerClose render={<Button variant="primary" />}>완료</DrawerClose></DrawerFooter>\n    </DrawerContent>\n  </Drawer>;\n}',
    props: [
      {
        component: "Drawer",
        name: "swipeDirection",
        type: '"down" | "up" | "left" | "right"',
        defaultValue: '"down"',
        description: "패널이 열리고 닫히는 방향과 swipe 방향을 지정합니다.",
      },
      {
        component: "Drawer",
        name: "open / onOpenChange",
        type: "boolean / (open: boolean) => void",
        description: "Drawer의 controlled 열림 상태를 관리합니다.",
      },
      {
        component: "Drawer",
        name: "snapPoints",
        type: "(number | string)[]",
        description:
          "세로 Drawer의 정지 높이입니다. 0~1 숫자는 뷰포트 높이 비율, 1보다 큰 숫자는 px로 해석합니다. 문자열은 '148px', '30rem'처럼 px/rem 단위를 사용합니다.",
      },
      {
        component: "DrawerTrigger",
        name: "render",
        type: "ReactElement",
        description: "기존 Button이나 다른 요소를 trigger로 합성합니다.",
      },
      {
        component: "DrawerContent",
        name: "className",
        type: "string | (state) => string",
        description: "기본 방향·gesture 동작을 유지하면서 패널 스타일을 확장합니다.",
      },
    ],
    accessibility: [
      "DrawerTitle과 DrawerDescription을 제공해 열린 패널의 목적을 스크린 리더에 전달합니다.",
      "모달 Drawer는 열린 동안 배경 콘텐츠와 포커스를 분리하고 Escape로 닫을 수 있어야 합니다.",
      "swipe gesture만 유일한 닫기 방법으로 사용하지 말고 DrawerClose 같은 명시적 컨트롤을 함께 제공합니다.",
    ],
  },
  {
    slug: "input-otp",
    title: "Input OTP",
    category: "forms-selection",
    summary: "한 개의 실제 입력과 여러 시각적 slot을 결합한 인증 코드 입력.",
    description:
      "input-otp의 포커스·붙여넣기·자동 이동 동작을 그대로 사용하고 각 slot만 뉴모피즘 표면으로 표현합니다. 화면에는 여러 칸이 보이지만 접근성 트리와 폼 값은 하나의 입력으로 유지됩니다.",
    importCode:
      '"use client";\n\nimport { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@/components/ui/input-otp";',
    usageCode:
      'export default function Example() {\n    const locale = "ko";\n    const otpCopy = {\n        "ko": "인증 코드",\n        "en": "Verification code",\n        "ja": "認証コード",\n        "zh": "验证码"\n    };\n    return <div className="grid gap-3"><InputOTP maxLength={6} aria-label={otpCopy[locale]}><InputOTPGroup><InputOTPSlot index={0}/><InputOTPSlot index={1}/><InputOTPSlot index={2}/></InputOTPGroup><InputOTPSeparator /><InputOTPGroup><InputOTPSlot index={3}/><InputOTPSlot index={4}/><InputOTPSlot index={5}/></InputOTPGroup></InputOTP></div>;\n}',
    props: [
      {
        component: "InputOTP",
        name: "maxLength",
        type: "number",
        required: true,
        description: "허용할 인증 코드 길이를 지정합니다.",
      },
      {
        component: "InputOTP",
        name: "value / defaultValue",
        type: "string",
        description: "controlled 또는 초기 uncontrolled 코드 값을 지정합니다.",
      },
      {
        component: "InputOTP",
        name: "onChange",
        type: "(value: string) => void",
        description: "전체 코드 값이 바뀔 때 호출됩니다.",
      },
      {
        component: "InputOTP",
        name: "containerClassName",
        type: "string",
        description: "slot 그룹을 감싸는 외부 컨테이너를 확장합니다.",
      },
      {
        component: "InputOTPSlot",
        name: "index",
        type: "number",
        required: true,
        description: "전체 코드에서 이 시각적 slot이 표시할 위치입니다.",
      },
    ],
    accessibility: [
      "InputOTP에 인증 코드의 목적을 설명하는 aria-label 또는 연결된 label을 제공합니다.",
      "여러 slot이 보여도 실제 입력은 하나이므로 문자마다 별도의 textbox role을 만들지 않습니다.",
      "붙여넣기와 키보드 입력을 막지 말고 오류 메시지는 별도의 설명 텍스트로 연결합니다.",
    ],
  },
  {
    slug: "carousel",
    title: "Carousel",
    category: "navigation-disclosure",
    summary: "터치·버튼·방향키로 이동하는 순차 콘텐츠 뷰.",
    description:
      "Embla Carousel의 스크롤 위치와 drag 동작을 그대로 사용하고 각 slide의 콘텐츠 표면만 뉴모피즘으로 구성합니다. 이전·다음 버튼은 현재 위치에 따라 자동으로 비활성화됩니다.",
    importCode:
      '"use client";\nimport {\n  Carousel,\n  CarouselContent,\n  CarouselItem,\n  CarouselNext,\n  CarouselPrevious,\n} from "@/components/ui/carousel";',
    usageCode:
      'export default function Example() {\n  return <Carousel aria-label="기능 둘러보기" className="w-full max-w-md px-12">\n    <CarouselContent>\n      {["대시보드", "설정", "분석"].map((item) => <CarouselItem key={item}><div className="p-2"><div className="grid h-40 place-items-center rounded-[var(--neu-radius-surface)] border border-[var(--neu-edge)] bg-[var(--neu-surface)] [box-shadow:var(--neu-shadow-raised-sm)]">{item}</div></div></CarouselItem>)}\n    </CarouselContent>\n    <CarouselPrevious label="이전 슬라이드" />\n    <CarouselNext label="다음 슬라이드" />\n  </Carousel>;\n}',
    props: [
      {
        component: "Carousel",
        name: "orientation",
        type: '"horizontal" | "vertical"',
        defaultValue: '"horizontal"',
        description: "스크롤 축과 방향키 동작을 지정합니다.",
      },
      {
        component: "Carousel",
        name: "opts",
        type: "EmblaOptionsType",
        description: "loop, align 등 Embla 옵션을 전달합니다.",
      },
      {
        component: "Carousel",
        name: "setApi",
        type: "(api: CarouselApi) => void",
        description: "외부에서 Embla API를 사용할 때 인스턴스를 전달받습니다.",
      },
      {
        component: "CarouselItem",
        name: "children",
        type: "ReactNode",
        description: "한 개 slide의 실제 콘텐츠를 배치합니다.",
      },
      {
        component: "CarouselPrevious / CarouselNext",
        name: "label",
        type: "string",
        description: "버튼의 접근 가능한 이름을 지역화합니다.",
      },
      {
        component: "CarouselPrevious / CarouselNext",
        name: "children",
        type: "ReactNode",
        description:
          "기본 방향 아이콘을 커스텀 아이콘이나 텍스트로 교체합니다. 접근 가능한 이름은 label 또는 aria-label로 지정합니다.",
      },
    ],
    accessibility: [
      "Carousel에 aria-label 또는 aria-labelledby로 영역의 목적을 지정합니다.",
      "각 slide는 group과 carousel slide 설명을 사용하고 이전·다음 버튼은 현재 위치에 따라 disabled 상태를 노출합니다. disabled로 버튼을 추가로 비활성화할 수 있지만 false로 이동 불가 상태를 해제할 수는 없습니다.",
      "가로 Carousel은 좌우 방향키, 세로 Carousel은 상하 방향키로 이동할 수 있습니다.",
    ],
  },
  {
    slug: "resizable",
    title: "Resizable",
    category: "navigation-disclosure",
    summary: "키보드와 포인터로 비율을 조절하는 분할 패널.",
    description:
      "react-resizable-panels의 크기 계산과 separator 접근성을 그대로 사용합니다. 뉴모피즘은 panel 경계와 handle의 표면만 담당하며 패널 상태 계산을 재구현하지 않습니다.",
    importCode:
      '"use client";\nimport {\n  ResizableHandle,\n  ResizablePanel,\n  ResizablePanelGroup,\n} from "@/components/ui/resizable";',
    usageCode:
      'export default function Example() {\n  return <div className="h-48 max-w-lg"><ResizablePanelGroup orientation="horizontal">\n    <ResizablePanel defaultSize="40%" minSize="25%"><div className="grid h-full place-items-center p-4">목록</div></ResizablePanel>\n    <ResizableHandle withHandle />\n    <ResizablePanel defaultSize="60%" minSize="30%"><div className="grid h-full place-items-center p-4">세부 정보</div></ResizablePanel>\n  </ResizablePanelGroup></div>;\n}',
    props: [
      {
        component: "ResizablePanelGroup",
        name: "orientation",
        type: '"horizontal" | "vertical"',
        defaultValue: '"horizontal"',
        description: "패널 분할 방향을 지정합니다.",
      },
      {
        component: "ResizablePanel",
        name: "defaultSize",
        type: "number | string",
        description: "초기 패널 크기를 지정합니다.",
      },
      {
        component: "ResizablePanel",
        name: "minSize / maxSize",
        type: "number | string",
        description: "패널이 줄거나 늘어날 수 있는 범위를 제한합니다.",
      },
      {
        component: "ResizableHandle",
        name: "withHandle",
        type: "boolean",
        defaultValue: "false",
        description: "children이 없을 때 separator 중앙에 기본 grip을 표시합니다.",
      },
      {
        component: "ResizableHandle",
        name: "children",
        type: "ReactNode",
        description:
          "기본 grip을 사용자 아이콘이나 텍스트로 대체합니다. 장식용 콘텐츠에는 aria-hidden을 지정하고 접근 가능한 이름은 handle에 지정합니다.",
      },
      {
        component: "ResizableHandle",
        name: "disabled",
        type: "boolean",
        defaultValue: "false",
        description: "separator를 표시하되 크기 조절을 비활성화합니다.",
      },
    ],
    accessibility: [
      "ResizableHandle은 separator 의미와 현재 크기 값을 라이브러리에서 노출하므로 별도 가짜 slider를 만들지 않습니다.",
      "키보드 사용자는 separator에 포커스한 뒤 방향키로 패널 크기를 조절할 수 있어야 합니다.",
      "handle의 시각적 grip은 aria-hidden으로 두고 조작 의미는 separator 자체가 담당합니다.",
    ],
  },
  {
    slug: "sidebar",
    title: "Sidebar",
    category: "navigation-disclosure",
    summary: "데스크톱 축소와 모바일 Sheet를 함께 제공하는 애플리케이션 내비게이션.",
    description:
      "SidebarProvider가 desktop·mobile 상태를 관리하고, 해당 콘텐츠(모바일 Sheet 포함)에 포커스가 있을 때 Ctrl/Cmd+B로 사이드바를 전환합니다. 데스크톱에서는 offcanvas 또는 icon 크기로 접고, 모바일에서는 기존 Sheet를 재사용합니다. 메뉴·툴팁·포커스 상태는 기존 뉴모피즘 토큰을 그대로 사용합니다.",
    importCode:
      '"use client";\n\nimport { Sidebar, SidebarProvider, SidebarTrigger, SidebarInset, SidebarHeader, SidebarContent, SidebarGroup, SidebarGroupLabel, SidebarGroupContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton } from "@/components/ui/sidebar";',
    usageCode:
      'export default function Example() {\n    const text = {\n        "close": "닫기"\n    };\n    const sidebar = {\n        "workspace": "워크스페이스",\n        "navigation": "탐색",\n        "overview": "개요",\n        "settings": "설정",\n        "toggle": "사이드바 전환",\n        "body": "현재 프로젝트의 주요 정보를 확인합니다."\n    };\n    return <SidebarProvider className="h-56 w-full max-w-lg overflow-hidden rounded-[var(--neu-radius-surface)] border border-[color:var(--neu-edge)] [box-shadow:var(--neu-shadow-inset)]"><Sidebar collapsible="icon" mobileTitle={sidebar.workspace} mobileDescription={sidebar.navigation} closeLabel={text.close}><SidebarHeader><strong className="truncate text-sm">{sidebar.workspace}</strong></SidebarHeader><SidebarContent><SidebarGroup><SidebarGroupLabel>{sidebar.navigation}</SidebarGroupLabel><SidebarGroupContent><SidebarMenu><SidebarMenuItem><SidebarMenuButton isActive tooltip={sidebar.overview}><svg aria-hidden="true" className="size-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m3 10 9-7 9 7v10H3Z"/><path d="M9 20v-7h6v7"/></svg><span>{sidebar.overview}</span></SidebarMenuButton></SidebarMenuItem><SidebarMenuItem><SidebarMenuButton tooltip={sidebar.settings}><svg aria-hidden="true" className="size-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M9 3h6l1 3 3 1 2 5-2 5-3 1-1 3H9l-1-3-3-1-2-5 2-5 3-1Z"/><circle cx="12" cy="12" r="3"/></svg><span>{sidebar.settings}</span></SidebarMenuButton></SidebarMenuItem></SidebarMenu></SidebarGroupContent></SidebarGroup></SidebarContent></Sidebar><SidebarInset render={<div />}><header className="flex items-center gap-2 border-b border-[var(--border)] p-2"><SidebarTrigger label={sidebar.toggle}/><strong className="text-sm">{sidebar.overview}</strong></header><div className="p-4 text-sm text-[var(--muted-foreground)]">{sidebar.body}</div></SidebarInset></SidebarProvider>;\n}',
    props: [
      {
        component: "SidebarProvider",
        name: "defaultOpen / open / onOpenChange",
        type: "boolean / controlled state",
        description: "데스크톱 사이드바의 초기 또는 controlled 열림 상태를 관리합니다.",
      },
      {
        component: "Sidebar",
        name: "collapsible",
        type: '"offcanvas" | "icon" | "none"',
        defaultValue: '"offcanvas"',
        description:
          "데스크톱에서 offcanvas는 접으면 숨기고 icon은 아이콘 너비를 유지합니다. none은 전체 너비와 메뉴 문구를 유지합니다.",
      },
      {
        component: "Sidebar",
        name: "side / variant",
        type: '"left" | "right" / "sidebar" | "floating" | "inset"',
        description: "배치 방향과 표면 표현을 선택합니다.",
      },
      {
        component: "SidebarTrigger",
        name: "label",
        type: "string",
        defaultValue: '"Toggle sidebar"',
        description: "접기·펼치기 버튼의 접근 가능한 이름을 지역화합니다.",
      },
      {
        component: "SidebarMenuButton / SidebarMenuLink",
        name: "isActive / tooltip",
        type: "boolean / string",
        description: "현재 위치의 inset 상태와 icon-collapse 툴팁을 제공합니다.",
      },
      {
        component: "SidebarInset",
        name: "render",
        type: "ReactElement | function",
        defaultValue: "<main>",
        description:
          "기본 main은 페이지의 주 콘텐츠 영역입니다. 다른 main 안에 포함하는 예제에서는 render={<div />}를 사용합니다.",
      },
    ],
    accessibility: [
      "내비게이션 링크에는 실제 목적지와 읽을 수 있는 이름을 제공하고 현재 위치에는 isActive를 사용합니다.",
      "icon 크기로 접힌 항목도 접근 가능한 이름을 유지하며 tooltip은 보조 설명일 뿐 유일한 이름이 아닙니다.",
      "모바일 Sidebar는 modal Sheet로 동작하고 Escape로 닫힙니다. Ctrl 또는 Command+B는 해당 Provider의 콘텐츠(모바일 Sheet 포함)에 포커스가 있을 때만 동작하며, 입력 영역·조합 입력·이미 처리된 키 이벤트는 그대로 둡니다.",
    ],
  },
  {
    slug: "image-card",
    title: "Image Card",
    category: "data-feedback",
    summary: "이미지와 설명을 하나의 raised surface로 묶는 콘텐츠 카드.",
    description:
      "표준 img와 figure/figcaption 의미를 유지하면서 이미지와 설명을 뉴모피즘 surface로 묶습니다. 이미지 로딩·최적화는 애플리케이션이나 프레임워크가 소유하고, 이 컴포넌트는 콘텐츠 구조와 표면만 제공합니다.",
    importCode: '"use client";\n\nimport { ImageCard } from "@/components/ui/image-card";',
    usageCode:
      "export default function Example() {\n    const image = {\n        \"alt\": \"부드러운 파란 그라데이션의 워크스페이스 표지\",\n        \"caption\": \"디자인 시스템 워크스페이스 · 12 components\"\n    };\n    const previewImage = \"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 4 3'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' x2='1'%3E%3Cstop stop-color='%23dbeafe'/%3E%3Cstop offset='1' stop-color='%23bfdbfe'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='4' height='3' fill='url(%23g)'/%3E%3C/svg%3E\";\n    return <ImageCard src={previewImage} alt={image.alt} caption={image.caption} className=\"max-w-xs\"/>;\n}",
    props: [
      {
        component: "ImageCard",
        name: "src",
        type: "string",
        required: true,
        description: "표시할 이미지 URL입니다.",
      },
      {
        component: "ImageCard",
        name: "alt",
        type: "string",
        required: true,
        description: "이미지의 목적을 설명하는 대체 텍스트입니다.",
      },
      {
        component: "ImageCard",
        name: "caption",
        type: "ReactNode",
        description: "선택적인 figcaption 콘텐츠입니다.",
      },
      {
        component: "ImageCard",
        name: "imageClassName",
        type: "string",
        description: "기본 aspect와 object-fit 스타일을 확장합니다.",
      },
      {
        component: "ImageCard",
        name: "figure props",
        type: 'React.ComponentProps<"figure">',
        description:
          "figure에 표준 HTML 속성을 전달합니다. children은 이미지 뒤, caption 앞에 표시합니다.",
      },
    ],
    accessibility: [
      "정보를 전달하는 이미지에는 내용을 설명하는 alt를 제공하고 장식 이미지는 빈 alt를 사용합니다.",
      "caption은 이미지와 관련된 설명에 사용하고 별개의 조작 버튼이나 내비게이션을 대신하지 않습니다.",
      "이미지 최적화 컴포넌트가 필요한 프레임워크에서는 source를 직접 수정해 해당 이미지 컴포넌트로 교체할 수 있습니다.",
    ],
  },
  {
    slug: "marquee",
    title: "Marquee",
    category: "data-feedback",
    summary: "일시 정지와 reduced-motion을 지원하는 반복 정보 스트립.",
    description:
      "동일한 항목을 두 번 배치해 연속 흐름을 만들되 두 번째 복사본은 aria-hidden으로 제거합니다. 사용자는 Pause/Resume 버튼으로 움직임을 멈출 수 있고 prefers-reduced-motion에서는 애니메이션이 자동으로 정지됩니다.",
    importCode: '"use client";\n\nimport { Marquee } from "@/components/ui/marquee";',
    usageCode:
      'export default function Example() {\n    const marquee = {\n        "items": [\n            "접근성",\n            "Base UI",\n            "React 19",\n            "Tailwind 4"\n        ],\n        "label": "지원 기술",\n        "pause": "애니메이션 일시 정지",\n        "resume": "애니메이션 다시 시작"\n    };\n    return <Marquee items={marquee.items} label={marquee.label} pauseLabel={marquee.pause} resumeLabel={marquee.resume} duration={18}/>;\n}',
    props: [
      {
        component: "Marquee",
        name: "items",
        type: "readonly ReactNode[]",
        required: true,
        description: "순환해서 보여줄 항목 목록입니다.",
      },
      {
        component: "Marquee",
        name: "duration",
        type: "number",
        defaultValue: "24",
        description: "한 주기의 애니메이션 시간을 초 단위로 지정합니다.",
      },
      {
        component: "Marquee",
        name: "defaultPaused",
        type: "boolean",
        defaultValue: "false",
        description: "처음부터 정지된 상태로 시작할지 지정합니다.",
      },
      {
        component: "Marquee",
        name: "label",
        type: "string",
        defaultValue: '"Scrolling content"',
        description: "반복 정보 영역의 접근 가능한 이름입니다.",
      },
      {
        component: "Marquee",
        name: "pauseLabel / resumeLabel",
        type: "string",
        description: "동작 제어 버튼의 접근 가능한 이름을 지역화합니다.",
      },
    ],
    accessibility: [
      "두 번째 시각적 복사본은 aria-hidden으로 제외해 스크린 리더가 같은 항목을 두 번 읽지 않게 합니다.",
      "모션이 활성화되어 있을 때 일시 정지/재개 버튼을 제공합니다. 버튼의 aria-label은 다음에 실행할 동작에 따라 pauseLabel 또는 resumeLabel로 바뀝니다.",
      "prefers-reduced-motion에서는 첫 번째 항목 집합을 줄바꿈해 모두 표시하며, 애니메이션을 멈추고 복사본과 모션 제어 버튼을 숨깁니다.",
    ],
  },
] as const satisfies readonly ComponentDoc[];

const componentDocsBySlug = new Map<string, ComponentDoc>(
  componentDocs.map((component) => [component.slug, component] as const),
);

export const componentDocGroups = componentDocCategories.map((category) => ({
  category,
  items: componentDocs.filter((component) => component.category === category.id),
}));

export function getComponentDoc(slug: string): ComponentDoc | undefined {
  return componentDocsBySlug.get(slug);
}
