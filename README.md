# KVELOPER

[kveloper.github.io](https://kveloper.github.io/)는 Jekyll과 GitHub Pages로 운영하는 웹 게임 포털입니다. 첫 화면과 `/games/`에서 같은 게임 목록을 보여 줍니다. 홈과 도구 탭의 본문은 각각 `home.md`, `tools.md`에서 편집합니다.

## 게임 추가와 수정

1. 가로형 배너를 `assets/`에 넣습니다. 기존 파일의 크기는 256 × 90px이고 파일명은 `banner_`로 시작합니다.
2. [게임 목록](_data/games.yml)에 아래 형식으로 항목을 추가합니다. 위에서 아래로 적은 순서대로 표시됩니다.
3. 변경한 파일을 `main` 브랜치에 커밋하고 푸시하면 GitHub Pages가 사이트를 다시 빌드합니다.

```yaml
- title: 새 게임
  url: /new-game/
  banner: banner_new_game.png
  tags: [전략, 퍼즐]
  languages: [kor, eng]
  platforms: [web, win, mac]
  downloads:
    win: https://example.com/new-game-windows.zip
    mac: https://example.com/new-game-mac.zip
```

- `url`에 플레이할 웹 주소를 적습니다. 같은 도메인의 게임은 `/저장소명/`으로 지정할 수 있습니다. 해당 저장소의 GitHub Pages 배포가 필요합니다.
- `languages`에는 한국어 `kor`, 영어 `eng`, 일본어 `jpn`을 사용할 수 있습니다.
- `platforms`에는 웹 `web`, Windows `win`, macOS `mac`, Linux `linux`를 사용할 수 있습니다.
- 웹 전용 게임은 `platforms: [web]`만 지정하고 `downloads`와 그 아래 주소를 생략합니다. 다운로드 링크가 있으면 플레이 버튼 옆에 운영체제 선택 메뉴가 표시됩니다.
- 새 아이콘은 `assets/코드.png`에 저장하고 [_data/icons.yml](_data/icons.yml)에 코드와 표시 이름을 추가합니다.

게임 목록의 공통 레이아웃은 `_layouts/games.html`입니다. 글꼴은 Pretendard Medium과 ExtraBold를 사용하며 [라이선스](assets/fonts/Pretendard-LICENSE.txt)를 포함합니다.
