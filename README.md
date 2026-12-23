# johau UI

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-johau91-johau-ui-49e24416/badge.svg)](https://www.tensorblock.co/mcp/servers/github-johau91-johau-ui-49e24416)

한국어로 부품을 찾고, 실제 화면 예시에서 색상과 모서리 모양을 조절한 다음, 필요한 React 코드만 가져가는 디자인 스튜디오입니다. AI 코딩 도구에서도 같은 부품을 검색하고 소스를 읽을 수 있습니다.

[스튜디오 열기](https://ui.jhu.kr/) · [부품 목록](https://ui.jhu.kr/r/registry.json) · [디자인 스킬](skills/johau-ui-design/SKILL.md) · [MCP 연결 안내](https://ui.jhu.kr/?view=mcp) · [라이선스와 출처](THIRD_PARTY_NOTICES.md)

## 스튜디오에서 시작하기

1. 스튜디오에서 **스타일**을 열어 대표색과 둥글기를 바꿉니다. 대시보드, 메일, 칸반 등 예시 화면 10개에서 결과를 확인합니다.
2. **코드**에서 테마를 내보냅니다. 설정을 다시 편집하려면 JSON을 저장해 두세요.
3. 검색창에서 `대화상자` 또는 `dialog`를 찾아 설치 명령을 복사합니다. 부품 80개, 훅 2개, 테마 1개를 제공합니다.

## AI에 디자인 스킬 추가하기

[`johau-ui-design`](skills/johau-ui-design/SKILL.md)은 AI가 기존 화면에서 버튼과 여백의 기준을 찾고, 한글 줄바꿈과 모바일 화면, 키보드 조작까지 점검하도록 돕습니다. [MCP](#mcp-연결)를 함께 연결하면 필요한 부품의 최신 코드도 조회할 수 있습니다.

Node.js 24를 권장합니다. 작업할 프로젝트 폴더에서 [설치 도구](https://github.com/vercel-labs/skills)를 실행해 사용할 AI를 선택하세요. `-p`는 현재 프로젝트에만 설치합니다. 스킬만 추가되며 테마와 React 부품은 따로 설치합니다.

```sh
npx skills add Johau91/johau-ui --skill johau-ui-design -p
```

직접 설치할 때는 이 저장소의 `skills/johau-ui-design` 폴더를 아래 위치에 복사하세요. 같은 이름의 폴더가 있다면 먼저 내용을 비교하세요. 설치한 프로젝트에서 새 대화를 열고 다음과 같이 요청해 보세요.

| 도구 | 프로젝트 내 설치 위치 | 요청 예시 |
| --- | --- | --- |
| [Codex](https://developers.openai.com/codex/skills/) | `.agents/skills/johau-ui-design/` | `$johau-ui-design 기존 버튼과 여백을 살려 프로필 편집창을 만들어 줘.` |
| [Claude Code](https://code.claude.com/docs/en/skills) | `.claude/skills/johau-ui-design/` | `/johau-ui-design 모바일에서 이름이 길 때도 저장 버튼이 보이는지 검토해 줘.` |

## 내 프로젝트에 부품 추가하기

React, Tailwind CSS v4와 shadcn의 Base UI 구성이 있는 프로젝트에서 실행하세요. 기존 파일이 있다면 덮어쓰기 전에 변경 내용을 확인하세요.

```sh
npx shadcn@latest add https://ui.jhu.kr/r/johau-theme.json https://ui.jhu.kr/r/button.json
```

```tsx
import { Button } from "@/components/ui/button"

export function SaveButton() {
  return <Button type="submit">저장하기</Button>
}
```

여러 부품을 설치한다면 `components.json`의 `registries`에 아래 키를 추가합니다. 기존 설정은 유지하세요.

```json
{
  "registries": {
    "@johau": "https://ui.jhu.kr/r/{name}.json"
  }
}
```

```sh
npx shadcn@latest add @johau/dialog @johau/input
```

## MCP 연결

MCP는 AI 도구가 스튜디오의 부품 목록과 코드를 조회하는 연결 방식입니다. 공개 서버 주소는 **https://ui.jhu.kr/mcp** 입니다. Streamable HTTP를 지원하며 연결에 별도 키가 필요하지 않습니다. 검색어에는 공개할 수 있는 내용만 입력하세요. 서버에는 파일을 고치거나 설치 명령을 실행하는 기능이 없습니다.

**[Codex](https://developers.openai.com/codex/mcp/) 터미널**

```sh
codex mcp add johau-ui --url https://ui.jhu.kr/mcp
```

**[Claude Code](https://code.claude.com/docs/en/mcp) 터미널**

```sh
claude mcp add --transport http johau-ui https://ui.jhu.kr/mcp
```

**직접 써 볼 요청**

> johau-ui에서 dialog와 button을 찾아줘. 두 부품의 소스와 테마를 읽고, 취소와 저장 버튼이 있는 프로필 편집창을 만들어 줘. 설치가 필요하면 명령을 먼저 보여 줘.

| 도구 | 반환 내용 | 입력 예시 |
| --- | --- | --- |
| `get_design_system` | 색상·글꼴·모서리 값과 사용 규칙 | `{}` |
| `list_components` | 전체 목록과 설치 명령 | `{}` |
| `search_components` | 이름·의존성·소스에서 찾은 항목 | `{"query":"dialog"}` |
| `get_component` | 지정한 부품의 소스와 의존성 | `{"name":"button"}` |

## 직접 실행하기

Node.js 22.13 이상인 22.x 버전 또는 24 LTS와 npm을 권장합니다. 저장소의 `.npmrc`에는 잠금 파일과 맞추기 위한 설정이 있습니다. `private: true`는 npm에 앱 전체가 실수로 발행되는 일을 막습니다.

```sh
git clone https://github.com/Johau91/johau-ui.git
cd johau-ui
npm ci
npm run dev
```

[로컬 스튜디오](http://localhost:3000)를 엽니다. 별도 터미널에서 저장소 루트로 이동하면 같은 소스로 MCP를 실행할 수 있습니다.

```sh
npm run registry
npm run mcp
```

기본 연결 주소는 `http://127.0.0.1:3171/mcp`입니다. 위 연결 명령에서 이름을 `johau-local`로, URL을 로컬 주소로 바꾸세요. 부품을 수정하면 레지스트리를 다시 생성하세요. 로컬 MCP는 생성한 파일을 읽으며 응답 속 설치 URL은 공식 배포처를 가리킵니다.

- `npm run typecheck`로 타입을 검사합니다.
- `npm run build`로 [레지스트리](https://ui.shadcn.com/docs/registry/getting-started)와 배포용 정적 화면을 생성합니다. 결과는 `public/r`와 `dist/client`에 있습니다.
- `npm test`로 레지스트리와 로컬 MCP를 검사합니다. 테스트는 임시 포트를 사용합니다.
- [MCP 서버 소스](mcp-server/server.mjs)는 Node.js 내장 기능으로 동작합니다. `PORT`로 포트를, `REGISTRY_DIR`로 공개할 레지스트리 폴더를 지정합니다. 다른 호스트에서 제공하려면 `MCP_URL`을 실제 공개 주소로 설정하고 HTTPS와 접근 정책을 구성하세요. 로컬 기본값은 이 컴퓨터에서만 접근할 수 있습니다. 브라우저에서 직접 연결할 때는 설정한 MCP 주소와 같은 출처만 허용합니다.

## 라이선스

조하유가 작성한 코드는 [MIT](LICENSE)입니다. 수정하거나 상업용 프로젝트에서 사용할 때도 저작권과 라이선스 고지를 유지하세요. 외부 부품과 글꼴, 아이콘에는 [각 원작자의 조건](THIRD_PARTY_NOTICES.md)이 적용됩니다.

공식 사이트의 마스코트와 로고 원본은 이 저장소에 포함하지 않았습니다. 공개판은 Lucide 아이콘을 사용합니다. 프로젝트 이름이나 상표에 대한 권리는 코드 라이선스에 포함되지 않습니다.
