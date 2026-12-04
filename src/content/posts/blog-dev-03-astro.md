---
title: "[블로그 제작일지 | 03] Astro로 블로그의 기본 구조 만들기"
description: "티스토리 블로그를 운영하면서 느꼈던 아쉬움과 깃허브 블로그를 직접 제작하게 된 이유, 개발 과정을 정리합니다."
date: 2026-12-04
publishedAt: "2026-12-04T09:48:00+09:00"
category: "coding"
series: "blog-development"
seriesOrder: 3
tags:
  - "바이브 코딩"
  - "Astro"
  - "Markdown"
  - "JavaScript"
  - "서비스 개발"
draft: false
---
<br />
<br />
기술 스택과 개발 환경을 결정한 뒤에는 Astro를 기반으로 블로그를 구현하기 시작했다.

기존에는 HTML과 CSS를 사용해 개별 화면을 구현하는 작업에 익숙했지만, 블로그를 개발하기 위해서는 여러 페이지와 콘텐츠를 하나의 프로젝트 안에서 관리할 수 있는 구조가 필요했다.

AI를 활용하면 필요한 코드를 직접 작성하지 않고도 프로젝트를 구성할 수 있다. 하지만 각각의 파일이 어떤 역할을 하고 서로 어떻게 연결되는지 모르면 기능을 추가하거나 오류가 발생했을 때 대응하기 어렵다.

이번 글에서는 실제 블로그 프로젝트를 구성하는 파일과 디렉터리, 페이지 생성 방식, 콘텐츠 관리 구조를 정리했다.

## 1. Astro 프로젝트의 디렉터리 구조

웹사이트를 개발하다 보면 페이지, 스타일, 이미지, 설정 파일 등 다양한 종류의 파일이 필요하다.

이러한 파일을 역할에 따라 구분해서 관리하면 새로운 기능을 추가하거나 기존 코드를 수정할 때 작업 범위를 파악하기 쉬워진다.

현재 블로그 프로젝트의 주요 구조를 간략하게 정리하면 다음과 같다.

```text
personal-tech-blog/
│
├── .github/
│   └── workflows/
│
├── public/
│
├── src/
│   ├── components/
│   ├── content/
│   │   ├── posts/
│   │   └── projects/
│   ├── layouts/
│   ├── lib/
│   ├── pages/
│   └── content.config.ts
│
├── astro.config.mjs
├── package.json
└── package-lock.json
```

위 구조는 개발 과정에서 정보 구조와 콘텐츠 관리 방식을 개선한 현재 프로젝트를 기준으로 주요 파일과 디렉터리만 표시한 것이다.

| 파일 및 디렉터리 | 역할 |
| --- | --- |
| `.github/workflows/` | GitHub Actions를 이용한 빌드 및 배포 자동화 |
| `public/` | 폰트, 이미지, 인증 파일 등 정적 리소스 관리 |
| `src/components/` | 여러 화면에서 사용하는 UI 컴포넌트 |
| `src/content/` | Markdown으로 작성한 게시글 및 프로젝트 콘텐츠 |
| `src/layouts/` | 페이지의 공통 레이아웃 |
| `src/lib/` | 데이터 조회, 정렬, URL 처리 등 공통 기능 |
| `src/pages/` | 실제 웹사이트의 페이지와 URL 생성 |
| `src/content.config.ts` | 콘텐츠 컬렉션과 데이터 스키마 정의 |
| `astro.config.mjs` | Astro 프로젝트의 주요 설정 |
| `package.json` | 프로젝트 정보, 의존성, 실행 명령어 관리 |
| `package-lock.json` | 설치된 패키지의 버전 및 의존성 기록 |

디렉터리를 구분하는 이유는 단순히 파일을 보기 좋게 정리하기 위해서만은 아니다.

게시글의 내용과 화면 디자인, 데이터 처리 로직을 분리하면 각 영역을 독립적으로 수정할 수 있다.

예를 들어 전체 게시글의 본문 디자인을 변경하고 싶다면 공통 레이아웃이나 관련 컴포넌트를 수정하면 된다.

