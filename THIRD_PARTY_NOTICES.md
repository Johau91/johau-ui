# 출처와 라이선스

조하유가 작성한 코드에는 [MIT 라이선스](LICENSE)가 적용됩니다. 아래 프로젝트의 코드와 자산에는 원저작자의 고지 및 각 라이선스가 적용됩니다. 프로젝트명과 상표는 출처를 표시하기 위해 사용합니다.

| 프로젝트 | 이 프로젝트에서 쓰는 부분 | 저작권 및 라이선스 원문 |
| --- | --- | --- |
| [shadcn/ui](https://github.com/shadcn-ui/ui) | Base Nova 기반 부품과 훅을 수정해 사용합니다. CLI와 `@shadcn/react`도 사용합니다. | [MIT · shadcn](public/licenses/shadcn.txt) |
| [Base UI](https://github.com/mui/base-ui) | 접근성과 상호작용을 제공하는 React 부품 | [MIT · Material-UI SAS](public/licenses/base-ui.txt) |
| [Lucide](https://github.com/lucide-icons/lucide) 및 [Feather](https://github.com/feathericons/feather) | 아이콘과 Feather에서 파생된 아이콘 | [ISC · Lucide Icons and Contributors / MIT · Cole Bemis](public/licenses/lucide.txt) |
| [Pretendard](https://github.com/orioncactus/pretendard) | 웹 글꼴과 서브셋. 예약 글꼴명은 Pretendard입니다. | [SIL OFL 1.1 · Kil Hyung-jin](public/licenses/pretendard.txt) |
| [TanStack Router 및 Start](https://github.com/TanStack/router) | 앱의 기본 구조와 라우팅 | [MIT · Tanner Linsley](public/licenses/tanstack.txt) |

[그 밖의 직접 의존성 고지](public/licenses/dependencies.txt)에는 패키지 이름과 버전, 원본 주소, 라이선스가 있습니다. 원문은 설치된 패키지에서 가져왔으며 Embla의 경우 [v8.6.0 원본](https://github.com/davidjerleke/embla-carousel/blob/v8.6.0/LICENSE)을 사용했습니다. 전체 의존성 버전은 [package-lock.json](package-lock.json)에서 확인할 수 있습니다.

## 재배포할 때

- 부품이나 훅만 복사해 쓸 때에도 파일 끝의 MIT 고지를 유지하세요. `npm run registry`를 실행하면 설치용 소스에 이 고지가 포함됩니다. MCP의 `get_component`도 같은 소스를 제공합니다.
- 글꼴 파일을 배포할 때는 Pretendard의 저작권 및 OFL 원문을 함께 제공하세요. 아이콘을 배포할 때는 Lucide와 Feather의 고지를 함께 제공하세요. 위 고지 파일은 빌드 후에도 `/licenses/` 아래에 있습니다.
- 직접 만든 번들에 추가 라이브러리를 포함했다면 해당 버전과 간접 의존성의 고지 요건도 확인하세요. 패키지를 업데이트할 때는 위 원문을 새 버전과 대조하세요.
