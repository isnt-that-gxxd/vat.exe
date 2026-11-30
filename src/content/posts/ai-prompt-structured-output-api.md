---
title: "[AI 기초 | 4강] Prompt부터 Structured Output, API까지"
description: "Prompt와 Instruction, System Prompt, Structured Output, JSON, API의 개념을 알아보고 LLM의 결과가 실제 UI와 서비스 기능으로 연결되는 과정을 정리합니다."
date: 2026-11-30
publishedAt: "2026-11-30T09:22:00+09:00"
category: "learn-ai"
series: ai-basics
seriesOrder: 4
tags:
  - "AI"
  - "LLM"
  - "Prompt"
  - "Structured Output"
  - "JSON"
  - "API"
draft: false
---

## 개요

앞선 강의에서 정리한 AI의 학습과 추론 과정이다.

```text
대규모 데이터
    ↓
Training
    ↓
학습된 LLM
    ↓
Prompt + Context
    ↓
Inference
    ↓
Output
```

학습된 LLM에 정보를 전달하는 방법과 프로그램이 LLM과 데이터를 주고받는 구조를 정리했다.

## Prompt와 Instruction

**Prompt는 모델에 전달하는 입력**이다.

단순한 질문 한 문장도 Prompt가 될 수 있다.

```text
버튼을 눌러도 로그인되지 않아.
원인을 찾아줘.
```

문제를 해결하는 데 필요한 정보를 함께 제공할 수도 있다.

```text
[목표]
Google 로그인 구현

[문제]
로그인 완료 후 메인 화면으로 이동하지 않음

[환경]
React

[오류]
콘솔에 XXX 오류 발생

[관련 코드]
...

[요청]
원인을 먼저 설명한 뒤 수정할 코드를 제시해줘.
```

Prompt에는 목표, 배경 정보, 코드, 데이터, 제약 조건 등 다양한 정보가 포함될 수 있다.

이 중 **모델에게 무엇을 해야 하는지 알려주는 지시**를 Instruction이라고 한다.

위 Prompt에서는 다음 부분이 Instruction에 해당한다.

```text
원인을 먼저 설명한 뒤 수정할 코드를 제시해줘.
```

따라서 Prompt와 Instruction을 완전히 같은 의미로 생각할 필요는 없다.

```text
Prompt
├─ 목표
├─ 배경 정보
├─ 문제 상황
├─ 코드
├─ 제약 조건
└─ Instruction
```

좋은 Prompt의 핵심은 무조건 길게 작성하는 것이 아니라 **현재 작업에 필요한 정보와 지시를 명확하게 제공하는 것**이다.

## System Prompt와 Context

실제 AI 서비스에서는 사용자가 작성한 Prompt만 모델에 전달되는 것은 아니다.

예를 들어 쇼핑몰 AI 상담원이 있다고 가정한다.

사용자는 다음과 같이 질문한다.

```text
이 신발 260 사이즈 남아있어요?
```

하지만 회사에서는 AI 상담원이 회사 정책과 관계없이 마음대로 답변하면 안 된다.

따라서 서비스 측에서 AI의 역할과 기본 행동 지침 등을 제공할 수 있다.

```text
당신은 ABC 쇼핑몰의 AI 상담원입니다.

- 항상 한국어 존댓말을 사용합니다.
- 회사 자료에 없는 정책을 만들어내지 않습니다.
- 재고를 추측하지 않습니다.
- 재고 질문을 받으면 재고 조회 기능을 사용합니다.
```

이처럼 **서비스 측에서 모델의 역할과 행동 지침 등을 제공하는 상위 지시**를 System Prompt라고 이해할 수 있다.

실제 추론에는 여러 정보가 함께 사용될 수 있다.

```text
현재 추론에 제공되는 Context
├─ System Prompt
│  └─ AI의 역할과 기본 지침
├─ User Prompt
│  └─ 사용자의 현재 질문
├─ 이전 대화
├─ RAG로 검색한 자료
└─ API로 가져온 데이터
```

이전 강의에서 배운 **Context Engineering**은 이 중 현재 작업에 어떤 정보가 필요한지 선택하고 구성하는 관점이다.

다만 System Prompt에 규칙을 적었다고 해서 LLM의 오류 가능성이 없어지는 것은 아니다.