반대로 게시글의 내용만 수정하고 싶다면 해당 Markdown 파일을 변경하면 된다.

콘텐츠가 많아질수록 이러한 구조가 유지보수에 도움이 된다.

## 2. Astro 파일과 페이지 생성 방식

### Astro 컴포넌트

Astro에서는 `.astro` 확장자를 사용하는 파일로 페이지와 컴포넌트를 작성할 수 있다.

Astro 파일은 기본적으로 다음과 같은 형태로 구성된다.

```astro
---
const title = "통 속의 뇌";
---

<h1>{title}</h1>
<p>배우고, 만들고, 기록합니다.</p>

<style>
  h1 {
    font-weight: 600;
  }
</style>
```

파일 상단의 `---` 사이에는 JavaScript 또는 TypeScript 코드를 작성할 수 있다.

필요한 데이터를 불러오거나 변수를 선언하고, 다른 컴포넌트를 가져오는 등의 작업을 처리하는 영역이다.

그 아래에는 실제 화면에 표시되는 HTML과 Astro 템플릿을 작성한다.

`{title}`처럼 중괄호를 사용하면 JavaScript에서 선언한 값을 HTML에 삽입할 수 있다.

`<style>` 영역에서는 해당 컴포넌트에 필요한 CSS를 작성할 수 있다.

Astro의 컴포넌트 스타일은 기본적으로 해당 컴포넌트의 범위에 적용된다. 다른 컴포넌트에서 동일한 태그나 클래스명을 사용하더라도 불필요한 스타일 충돌을 줄일 수 있다.

### 빌드 시점과 브라우저 실행 시점

Astro 파일을 이해할 때 중요한 것은 모든 JavaScript 코드가 브라우저에서 실행되는 것은 아니라는 점이다.

현재 블로그처럼 정적 사이트로 구성한 경우, 파일 상단의 `---` 영역에 작성한 코드는 페이지를 빌드하는 과정에서 실행된다.

예를 들어 다음과 같은 코드가 있다고 가정하자.

```astro
---
const posts = ["게시글 A", "게시글 B", "게시글 C"];
---

<ul>
  {posts.map((post) => <li>{post}</li>)}
</ul>
```

Astro는 빌드 과정에서 배열의 각 항목을 HTML로 변환한다.

```html
<ul>
  <li>게시글 A</li>
  <li>게시글 B</li>
  <li>게시글 C</li>
</ul>
```

사용자의 브라우저에는 이미 생성된 HTML을 제공할 수 있다.

반면 모바일 메뉴를 열거나 닫는 기능처럼 사용자의 행동에 따라 실행되어야 하는 JavaScript는 브라우저에서 동작하도록 구현해야 한다.

| 구분 | 빌드 시점 | 브라우저 실행 시점 |
| --- | --- | --- |
| 실행 환경 | 개발 및 빌드 환경 | 사용자 브라우저 |
| 주요 역할 | 데이터 처리 및 HTML 생성 | 사용자 인터랙션 처리 |
| 블로그 적용 사례 | 게시글 조회, 정렬, 페이지 생성 | 모바일 메뉴 열기 및 닫기 |
| 실행 시점 | 정적 페이지 생성 과정 | 페이지 접근 이후 |

이러한 구조를 활용하면 콘텐츠를 제공하는 데 불필요한 클라이언트 측 JavaScript를 줄이면서도 필요한 인터랙션은 구현할 수 있다.

## 3. 파일 기반 라우팅(File-based Routing)

라우팅은 사용자가 특정 URL에 접속했을 때 어떤 페이지를 제공할 것인지 결정하는 방식이다.

Astro에서는 기본적으로 파일과 디렉터리 구조를 기반으로 페이지의 URL을 생성한다.

현재 블로그의 주요 페이지 구조를 간략하게 정리하면 다음과 같다.

```text
src/pages/
├── index.astro
├── posts/
│   ├── index.astro
│   └── [slug].astro
├── knowledge/
│   ├── index.astro
│   └── [slug].astro
└── projects/
    ├── index.astro
    └── [slug].astro
```

