# frontend-gestalt

게슈탈트 원칙을 바탕으로 웹·앱 화면을 만들고, 고치고, 검토하는 Claude Code 플러그인입니다.

## 설치

Claude Code에서 다음 명령을 실행합니다.

```
/plugin marketplace add yeongkyo1997/frontend-gestalt
/plugin install frontend-gestalt@frontend-gestalt
```

## 사용법

UI 작업을 요청하면 스킬이 자동으로 호출됩니다. 직접 호출하려면 `/frontend-gestalt:frontend-gestalt <요청>`을 입력합니다.

### 모드

| 모드 | 용도 |
|---|---|
| `build` | 새 화면 구현 |
| `refine` | 기존 화면 수정 |
| `audit` | 읽기 전용 검토 (파일을 바꾸지 않음) |
| `plan` | 설계만 |
| `route` | 요청을 `모드 → 주제 ID → 이유`로만 분류 |

모드를 생략하면 요청 의도에 따라 정합니다.

### 주제 ID

`direction`, `gestalt`, `type`, `color`, `responsive`, `forms`, `interaction`, `motion`, `a11y`, `verification`, `measure`

스킬은 선택한 주제의 참조 문서(`skills/frontend-gestalt/references/<ID>.md`)만 읽습니다.

### 옵션

- `--focus=type,color`: 지정한 주제로 범위를 한정합니다.
- `--trace`: 사용한 모드와 실제로 읽은 참조 ID를 결과 끝에 한 줄로 표시합니다.

### 간격 측정

`measure` 주제는 Playwright로 열린 페이지에서 `skills/frontend-gestalt/scripts/measure-group.cjs`를 `page.evaluate`로 실행해 요소 사이 거리를 실측합니다. 새로 설치할 것은 없습니다.

## 예시

```
/frontend-gestalt:frontend-gestalt audit 로그인 화면의 정보 위계를 검토해줘
/frontend-gestalt:frontend-gestalt refine --focus=color 다크 모드 대비를 개선해줘
/frontend-gestalt:frontend-gestalt route 설정 페이지 폼 오류 문구가 헷갈려
```

## 라이선스와 출처

이 플러그인은 아래 두 프로젝트의 설계 방법을 한국어로 다시 구성한 비공식 통합판입니다. 원 프로젝트의 공식 배포물이 아닙니다.

- [Anthropic · Frontend Design](https://github.com/anthropics/skills/tree/main/skills/frontend-design) — Apache License 2.0
- [Dembrandt · Gestalt UI Organisation](https://github.com/dembrandt/dembrandt-skills/tree/main/skills/gestalt-ui-organisation) — MIT License, Copyright (c) 2026 Dembrandt

새로 작성한 부분은 [Apache License 2.0](LICENSE)을 따릅니다. 변경 내역과 원본 고지는 [NOTICE.txt](NOTICE.txt)와 [`skills/frontend-gestalt/licenses/`](skills/frontend-gestalt/licenses/)에 있습니다.