예를 들어 환불 가능 기간처럼 정확성이 중요한 조건이라면 다음과 같이 역할을 나눌 수 있다.

```text
상품 수령일
    +
현재 날짜
    ↓
프로그램이 조건 계산
    ↓
환불 가능 / 불가능
    ↓
LLM
    ↓
결과를 자연어로 설명
```

즉 **LLM에게 규칙을 지시하는 것과 프로그램이 규칙을 기능적으로 강제하는 것은 다르다.**

## Structured Output과 JSON

LLM은 자연어로 답변할 수 있다.

예를 들어 사용자가 다음과 같이 질문했다고 가정한다.

```text
배송이 안 왔어요.
```

LLM은 다음과 같은 답변을 생성할 수 있다.

```text
현재 배송 상태를 확인해볼까요?
배송 조회를 통해 현재 위치를 확인할 수 있습니다.
```

사람은 이 문장을 바로 이해할 수 있다.

하지만 AI 상담 서비스에서 실제 배송 조회 버튼까지 제공하려면 프로그램이 다음 정보를 구분할 수 있어야 한다.

```text
사용자에게 보여줄 메시지

버튼에 표시할 글자

버튼을 눌렀을 때 실행할 기능
```

그래서 개발자가 LLM의 결과 구조를 미리 설계할 수 있다.

```json
{
  "message": "?",
  "buttonLabel": "?",
  "action": "?"
}
```

여기서 중요한 것은 **구조와 값의 차이**다.

개발자가 정한 것은 다음과 같은 항목이다.

```text
message
buttonLabel
action
```

사용자가 다음과 같이 질문하면

```text
배송이 안 왔어요.
```

LLM은 현재 질문과 Context를 바탕으로 추론하여 그 구조에 들어갈 값을 생성하거나 선택할 수 있다.

```json
{
  "message": "현재 배송 상태를 확인해볼까요?",
  "buttonLabel": "배송 조회",
  "action": "TRACK_ORDER"
}
```

즉 다음과 같이 이해하면 된다.

```text
message
→ 개발자가 만들어놓은 항목

"현재 배송 상태를 확인해볼까요?"
→ LLM이 생성한 값
```

다만 모든 값을 LLM이 자유롭게 만들도록 할 필요는 없다.

예를 들어 `action`은 실제 프로그램의 기능과 연결되므로 개발자가 허용 가능한 값을 제한할 수 있다.

| action | 기능 |
| --- | --- |
| `TRACK_ORDER` | 배송 조회 |
| `CANCEL_ORDER` | 주문 취소 |
| `CONTACT_AGENT` | 상담원 연결 |

LLM은 현재 상황에 맞는 값을 선택한다.

```text
"배송이 안 왔어요."
        ↓
     LLM 추론
        ↓
message
= "현재 배송 상태를 확인해볼까요?"

buttonLabel
= "배송 조회"

action
= "TRACK_ORDER"
```

이처럼 프로그램이 처리하기 쉽도록 일정한 구조로 결과를 받는 방식을 **Structured Output(구조화된 출력)**이라고 한다.

이때 자주 사용되는 데이터 표현 형식 중 하나가 **JSON(JavaScript Object Notation)**이다.

```json
{
  "message": "현재 배송 상태를 확인해볼까요?",
  "buttonLabel": "배송 조회",
  "action": "TRACK_ORDER"
}
```

현재 단계에서는 JSON 문법을 모두 외울 필요는 없다.

**이름과 값이 일정한 구조로 연결되어 있어 프로그램이 데이터를 구분해서 사용할 수 있다**는 점을 이해하면 된다.

### Structured Output에서 주의할 점

JSON 형식으로 출력하도록 요청하는 것과, 정해진 스키마에 맞는 결과를 보장하도록 API 기능을 사용하는 것은 다르다.

예를 들어 `action`에 허용되지 않은 값이 들어가면 프로그램이 잘못된 기능을 실행할 수 있다.

따라서 실제 서비스에서는 다음 사항을 확인해야 한다.

- 필요한 항목이 모두 존재하는가?
- 각 값의 데이터 타입이 올바른가?
- `action`이 허용된 값 중 하나인가?
- 해당 기능을 실행할 사용자 권한이 있는가?

Structured Output은 프로그램이 데이터를 처리하기 쉽게 만들어주지만, **결과의 내용이 사실인지 또는 특정 작업을 실행해도 안전한지까지 보장하지는 않는다.**