각 파일은 다음과 같은 페이지에 대응한다.

| 파일 경로 | 사이트 내부 URL | 역할 |
| --- | --- | --- |
| `pages/index.astro` | `/` | 홈 |
| `pages/posts/index.astro` | `/posts/` | 전체 게시글 목록 |
| `pages/posts/[slug].astro` | `/posts/{slug}/` | 개별 게시글 |
| `pages/knowledge/index.astro` | `/knowledge/` | Knowledge Overview |
| `pages/knowledge/[slug].astro` | `/knowledge/{slug}/` | Knowledge 하위 카테고리 |
| `pages/projects/index.astro` | `/projects/` | 프로젝트 목록 |
| `pages/projects/[slug].astro` | `/projects/{slug}/` | 개별 프로젝트 |

실제 블로그는 GitHub Pages의 `/vat.exe/` 하위 경로에 배포되어 있으므로 공개 URL에는 해당 경로가 추가된다.

```text
https://isnt-that-gxxd.github.io/vat.exe/
https://isnt-that-gxxd.github.io/vat.exe/posts/
https://isnt-that-gxxd.github.io/vat.exe/knowledge/
https://isnt-that-gxxd.github.io/vat.exe/projects/
```

### 정적 라우팅(Static Routing)

URL이 특정 파일에 고정되어 있는 방식이다.

예를 들어 홈 화면은 `src/pages/index.astro` 파일로 구현하고, 전체 게시글 목록은 `src/pages/posts/index.astro` 파일로 구현한다.

각 페이지의 URL은 파일과 디렉터리 구조에 따라 결정된다.

### 동적 라우팅(Dynamic Routing)

블로그의 게시글은 운영하면서 계속 추가된다.

게시글이 하나 추가될 때마다 개별 `.astro` 파일을 만들어야 한다면 콘텐츠를 관리하기 어려워진다.

이를 해결하기 위해 동적 라우팅을 활용할 수 있다.

```text
src/pages/posts/[slug].astro
```

파일명의 `[slug]`는 URL에서 달라질 수 있는 경로 매개변수다.

하나의 페이지 파일을 기반으로 여러 게시글의 상세 페이지를 생성할 수 있다.

```text
/posts/ai-generative-ai-llm-basics/
/posts/ai-context-engineering/
/posts/blog-dev-01-requirements/
/posts/blog-dev-02-environment/
```

각 게시글은 서로 다른 URL을 가지지만 기본적인 화면 구조는 동일한 페이지 파일과 컴포넌트를 사용한다.

여기서 동적 라우팅과 동적 웹사이트를 구분할 필요가 있다.

Astro에서 동적 라우팅을 사용한다고 해서 반드시 사용자의 요청마다 서버에서 페이지를 생성하는 것은 아니다.

정적 사이트에서도 동적 라우팅을 이용해 빌드 시점에 여러 URL에 해당하는 HTML 파일을 미리 생성할 수 있다.

## 4. 공통 레이아웃과 UI 컴포넌트

블로그에는 홈, 게시글 목록, 게시글 상세 페이지 등 여러 화면이 존재한다.

각 화면에서 제공하는 콘텐츠는 다르지만 헤더, 내비게이션, 푸터 등 공통으로 사용되는 요소가 있다.

이를 모든 페이지에 개별적으로 작성하면 동일한 코드를 반복해서 관리해야 한다.

이번 프로젝트에서는 레이아웃과 컴포넌트를 활용해 공통 UI를 분리했다.

### Layout

레이아웃은 여러 페이지에서 사용하는 공통적인 화면 구조를 정의하는 역할을 한다.

현재 블로그에서는 `DocumentationLayout.astro` 파일을 공통 레이아웃으로 사용한다.

공통 레이아웃에서 관리하는 주요 요소는 다음과 같다.

- HTML 문서의 기본 구조
- 페이지 제목과 메타데이터
- 공통 폰트 및 스타일
- 상단 헤더와 내비게이션
- 모바일 내비게이션
- 페이지별 콘텐츠가 들어가는 영역
- 푸터

