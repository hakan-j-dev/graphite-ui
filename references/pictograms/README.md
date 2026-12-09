# 빈 상태에 사용하는 Carbon 픽토그램 원본

확인일: 2026-10-25. 주문·계정·검색 결과의 빈 상태에 필요한 업무용(productive) 픽토그램 세 개만 보관한다. 앱은 이 참고 폴더나 Carbon 원본 패키지를 직접 가져오지 않고 아래 절차로 생성한 자산을 사용한다.

## 출처와 보관 범위

- 패키지: `@carbon/pictograms` **12.87.0**. npm에 배포된 패키지의 `svg/calendar.svg`, `svg/group.svg`, `svg/magnify.svg`와 루트 `LICENSE`를 수정 없이 복사했다.
- 공식 저장소: [Carbon pictograms](https://github.com/carbon-design-system/carbon/tree/571cd549545dd156e11f06fd046eb14efa6a61c3/packages/pictograms). 배포 패키지의 `gitHead`는 `571cd549545dd156e11f06fd046eb14efa6a61c3`다.
- 공식 지침: [Pictograms guidelines](https://www.carbondesignsystem.com/building-blocks/foundations/pictograms/guidelines), [Empty states](https://www.carbondesignsystem.com/building-blocks/core/patterns/empty-states).
- 원본은 [svg/](svg/), Apache-2.0 라이선스는 [LICENSE](LICENSE)에 유지한다. 픽토그램 전체 라이브러리나 앱 실행용 패키지 의존성은 추가하지 않는다.

## 앱 자산 생성과 확인

```sh
node references/pictograms/export.mjs
node references/pictograms/export.mjs --check
```

생성기는 원본 SVG 앞에 생성 파일 안내 주석만 붙여 `src/pictograms/`에 쓰며 SVG 도형과 속성은 그대로 유지한다. 원본 라이선스는 `licenses/carbon-pictograms.txt`로 그대로 복사한다. 생성 결과를 직접 수정하지 않는다.

`npm run export:tokens`는 Foundation 뒤에 이 자산을 생성하고, `npm run check:design-system`은 원본과 생성 결과의 일치를 검사한다. 원본 버전을 갱신할 때는 위 출처와 버전을 함께 고치고 생성·검사를 다시 실행한다. 소비자는 공개 픽토그램 경로를 사용하고 업무 의미와 배치를 정한다.