## LLM의 결과가 실제 UI가 되는 과정

Structured Output을 사용한다고 해서 LLM이 직접 버튼이나 화면을 만드는 것은 아니다.

LLM이 다음 데이터를 반환했다고 가정한다.

```json
{
  "message": "현재 배송 상태를 확인해볼까요?",
  "buttonLabel": "배송 조회",
  "action": "TRACK_ORDER"
}
```

프로그램은 각각의 값을 읽는다.

```text
message
    ↓
채팅 메시지에 표시

buttonLabel
    ↓
버튼의 글자로 표시

action
    ↓
해당 기능과 연결
```

Frontend가 미리 만들어놓은 UI에 이 데이터를 넣으면 사용자는 다음과 같은 화면을 볼 수 있다.

```text
┌────────────────────────────────┐
│                                │
│ 현재 배송 상태를 확인해볼까요? │
│                                │
│          [ 배송 조회 ]         │
│                                │
└────────────────────────────────┘
```

따라서 역할을 나누면 다음과 같다.

| 구성 요소 | 역할 |
| --- | --- |
| LLM | 어떤 메시지와 기능이 필요한지 결과 생성 |
| Frontend | 결과를 실제 화면으로 표시 |
| Backend | 필요한 서비스 기능 처리 |
| DB | 실제 데이터 저장 |

디자이너 관점에서는 Figma 컴포넌트에 데이터를 넣는 것과 비슷하게 생각할 수 있다.

```text
미리 만들어놓은 UI

AI Message Component

message = ?
buttonLabel = ?
action = ?

        ↑

LLM의 결과

message
= "현재 배송 상태를 확인해볼까요?"

buttonLabel
= "배송 조회"

action
= "TRACK_ORDER"
```

즉 **LLM이 UI를 직접 만드는 것이 아니라, LLM의 결과를 Frontend가 UI에 반영한다.**

여기서 중요한 것은 `action`이 실제 기능을 실행하도록 연결되어 있더라도, 사용자의 버튼 클릭이나 LLM의 출력만으로 중요한 작업을 무조건 실행해서는 안 된다는 점이다.

주문 취소나 결제처럼 중요한 기능은 Backend에서 사용자 인증, 권한 및 실행 조건을 확인해야 한다.

## API를 통해 LLM과 프로그램 연결하기

그렇다면 우리가 만든 프로그램은 외부의 LLM과 어떻게 요청과 결과를 주고받을까?

여기서 **API(Application Programming Interface)**가 등장한다.

API는 프로그램과 프로그램이 정해진 방식으로 기능을 호출하거나 데이터를 주고받을 수 있도록 제공하는 인터페이스다.

AI 상담원을 예로 들면 전체 흐름은 다음과 같다.

```text
사용자
"배송이 안 왔어요."
        ↓
Frontend
        ↓
회사 Backend
        ↓
AI API
        ↓
Model
        ↓
Inference
        ↓
Structured Output
        ↓
회사 Backend
        ↓
Frontend
        ↓
사용자
```

회사의 Backend는 AI API에 필요한 정보를 전달할 수 있다.

```text
System Prompt
    +
User Prompt
    +
필요한 Context
    +
원하는 Output 구조
    ↓
AI API
    ↓
Model
    ↓
Inference
```

여기서 **Model**은 Training을 통해 만들어진 학습된 시스템이다.

API와 Model은 같은 개념이 아니다.

| 구분 | 의미 |
| --- | --- |
| API | 프로그램이 정해진 방식으로 기능을 호출하고 데이터를 주고받는 인터페이스 |
| Model | 입력을 처리하고 결과를 생성하는 학습된 시스템 |

일반적인 AI API 사용은 LLM 자체를 구매하거나 요청할 때마다 다시 학습시키는 것과도 다르다.

```text
우리 서비스
    ↓
AI API
    ↓
AI 제공자가 운영하는 Model
    ↓
Inference
    ↓
결과
    ↓
우리 서비스
```

회사가 현재 재고나 주문 정보를 모델에 제공하더라도 일반적인 사용에서는 그 순간 모델이 다시 Training되는 것이 아니다.

필요한 데이터를 현재 추론에 사용할 정보로 제공하는 것이다.

### API 연결 시 주의할 점