Astro에서는 `<slot />`을 이용해 레이아웃 내부에 페이지별 콘텐츠를 전달할 수 있다.

다음은 작동 방식을 설명하기 위해 단순화한 예시 코드다.

```astro
---
const { title } = Astro.props;
---

<!DOCTYPE html>
<html lang="ko">
  <head>
    <meta charset="UTF-8" />
    <title>{title}</title>
  </head>

  <body>
    <header>공통 헤더</header>

    <main>
      <slot />
    </main>

    <footer>공통 푸터</footer>
  </body>
</html>
```

개별 페이지에서는 위 레이아웃을 다음과 같이 사용할 수 있다.

```astro
---
import Layout from "../layouts/DocumentationLayout.astro";
---

<Layout title="블로그 홈">
  <h1>배우고, 만들고, 기록합니다.</h1>
  <p>AI, 개발과 디자인에 대한 기록.</p>
</Layout>
```

`<Layout>` 내부에 작성한 콘텐츠가 레이아웃의 `<slot />` 위치에 삽입된다.

```text
DocumentationLayout
│
├── Header
│
├── Slot
│   └── 페이지별 콘텐츠
│
└── Footer
```

이러한 구조를 사용하면 모든 페이지에서 동일한 헤더와 푸터를 유지하면서 각 페이지에 필요한 콘텐츠만 변경할 수 있다.

### Component

컴포넌트는 화면을 구성하는 요소를 독립적인 단위로 분리한 것이다.

현재 블로그에서 사용하는 주요 컴포넌트는 다음과 같다.

| 컴포넌트 | 역할 |
| --- | --- |
| `PostList.astro` | 게시글 목록 표시 |
| `KnowledgeArticle.astro` | Knowledge 게시글 상세 화면 구성 |
| `KnowledgeSidebar.astro` | 시리즈 및 게시글 탐색 |
| `KnowledgeDropdown.astro` | Knowledge 하위 메뉴 표시 |
| `DocumentToc.astro` | 게시글 목차 표시 |
| `DocumentFrame.astro` | 문서 화면의 공통 구조 구성 |
| `DocumentationArticle.astro` | 게시글 본문 및 관련 UI 구성 |

레이아웃과 컴포넌트는 화면 구조를 재사용한다는 공통점이 있지만 담당하는 범위가 다르다.

레이아웃은 일반적으로 페이지 전체의 공통 구조를 담당하고, 컴포넌트는 특정 UI나 기능을 담당한다.

### Props를 이용한 데이터 전달

컴포넌트를 여러 화면에서 재사용하기 위해서는 화면마다 다른 데이터를 전달할 수 있어야 한다.

Astro에서는 Props(Properties)를 통해 부모 컴포넌트나 페이지에서 필요한 데이터를 전달할 수 있다.

```astro
---
const { title, description, href } = Astro.props;
---

<article>
  <a href={href}>
    <h2>{title}</h2>
    <p>{description}</p>
  </a>
</article>
```

위 코드는 게시글 카드 컴포넌트의 구조를 설명하기 위한 예시다.

다른 페이지에서 이 컴포넌트를 사용하면서 각각 다른 값을 전달할 수 있다.

```astro
<PostCard
  title="Astro로 블로그 만들기"
  description="Astro 프로젝트의 기본 구조를 정리합니다."
  href="/vat.exe/posts/blog-dev-03-astro/"
/>
```

```astro
<PostCard
  title="GitHub Pages를 이용한 블로그 배포"
  description="정적 웹사이트의 배포 과정을 정리합니다."
  href="/vat.exe/posts/blog-dev-04-deploy/"
/>
```

동일한 컴포넌트에 서로 다른 데이터를 전달하면 화면의 디자인은 유지하면서 표시되는 콘텐츠를 변경할 수 있다.

UX/UI 디자인에서 사용하는 Figma 컴포넌트와 Component Properties를 떠올리면 이해하기 쉽다.

