# KVELOPER

[홈페이지](https://kveloper.github.io/)는 Jekyll과 Liquid로 생성하는 정적 사이트입니다. [게임 목록](https://kveloper.github.io/games/)은 소개, 썸네일과 플레이 링크를 제공합니다. 홈, 도구, CV도 같은 사이트에서 관리합니다.

## 배포 구조

- **포털**은 이 저장소의 기존 GitHub Pages 빌드를 사용합니다. `games.md`와 `_layouts/catalog.html`이 [게임 데이터](_data/games.yml)를 읽고, `_includes/entry.html`과 `_includes/detail.html`이 목록과 소개를 만듭니다. 검색과 목록·격자 전환은 `assets/catalog.js`가 처리합니다.
- **게임**은 각 저장소의 GitHub Actions가 웹 빌드를 만들고 해당 저장소의 GitHub Pages에 배포합니다. 실행 주소는 `https://kveloper.github.io/<repository-name>/`입니다. 포털에는 게임 소스, 빌드 결과물, 서브모듈을 넣지 않습니다. 포털 빌드는 게임을 빌드하거나 다운로드하지 않습니다.
- **게임만 업데이트할 때는 포털을 수정하거나 다시 배포할 필요가 없습니다.** 공개 주소가 그대로라면 기존 링크에서 새 버전을 실행합니다. 목록, 소개, 썸네일, 실행 주소 또는 포털 자체가 바뀔 때만 포털을 다시 배포합니다.

## 게임 등록

먼저 게임 저장소의 Pages 주소에서 게임을 열어 봅니다. 그다음 `_data/games.yml`에 항목 하나를 추가합니다. 목록은 파일 순서대로 표시됩니다. 아래는 형식 설명용 예시입니다.

```yaml
- id: sample-game
  title: 예시 게임
  repository: Sample-Game
  description: |
    ## 게임 소개

    여기에 게임 소개와 조작법을 적습니다.
  category: 퍼즐
  tags: [논리]
  languages: [kor]
  platforms: [web]
  enabled: true
```

필수 항목은 `id`, `title`, `repository`입니다. 확인되지 않은 선택 항목은 생략합니다.

| 항목 | 작성 방법 |
| --- | --- |
| `id` | 고유한 식별자입니다. 소문자 영문, 숫자, 하이픈을 권장합니다. 기존 링크를 유지하려면 변경하지 마세요. |
| `title`, `description` | 표시 제목과 Markdown 소개입니다. 여러 줄은 예시처럼 `\|` 뒤에 들여씁니다. |
| `repository` | 소유자나 슬래시 없이 저장소 이름을 정확한 대소문자로 씁니다. 예시의 기본 실행 주소는 `https://kveloper.github.io/Sample-Game/`입니다. |
| `playUrl` | 기본 주소와 다를 때만 `/Sample-Game/Web/index.html` 같은 루트 기준 경로나 `https://kveloper.github.io/`로 시작하는 전체 URL을 지정합니다. 그 외의 값은 기본 주소로 대체합니다. 대소문자와 끝 슬래시를 실제 주소에 맞춥니다. |
| `thumbnail` | 썸네일이 있다면 `assets/`에 넣고 `thumbnail: banner_sample.png`처럼 파일명을 적습니다. |
| `category`, `tags` | 분류 한 개와 태그 목록입니다. 제목, 식별자, 저장소 이름과 함께 검색할 수 있습니다. |
| `languages`, `platforms`, `mobile` | [아이콘 코드](_data/icons.yml) 목록을 사용합니다. 모바일 플레이를 지원하면 `mobile: true`를 지정합니다. |
| `enabled` | 생략하면 표시합니다. 숨기려면 따옴표 없이 `false`를 지정합니다. |

새 게임의 소개 주소는 `/games/#game-sample-game`처럼 `#game-` 뒤에 `id`가 붙습니다. 기존 네 게임은 `/games/cybertris/` 같은 주소를 보존하기 위해 `_posts/`에 경로용 파일을 남겨 두었습니다. 새 게시글이나 게임별 HTML, JavaScript는 필요하지 않습니다.

## 수정과 삭제

- **수정**할 때는 같은 `id`의 항목에서 필요한 값만 바꿉니다. 저장소를 옮기면 `repository`와 기존 `playUrl`을 함께 확인합니다.
- **일시 중지**할 때는 `enabled: false`를 추가합니다. 다시 표시하려면 이 줄을 삭제하거나 `true`로 변경합니다.
- **삭제**할 때는 해당 YAML 항목 전체를 지웁니다. 다른 곳에서 사용하지 않는 썸네일도 정리할 수 있습니다. 숨기거나 삭제한 게임은 목록과 검색에서 빠지며, 기존 게시글 주소에서는 실행 버튼 대신 목록으로 돌아가는 링크를 제공합니다. 게임 저장소의 배포에는 영향을 주지 않습니다.

## 로컬 확인

Ruby와 Bundler가 설치된 환경에서 저장소 루트에서 실행합니다.

```sh
bundle install
bundle exec jekyll serve
```

[로컬 게임 목록](http://127.0.0.1:4000/games/)에서 검색, 보기 전환, 소개와 플레이 링크를 확인합니다. 정적 빌드만 하려면 `bundle exec jekyll build`를 실행합니다. 생성된 `_site/`는 커밋하지 않습니다.

로컬에서도 `_config.yml`의 `game_origin`을 사용하므로 실제 게임 실행에는 인터넷 연결이 필요합니다. 목록을 열 때는 게임 파일을 미리 받지 않습니다. 일반 클릭 시 선택한 주소만 `HEAD` 요청으로 확인하고 같은 탭에서 이동합니다. 응답 오류나 연결 실패, 6초 초과 시 **직접 실행** 링크를 제공합니다. JavaScript를 끄면 기본 링크로 이동합니다. 이동한 뒤의 게임 엔진이나 리소스 로딩 오류는 각 게임에서 처리합니다. 포털로 돌아오려면 브라우저 뒤로가기를 사용합니다.

## 글꼴

글꼴은 Pretendard Medium과 ExtraBold를 사용하며 [라이선스](assets/fonts/Pretendard-LICENSE.txt)를 포함합니다.