실제 서비스에서는 AI API를 호출하기 위한 인증 정보인 **API Key**를 사용하기도 한다.

API Key는 외부에 노출되면 다른 사람이 무단으로 API를 호출해 비용을 발생시킬 수 있으므로 안전하게 관리해야 한다.

특히 웹서비스에서는 API Key를 브라우저에 전달되는 Frontend 코드에 직접 넣지 않고, 일반적으로 Backend의 안전한 환경에서 관리한다.

## Input, Output과 Token 비용

API를 이해할 때 자주 등장하는 용어가 **Input과 Output**이다.

**Input**은 모델에게 전달하는 입력이고, **Output**은 모델이 추론을 통해 생성한 결과다.

```text
Input

System Prompt
User Prompt
필요한 Context
RAG 검색 결과
API 조회 결과
...
        ↓
      Model
        ↓
    Inference
        ↓
Output

자연어
JSON
Structured Output
...
```

이 과정에서 이전 강의에서 배운 **Token**이 다시 등장한다.

Token은 LLM이 텍스트를 처리하는 기본 단위다.

API에서도 모델이 처리하는 Input과 생성하는 Output의 양을 계산할 때 Token이 사용될 수 있다.

```text
Input 정보
    ↓
Input Token

Model이 생성한 결과
    ↓
Output Token
```

AI API는 서비스와 모델에 따라 이러한 처리량 등이 비용에 영향을 줄 수 있다.

실제 과금 방식은 제공자와 모델에 따라 다르며, 입력·출력 토큰 외에 캐싱이나 별도 기능 사용량 등이 반영될 수도 있다.

따라서 모든 회사 문서와 이전 대화를 무조건 Context에 넣는 것이 좋은 방법은 아니다.

```text
많은 정보
    ↓
전부 Context에 추가
    ↓
불필요한 Token 증가
    +
필요한 정보가 묻힐 가능성
    ↓
비효율적
```

그래서 이전 강의에서 배운 RAG와 Context Engineering을 이용해 **현재 작업에 필요한 정보를 선별해서 제공하는 구조**가 중요해진다.

## 전체 흐름 정리

지금까지 배운 AI 기초를 하나의 서비스로 연결하면 다음과 같다.

```text
[모델을 만드는 단계]

대규모 데이터
    ↓
Pre-training
    ↓
Fine-tuning 등
    ↓
학습된 LLM


[모델을 사용하는 단계]

사용자
    ↓
Prompt
    ↓
우리 프로그램
    │
    ├─ System Prompt
    ├─ 필요한 Context
    ├─ RAG 검색 결과
    ├─ DB / API 조회 결과
    └─ Output 구조
    │
    ↓
AI API
    ↓
Model
    ↓
Inference
    ↓
Structured Output
    ↓
우리 프로그램
    ↓
Frontend
    ↓
사용자
```

각 기술의 역할도 구분할 수 있다.

| 용어 | 의미 |
| --- | --- |
| Prompt | 모델에 전달하는 입력 |
| Instruction | 모델이 수행할 작업에 대한 지시 |
| System Prompt | 서비스 측에서 제공하는 모델의 역할과 행동 지침 |
| Context | 현재 추론에서 모델이 참고할 수 있도록 제공된 정보 |
| Structured Output | 프로그램이 처리하기 쉬운 구조로 받은 결과 |
| JSON | 구조화된 데이터를 표현하는 형식 |
| API | 프로그램이 기능을 호출하고 데이터를 주고받는 인터페이스 |
| Model | Training을 통해 만들어진 학습된 시스템 |
| Input | 모델에 전달되는 정보 |
| Output | 모델이 추론하여 생성한 결과 |
| Token | LLM이 텍스트를 처리하는 기본 단위 |

> **개발자는 LLM에게 필요한 정보와 결과의 구조를 설계하고, LLM은 입력을 바탕으로 값을 생성하거나 선택한다. 프로그램은 그 결과를 읽어 실제 UI와 서비스 기능에 연결한다.**

이후에는 웹사이트의 동작 원리를 공부하고, 배운 내용을 개인 기술 블로그 제작에 적용할 예정이다.

<br />
<br />
<br />

*본 자료는 학습 내용 이해를 돕기 위해 AI(예: ChatGPT, Gemini 등)의 요약 및 정리 기능을 활용하여 작성되었습니다.*