공통적인 UI 구조를 재사용하면서 필요한 속성을 변경한다는 점에서 비슷하다.

물론 Figma의 컴포넌트와 실제 코드의 컴포넌트가 완전히 동일한 것은 아니다. 코드에서는 데이터 처리와 조건부 렌더링, 사용자 인터랙션 등의 기능도 함께 구현할 수 있다.

## 5. Markdown과 Frontmatter를 이용한 콘텐츠 관리

이번 블로그에서는 게시글을 작성할 때 개별 HTML 파일을 만들지 않는다.

Markdown 파일에 게시글의 본문과 필요한 정보를 작성하면 Astro가 이를 읽어서 실제 웹페이지를 생성한다.

현재 게시글 파일은 다음 디렉터리에서 관리한다.

```text
src/content/posts/
```

### Markdown과 Frontmatter

Markdown 파일에는 본문 외에도 게시글의 제목, 설명, 작성일 등의 정보를 함께 기록할 수 있다.

파일 상단의 `---` 사이에 작성하는 이러한 데이터를 Frontmatter라고 한다.

현재 블로그에서 사용하는 게시글 파일은 다음과 같은 형태다.

```markdown
---
title: "Astro로 블로그의 기본 구조 만들기"
description: "Astro 프로젝트의 구조와 콘텐츠 관리 방식을 정리합니다."
date: 2026-12-04
publishedAt: "2026-12-04T09:48:00+09:00"
category: "coding"
series: "blog-development"
seriesOrder: 3
tags:
  - "Astro"
  - "Markdown"
draft: true
---

## Astro 프로젝트의 구조

여기에 게시글 본문을 작성한다.
```

파일 상단의 Frontmatter는 게시글을 관리하기 위한 데이터이고, 그 아래의 Markdown은 실제 독자에게 제공하는 본문이다.

Frontmatter에 작성한 데이터는 게시글 상세 페이지뿐 아니라 홈 화면, 게시글 목록, 카테고리, 시리즈 탐색 등 다양한 영역에서 활용할 수 있다.

| 데이터 | 활용 영역 |
| --- | --- |
| `title` | 게시글 제목, 목록, 페이지 제목 |
| `description` | 게시글 설명 및 메타데이터 |
| `date` | 게시글 작성일 |
| `publishedAt` | 발행 시각 및 게시글 정렬 |
| `category` | 카테고리 분류 |
| `series` | 연관 게시글 그룹화 |
| `seriesOrder` | 시리즈 내부 순서 |
| `tags` | 게시글 관련 키워드 |
| `draft` | 게시글 공개 여부 |

이러한 구조를 사용하면 같은 데이터를 여러 페이지에서 개별적으로 작성할 필요가 없다.

게시글의 제목을 변경하면 해당 데이터를 참조하는 화면에서도 변경된 제목을 사용할 수 있다.

### Content Collection

Astro에서는 Content Collection을 이용해 여러 콘텐츠를 하나의 컬렉션으로 관리할 수 있다.

Markdown 파일의 개수가 적을 때는 개별 파일을 관리하는 것도 어렵지 않지만, 콘텐츠가 많아지면 데이터 형식을 일관되게 유지해야 한다.

예를 들어 게시글마다 다음과 같이 서로 다른 데이터를 사용하면 문제가 생길 수 있다.

```yaml
title: "게시글 A"
date: 2026-12-04
```

```yaml
name: "게시글 B"
created: 2026-12-04
```

사람이 읽으면 두 파일 모두 제목과 작성일을 의미한다는 것을 알 수 있지만, 프로그램에서는 `title`과 `name`이 서로 다른 데이터다.

게시글 목록에서 `title`을 가져오도록 구현했다면 두 번째 게시글에서는 원하는 데이터를 읽지 못할 수 있다.

이러한 문제를 줄이기 위해 데이터의 형식을 정의하는 스키마(Schema)를 사용한다.

현재 프로젝트에서는 `src/content.config.ts` 파일에서 콘텐츠 컬렉션과 스키마를 관리한다.

