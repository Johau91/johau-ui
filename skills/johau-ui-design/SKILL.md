---
name: johau-ui-design
description: Design, implement or review Korean React interfaces using johau-ui, shadcn Base UI and Tailwind CSS. 조하유 UI로 화면을 만들거나 기존 버튼, 여백, 한글 문구와 다크 모드를 일관되게 다듬을 때 사용한다.
license: MIT
---

# 조하유 UI 디자인

## 기준 화면부터 고르기

사용자가 이 화면에서 끝낼 일과 성공한 뒤 보여 줄 변화를 한 문장으로 정한다. 예를 들어 프로필 편집에서는 “표시 이름을 저장하면 목록에도 새 이름이 보인다”가 기준이다. 검토만 요청받았다면 문제를 재현하고 수정안을 제시하는 데서 끝낸다.

- 기존 화면에서는 가장 비슷한 작업 한 곳을 찾아 버튼 종류와 순서, 입력 높이, 제목 크기, 그룹 간격을 확인한다. 공용 부품, 테마 CSS, 사용자가 내보낸 스튜디오 설정을 우선한다. 한 화면을 고치려고 전역 테마를 바꾸지 않는다.
- 새 화면에서는 실제 제목, 가장 긴 항목, 주요 동작부터 배치한다. 기준이 없으면 4px 단위로 라벨과 입력 사이 8px, 서로 다른 입력 사이 16px, 주제가 바뀌는 지점에 24px부터 맞춰 본다. 간격만으로 구분되는 영역은 카드로 한 번 더 감싸지 않는다.
- 기존 화면과 연결할 수 없는 기능이나 수치를 만들어 넣지 않는다. 시안의 예시는 구분하고 실제 저장·인증 여부를 명확히 한다.

## 필요한 부품 고르기

| 하려는 일 | 먼저 살펴볼 부품 | 판단 기준 |
| --- | --- | --- |
| 짧은 값 수정 | `dialog`, `field`, `input`, `button` | 원래 보던 목록을 유지한다. 긴 여러 단계 작업은 별도 화면을 검토한다. |
| 선택하기 | `select`, `combobox` | 몇 가지 값은 바로 보여 주고 긴 목록은 입력해서 좁힐 수 있게 한다. |
| 결과 찾기 | `search-field`, `table`, `empty` | 데이터가 처음부터 없을 때와 검색 결과만 없을 때의 동작을 구분한다. |
| 되돌리기 어려운 작업 확인 | `alert-dialog`, `button` | 대상과 결과를 쓰고 ‘확인’ 대신 ‘프로젝트 삭제’처럼 동작을 명시한다. |

프로젝트의 `components.json`과 실제 import 경로, 이미 설치된 부품의 속성을 먼저 읽는다. 부족한 정보만 조회한다.

1. **MCP 연결 시** `get_design_system`으로 기본 테마를 읽는다. `list_components`로 이름을 확인하거나 `search_components`에 `{"query":"dialog"}`처럼 공개 가능한 영문 키워드를 보낸다. `get_component`에 `{"name":"dialog"}`를 보내 소스와 의존성을 확인한다. 서버의 기본 테마와 사용자가 편집한 값은 다를 수 있다.
2. **MCP가 없을 때** [스튜디오](https://ui.jhu.kr/)에서 ‘대화상자’를 찾거나 [목록](https://ui.jhu.kr/r/registry.json)의 이름으로 [dialog.json](https://ui.jhu.kr/r/dialog.json)처럼 조회한다. 오프라인에서는 로컬 부품과 전달받은 자료로 작업하고 확인할 수 없는 속성은 추측하지 않는다.
3. **설치가 필요한 경우** React, Tailwind v4, shadcn Base UI 호환성을 확인한다. 설치가 요청 범위에 있을 때만 빠진 부품을 추가한다. 예시는 `npx shadcn@latest add https://ui.jhu.kr/r/dialog.json`이다. 연쇄로 설치되는 의존성과 수정 파일도 확인한다. 기존 부품 덮어쓰기와 테마 초기화를 강제하지 않는다. 출처와 라이선스 고지를 유지한다.

## 화면에 적용하기

- 배경과 글자색은 `bg-background text-foreground`, 주요 버튼은 기본 `Button`, 보조 동작은 `variant="outline"` 등 기존 조합을 쓴다. 같은 영역에서 서로 다른 동작을 모두 대표색으로 강조하지 않는다. 상태는 색과 글로 함께 알린다.
- Base UI에서 링크를 버튼 모양으로 쓸 때는 `<Button nativeButton={false} render={<a href="/settings" />}>설정</Button>`처럼 실제 링크 하나만 만든다. 클릭 요소를 중첩하지 않는다. 설치된 코드가 다른 방식이면 해당 코드의 합성 규칙을 따른다.
- 제목은 한글 어절을 지키고 폭에 맞게 균형을 잡는다. 긴 이메일과 주소에는 `overflow-wrap: anywhere`를 적용한다. 숫자를 세로로 비교할 때는 `tabular-nums`와 끝 정렬을 함께 쓴다. 오류는 ‘입력 오류’보다 ‘이름을 입력해 주세요’처럼 고치는 방법을 쓴다.
- 여백이 줄어들면 우선순위가 낮은 동작을 다음 줄로 보낸다. 긴 표는 해당 영역만 스크롤한다. 페이지 전체의 가로 넘침을 숨겨 문제를 가리지 않는다. 움직임은 변경된 위치나 상태를 알려 줄 때 쓰고 동작 줄이기 설정을 존중한다.

## 예시로 검수하기

“기존 버튼과 여백을 살려 프로필 편집창을 만들어 줘”라면 다음 흐름을 확인한다.

1. 기존 편집 버튼으로 연다. `DialogTitle`에 ‘프로필 편집’을 넣고 ‘표시 이름’ 라벨은 해당 입력란에 연결한다. 닫기 아이콘에도 ‘닫기’라는 접근 가능한 이름을 준다.
2. 취소에는 `DialogClose`를 쓴다. 저장 중에는 중복 제출을 막고 저장이 성공한 뒤 창을 닫는다. 실패하면 입력값을 남기고 해당 필드 또는 폼에 재시도 방법을 보여 준다.
3. 닫은 뒤에는 편집 버튼으로 초점을 돌린다. 이름 변경으로 검색 결과에서 해당 행이 사라졌다면 검색창처럼 다음 작업을 이어갈 수 있는 곳으로 보낸다.

작업에 해당하는 경로를 직접 확인한다. 좁은 휴대폰과 데스크톱에서 긴 한글·빈 값·오류를 넣어 보고, 밝은 테마와 어두운 테마에서 상태 글자와 키보드 초점이 보이는지 확인한다. 대화상자는 Tab 이동과 Esc 취소, 목록은 필터 초기화까지 해 본다. 변경한 요소와 실제로 통과한 검사, 실행하지 못한 검사를 구분해 보고한다.

<!--
MIT License

Copyright (c) 2026 Johau

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
-->