다음은 현재 코드의 핵심 개념을 설명하기 위해 일부 항목만 남긴 예시다.

```typescript
import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const knowledge = defineCollection({
  loader: glob({
    base: "./src/content/posts",
    pattern: "**/*.md",
  }),

  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { knowledge };
```

각 항목의 역할은 다음과 같다.

| 코드 | 역할 |
| --- | --- |
| `defineCollection()` | 콘텐츠 컬렉션 정의 |
| `loader` | 콘텐츠를 불러오는 방식 지정 |
| `glob()` | 지정한 경로에서 패턴에 맞는 파일 탐색 |
| `schema` | 데이터 구조와 유효성 검사 규칙 정의 |
| `z.string()` | 문자열 데이터 정의 |
| `z.coerce.date()` | 날짜 형식으로 변환 및 검사 |
| `z.boolean()` | true 또는 false 값 정의 |
| `default(false)` | 값이 없을 때 사용할 기본값 지정 |

필수 데이터가 누락되거나 잘못된 형식의 값이 입력된 경우 콘텐츠 처리 및 빌드 과정에서 오류를 확인할 수 있다.

현재 블로그에는 Knowledge와 Projects라는 두 개의 컬렉션이 존재한다.

구체적인 컬렉션 분리 이유와 카테고리, 시리즈, 태그 등의 데이터 설계는 정보 구조 개편에 관한 제작일지에서 별도로 정리할 예정이다.

## 6. 게시글 목록과 상세 페이지 생성

Markdown으로 작성한 게시글을 웹사이트에 표시하려면 콘텐츠를 불러오고, 필요한 데이터를 처리한 뒤 화면을 생성해야 한다.

### 게시글 데이터 불러오기

Astro에서는 `getCollection()`을 이용해 특정 컬렉션에 포함된 콘텐츠를 가져올 수 있다.

현재 프로젝트에서는 이러한 데이터 처리 기능을 `src/lib/posts.ts` 파일에서 관리한다.

전체 게시글 중 공개 상태인 게시글을 가져오는 기능은 다음과 같은 방식으로 동작한다.

```typescript
import { getCollection } from "astro:content";

export async function getPublishedPosts() {
  const entries = await getCollection("knowledge");

  return entries.filter(({ data }) => !data.draft);
}
```

위 코드는 실제 프로젝트의 공개 게시글 조회 로직에서 시리즈 순서 중복 검사 등 일부 기능을 제외한 것이다.

먼저 `getCollection("knowledge")`를 통해 게시글 데이터를 불러온다.

그다음 `filter()`를 이용해 `draft` 값이 true인 게시글을 제외한다.

```text
Knowledge Collection
│
├── 게시글 A : draft = false
├── 게시글 B : draft = false
├── 게시글 C : draft = true
└── 게시글 D : draft = false

          ↓ filter()

공개 게시글
│
├── 게시글 A
├── 게시글 B
└── 게시글 D
```

이를 통해 작성 중인 게시글을 공개 게시글 목록과 페이지 생성 대상에서 제외할 수 있다.

다만 `draft`는 콘텐츠 공개 여부를 관리하기 위한 값이지 보안 기능은 아니다.

공개 GitHub 저장소에 Markdown 파일을 커밋하면 블로그 화면에 표시되지 않더라도 저장소에서 파일을 읽을 수 있으므로, 민감한 정보를 초안 파일에 저장해서는 안 된다.

### 게시글 목록 생성

현재 홈 화면에서는 공개 게시글을 가져온 뒤 최신순으로 정렬하고 상위 3개의 게시글을 표시한다.

실제 홈 화면 코드에서는 다음과 같이 데이터를 준비한다.

```typescript
const publishedPosts = await getPublishedPosts();
const latestPosts = sortPostsByDate(publishedPosts).slice(0, 3);
```

각 함수와 메서드의 역할은 다음과 같다.

- `getPublishedPosts()` : 공개 게시글 조회
- `sortPostsByDate()` : 게시글 발행 시각을 기준으로 정렬
- `slice(0, 3)` : 정렬된 게시글 중 처음 3개 선택

준비한 데이터는 Astro 템플릿에서 `map()`을 이용해 화면에 표시할 수 있다.

```astro
{
  latestPosts.map((post) => (
    <article>
      <h3>{post.data.title}</h3>
      <p>{post.data.description}</p>
    </article>
  ))
}
```

위 코드는 실제 홈 화면의 게시글 표시 방식에서 링크, 날짜, 스타일 관련 요소를 제외한 예시다.

`map()`은 배열의 각 항목을 다른 형태로 변환하는 JavaScript 메서드다.

여기서는 게시글 데이터를 HTML 요소로 변환하는 데 사용한다.

게시글이 추가되더라도 홈 화면의 HTML을 직접 수정할 필요가 없다.

새로운 Markdown 파일을 추가하고 빌드하면 변경된 게시글 데이터에 따라 최신 게시글 목록이 다시 생성된다.

### 게시글 상세 페이지 생성

각 Markdown 게시글에 대응하는 상세 페이지는 다음 파일을 기반으로 생성한다.

```text
src/pages/posts/[slug].astro
```

Astro에서는 정적 사이트의 동적 경로를 생성하기 위해 `getStaticPaths()`를 사용할 수 있다.

현재 블로그의 게시글 상세 페이지 코드는 다음과 같다.

```astro
---
import KnowledgeArticle from "../../components/KnowledgeArticle.astro";
import {
  getPublishedPosts,
  getPostsWithNeighbors,
} from "../../lib/posts";

export async function getStaticPaths() {
  const posts = await getPublishedPosts();
  const postsWithNeighbors = getPostsWithNeighbors(posts);

  return postsWithNeighbors.map(({ post, previous, next }) => ({
    params: { slug: post.id },
    props: { post, previous, next },
  }));
}

const entry = Astro.props;
---

<KnowledgeArticle {...entry} />
```

코드의 작동 순서를 정리하면 다음과 같다.

1. `getPublishedPosts()`를 실행해 공개 게시글을 가져온다.
2. `getPostsWithNeighbors()`를 이용해 각 게시글과 이전 및 다음 게시글 데이터를 구성한다.
3. `map()`을 이용해 각 게시글의 URL과 페이지에 전달할 데이터를 정의한다.
4. `params.slug`에 게시글의 ID를 전달한다.
5. `props`에 현재 게시글과 이전 및 다음 게시글 데이터를 전달한다.
6. `KnowledgeArticle` 컴포넌트를 이용해 실제 상세 화면을 구성한다.

여기서 `getStaticPaths()`는 빌드 과정에서 생성해야 할 동적 경로를 Astro에 알려주는 역할을 한다.

게시글이 여러 개 존재하더라도 각각의 상세 화면을 위한 `.astro` 파일을 개별적으로 작성할 필요가 없다.

```text
Markdown 게시글
        ↓
Content Collection
        ↓
공개 게시글 조회
        ↓
getStaticPaths()
        ↓
게시글별 URL 및 데이터 생성
        ↓
KnowledgeArticle 컴포넌트
        ↓
게시글별 HTML 페이지 생성
```

이러한 방식으로 콘텐츠와 화면 구조를 분리하고, 하나의 페이지 구조를 여러 게시글에서 재사용할 수 있다.

## 7. 프로젝트 실행과 빌드 과정

프로젝트의 기본 구조를 구성한 뒤에는 실제로 웹사이트가 실행되는지 확인해야 한다.

현재 블로그의 `package.json` 파일에는 다음과 같은 실행 스크립트가 정의되어 있다.

```json
{
  "scripts": {
    "dev": "astro dev",
    "build": "astro build",
    "preview": "astro preview",
    "astro": "astro"
  }
}
```

각 스크립트는 npm을 통해 실행할 수 있다.

### 개발 서버 실행

```bash
npm run dev
```

개발 서버를 실행하면 로컬 환경에서 블로그 화면을 확인할 수 있다.

코드를 수정하거나 Markdown 콘텐츠를 변경하면서 화면과 기능에 어떻게 반영되는지 확인하는 데 사용한다.

개발 과정에서는 다음과 같은 항목을 확인했다.

- 홈 및 게시글 목록 표시
- 게시글 상세 페이지 접근
- 카테고리별 콘텐츠 표시
- 내비게이션과 페이지 이동
- Markdown 본문의 렌더링
- 데스크톱 및 모바일 화면
- 공통 레이아웃과 스타일 적용

### 프로젝트 빌드

```bash
npm run build
```

빌드는 개발한 코드와 콘텐츠를 실제 배포 가능한 형태로 변환하는 과정이다.

현재와 같은 Astro 정적 사이트에서는 기본적으로 빌드 결과물이 `dist/` 디렉터리에 생성된다.

주요 결과물의 구조를 단순화하면 다음과 같다.

```text
dist/
├── index.html
├── posts/
│   ├── index.html
│   └── ai-context-engineering/
│       └── index.html
├── knowledge/
├── projects/
├── _astro/
├── fonts/
├── sitemap.xml
└── robots.txt
```

위 구조는 빌드 결과의 형태를 설명하기 위한 예시이며 전체 파일을 표시한 것은 아니다.

빌드 과정에서는 다음과 같은 작업이 이루어진다.

```text
Astro 프로젝트 파일
Markdown 콘텐츠
CSS 및 JavaScript
정적 리소스
        ↓
     Astro Build
        ↓
콘텐츠 데이터 처리
정적 경로 생성
HTML 렌더링
리소스 처리
        ↓
      dist/
        ↓
    배포 가능
```

개발 환경에서는 정상적으로 보이더라도 빌드 과정에서 콘텐츠 스키마 오류, 잘못된 파일 참조 등의 문제가 발생할 수 있다.

따라서 로컬 화면을 확인하는 것과 별개로 실제 빌드가 성공하는지 검증해야 한다.

### 빌드 결과 확인

```bash
npm run preview
```

`preview`는 빌드한 결과물을 로컬 환경에서 확인하기 위한 명령어다.

`dev`가 개발 중인 프로젝트를 실행하는 방식이라면, `preview`는 이미 생성한 빌드 결과물을 확인하는 방식이다.

| 명령어 | 목적 |
| --- | --- |
| `npm run dev` | 개발 중인 프로젝트 실행 |
| `npm run build` | 배포 가능한 결과물 생성 |
| `npm run preview` | 빌드 결과물 실행 및 확인 |

개발 서버와 빌드 결과를 모두 정상적으로 확인하더라도 실제 호스팅 환경에서는 URL 경로나 배포 설정에 따라 다른 문제가 발생할 수 있다.

따라서 최종적으로는 실제 공개 URL에서도 화면과 기능이 정상적으로 동작하는지 확인해야 한다.

Astro 프로젝트의 구조를 이해하고 나면 블로그에서 특정 부분을 수정해야 할 때 어떤 파일이나 영역을 확인해야 하는지 파악하기 쉬워진다.

게시글을 수정할 때는 Markdown 파일을, 공통 UI를 수정할 때는 레이아웃과 컴포넌트를, 데이터 조회 및 정렬 방식을 수정할 때는 관련 로직을 확인하면 된다.

바이브 코딩을 활용하면서 모든 코드를 직접 작성할 필요는 없지만, 코드와 데이터가 어떤 구조로 연결되어 있는지 이해하는 것은 중요하다.

AI에게 수정 작업을 요청할 때도 변경해야 하는 영역과 유지해야 하는 영역을 구분할 수 있기 때문이다.

다음 제작일지에서는 이렇게 구성한 Astro 프로젝트를 GitHub Pages에 배포하고, GitHub Actions를 이용해 변경 사항을 실제 웹사이트에 반영하는 과정을 정리할 예정이다.

<br />
<br />
<br />

*본 자료는 학습 내용 이해를 돕기 위해 AI(예: ChatGPT, Gemini 등)의 요약 및 정리 기능을 활용하여 작성되었습니다.*