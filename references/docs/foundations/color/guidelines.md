# Color — 색상 / 사용 지침 (guidelines)

- 원문: [color / guidelines](https://www.carbondesignsystem.com/building-blocks/foundations/color/guidelines)
- 원문 보관: [2026-10-24 HTML 원본](../../upstream/foundations/color/guidelines.html). 응답을 수정하지 않고 저장했다. 번역에서 빠진 공개 절도 이 원문에서 확인한다.
- 원문 갱신일: 2026-09-25
- 번역 기준일: 2026-10-22
- 작성 방식: [번역 범위](../README.md)에서 제외한 절·예제 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지와 영상은 원문 공개 주소로 연결한다.

IBM Carbon의 색상 지침은 디지털 제품과 경험 전반에서 일관되고 흥미로우며 접근 가능한 사용자 인터페이스를 만들도록 돕는다.

<a id="implementing-layering"></a>

## 층 구성 구현

테마에 [층 구성 모델](guidelines.md#layering-tokens)을 구현하는 방법은 명시적 토큰과 문맥 토큰 두 가지다. 제품에서 각각 사용하거나 함께 사용할 수 있다. 시각적 결과는 같지만 개발 방식이 다르다. 디자이너는 층 토큰만 고려하면 된다.

명시적 층 토큰은 표준 디자인 토큰이다. 각 토큰은 페이지의 특정 층에 대응하며 다른 Carbon 토큰과 같은 방식으로 사용한다. 문맥 토큰은 페이지에서 사용되는 위치에 따라 값이 바뀌는 특수한 층 토큰이다. 여러 층에서 작동하는 재사용 컴포넌트를 만들 때 특히 유용하다.

| 토큰 유형   | 정의                                                                                                |
| ----------- | --------------------------------------------------------------------------------------------------- |
| _층 토큰_   | 층 구성 모델을 컴포넌트에 직접 연결하는 명시적 토큰이다. 각 UI 층과 짝을 이루는 집합으로 제공된다.  |
| _문맥 토큰_ | 페이지에서 사용되는 위치에 따라 층 구성 모델을 컴포넌트에 자동으로 연결하는 추상화된 코드 토큰이다. |

![층 구성 모델의 토큰 비교](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/color-implementation-compare.png)

층 토큰을 사용한 시각 명세(왼쪽)와 문맥 토큰을 사용한 시각 명세(오른쪽)

<a id="layering-tokens"></a>

## 층 토큰

층 토큰은 층 구성 모델을 컴포넌트에 직접 연결하는 명시적 토큰이다. 다른 색상 토큰과 같은 방식으로 사용하며, v10의 `ui` 색상 토큰을 대체한다. 층 수준에 맞춘 미리 정의된 집합으로 제공된다. 컴포넌트가 놓일 각 층마다 해당 집합의 토큰을 사용한 별도 컴포넌트 변형을 만들어야 한다.

<a id="when-to-use-layering-tokens"></a>

### 층 토큰을 사용할 때

- 층 구성 모델을 처음 적용할 때 쉽게 시작하는 방법이다. 이미 익숙한 토큰과 같은 방식으로 사용할 수 있다.
- 한 층에서만 사용하거나 하나의 색상 변형만 필요한 컴포넌트를 만들 때 사용한다.

<a id="how-layering-tokens-work"></a>

### 층 토큰의 작동 방식

테마에는 기본 층, 01층, 02층, 03층의 네 층이 있다. 정해진 순서대로 서로 쌓인다. 상호작용 색상을 제외하고 UI 색상이 한 단계 바뀌면 다른 층이 되므로 다른 층 토큰 집합을 사용해야 한다.

색상 토큰의 이관 방법은 [이관 지침](https://www.carbondesignsystem.com/getting-started/migrating/guide/design)을 참고한다.

<a id="layer-sets"></a>

#### 층 집합

층 토큰은 집합으로 나누며, 토큰 이름 끝에 붙은 -00, -01, -02, -03으로 식별한다. `-01`로 끝나는 토큰은 01층 집합에 속하며 다른 번호도 같은 원리다. 예외인 기본 집합에는 숫자가 없는 `background` 토큰과 `-00` 토큰이 함께 포함된다.

컴포넌트를 만들 때는 같은 집합의 토큰을 함께 사용한다. 예를 들어 드롭다운의 입력 요소와 메뉴는 아래 그림처럼 같은 집합을 사용한다. 층 집합에는 `$layer`뿐 아니라 테두리·입력 배경·상호작용 상태 토큰도 포함된다. 입력 필드는 배치된 배경보다 한 층 위에 있다고 본다. 따라서 `$layer-02` 배경 위의 필드는 `$field-03`을 사용한다. 반면 테두리는 같은 번호와 짝을 이룬다. 텍스트 입력에서 `$field-03`은 `$border-strong-03`과 함께 사용한다.

모든 색상 토큰이 층 집합에 속하는 것은 아니다. `text`와 `icon` 같은 그룹은 여러 층에서 공통으로 작동한다. 층 토큰 목록은 색상 [토큰](tokens.md#core-tokens) 탭을 참고한다.

<a id="white"></a>

##### White

![White 테마의 드롭다운에 층 집합 토큰을 적용한 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/color-implementation-layer-set-W.png)

<a id="gray-10"></a>

##### Gray 10

![Gray 10 테마의 드롭다운에 층 집합 토큰을 적용한 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/color-implementation-layer-set-G10.png)

<a id="gray-90"></a>

##### Gray 90

![Gray 90 테마의 드롭다운에 층 집합 토큰을 적용한 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/color-implementation-layer-set-G90.png)

<a id="gray-100"></a>

##### Gray 100

![Gray 100 테마의 드롭다운에 층 집합 토큰을 적용한 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/color-implementation-layer-set-G100.png)

<a id="applying-layering-tokens-in-a-layout"></a>

#### 레이아웃에 층 토큰 적용

아래 그림에서 시작점인 기본 층은 탭 뒤와 위의 페이지 영역이며 기본 집합의 `$background`를 사용한다. 탭 컴포넌트는 페이지 배경 위에 놓여 첫 번째 층을 만든다. 선택된 탭은 `$layer-01`을 사용하고, 선택되지 않은 탭은 `$layer-accent-01`을 사용한다. 후자는 별도 층이 아니라 컴포넌트 안에서 `$layer`를 보조하는 색상이다. 선택된 탭에 연결된 콘텐츠 영역도 기본 층보다 한 층 위에 있으므로 배경으로 `$layer-01`을 사용한다.

탭의 주요 영역에서 텍스트 입력 필드는 `$layer-01` 위에 놓이므로 다음 층에 속한다. 따라서 02층 집합의 `$field-02`와 `$border-strong-02`를 사용한다. 하위 영역의 타일도 두 번째 층에 속하며, 타일 배경에는 `$layer-02`, 타일 사이 테두리에는 `$border-subtle-02`를 사용한다. 타일 위에 놓인 텍스트 입력과 넘침 메뉴는 세 번째 층에 속하므로 03층 집합의 토큰을 사용한다.

<a id="white-2"></a>

##### White

![White 테마의 실제 화면에 층 집합 토큰을 적용한 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/color-implementation-layer-set-2-W.png)

<a id="gray-10-2"></a>

##### Gray 10

![Gray 10 테마의 실제 화면에 층 집합 토큰을 적용한 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/color-implementation-layer-set-2-G10.png)

<a id="gray-90-2"></a>

##### Gray 90

![Gray 90 테마의 실제 화면에 층 집합 토큰을 적용한 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/color-implementation-layer-set-2-G90.png)

<a id="gray-100-2"></a>

##### Gray 100

![Gray 100 테마의 실제 화면에 층 집합 토큰을 적용한 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/color-implementation-layer-set-2-G100.png)

<a id="building-components-with-layer-tokens"></a>

#### 층 토큰으로 컴포넌트 만들기

층 토큰을 사용한 컴포넌트 구현은 기존 Carbon에서 컴포넌트의 색상 변형을 만드는 방식과 같다. 컴포넌트가 놓일 각 층마다 해당 층 집합의 토큰을 사용한 별도 변형을 만든다.

각 컴포넌트 변형의 명세에 대응하는 층 집합을 지정한다. 글자와 아이콘처럼 층 집합에 속하지 않는 요소에는 평소처럼 색상 토큰을 적용한다. 층별 토큰이 아닌 토큰은 각 층에서 값을 바꾸지 않아도 충분한 대비가 있으므로 변형 간에 같은 값을 유지한다.

![층 토큰을 사용한 컴포넌트 명세의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/color-implementation-layer-set-3.png)

White 테마에서 01층 집합 토큰을 사용하는 컴포넌트 명세의 예

<a id="contextual-tokens"></a>

## 문맥 토큰

문맥 토큰은 페이지에서 사용되는 위치에 따라 층 구성 모델을 컴포넌트에 자동으로 연결하는 코드 전용 토큰이다. 자신이 놓인 층을 인식하여 그 층에 맞는 값을 사용한다. 문맥 토큰은 하나의 집합만 존재하며 컴포넌트도 하나의 변형만 만들면 된다.

층 토큰 대신 문맥 토큰을 사용할 수 있다. 이름은 비슷하지만 문맥 토큰에는 끝의 숫자가 없다. 어느 층에 놓여도 같은 이름을 유지한다.

<a id="when-to-use-contextual-tokens"></a>

### 문맥 토큰을 사용할 때

- 여러 층에서 작동해야 하는 재사용 컴포넌트를 만들 때 사용한다.

<a id="how-contextual-tokens-work"></a>

### 문맥 토큰의 작동 방식

문맥 토큰으로도 층 구성을 표현할 수 있다. 다만 일반적인 층 집합 토큰처럼 테마마다 값이 고정되어 있지는 않다. 문맥 토큰의 값은 한 테마 안에서도 바뀌며, layer 컴포넌트라는 특수한 컴포넌트가 이를 제어한다.

<a id="white-3"></a>

#### White

![White 테마의 드롭다운에 층 집합 토큰을 적용한 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/color-implementation-contextual-W.png)

<a id="gray-10-3"></a>

#### Gray 10

![Gray 10 테마의 드롭다운에 층 집합 토큰을 적용한 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/color-implementation-contextual-G10.png)

<a id="gray-90-3"></a>

#### Gray 90

![Gray 90 테마의 드롭다운에 층 집합 토큰을 적용한 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/color-implementation-contextual-G90.png)

<a id="gray-100-3"></a>

#### Gray 100

![Gray 100 테마의 드롭다운에 층 집합 토큰을 적용한 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/color-implementation-contextual-G100.png)

<a id="using-the-layer-component"></a>

#### layer 컴포넌트 사용

layer 컴포넌트는 하나의 컴포넌트를 서로 다른 층에 표시하는 데 사용한다. 문맥 토큰으로 만든 컴포넌트를 layer 컴포넌트 안에 넣으면 층 구조에서 놓인 위치에 따라 올바른 층으로 자동 연결된다. 최대 3단계까지 중첩할 수 있으며, 마지막 단계는 03층 집합 토큰에 대응한다. 기본적으로 첫 번째 층에서는 01층 집합 토큰을 사용한다.

layer 컴포넌트의 자세한 지침은 [Storybook](https://react.carbondesignsystem.com/?path=/docs/components-layer--default#layer)을 참고한다.

```jsx
<Layer>
  <ChildComponent />
  <Layer>
    <ChildComponent />
    <Layer>
      <ChildComponent />
    </Layer>
  </Layer>
</Layer>
```

<a id="applying-contextual-layer-tokens-in-a-layout"></a>

#### 레이아웃에 문맥 층 토큰 적용

문맥 토큰에는 층 집합이 없으므로 각 층이 같은 토큰을 사용하지만 서로 다른 깊이의 layer 컴포넌트로 감싼다. 아래 그림에서 두 텍스트 입력은 다른 층에 놓여 있지만 모두 `$field`를 사용한다. layer 컴포넌트 안에서 중첩된 위치에 따라 다른 값으로 표시된다. 탭 콘텐츠 영역은 보라색으로 표시한 첫 번째 layer 컴포넌트로 감싸고, 주요 영역의 텍스트 입력은 청록색으로 표시한 두 번째 layer 컴포넌트 안에 중첩한다.

<a id="white-4"></a>

##### White

![White 테마의 실제 화면에 문맥 토큰을 적용한 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/color-implementation-contextual-2-W.png)

<a id="gray-10-4"></a>

##### Gray 10

![Gray 10 테마의 실제 화면에 문맥 토큰을 적용한 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/color-implementation-contextual-2-G10.png)

<a id="gray-90-4"></a>

##### Gray 90

![Gray 90 테마의 실제 화면에 문맥 토큰을 적용한 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/color-implementation-contextual-2-G90.png)

<a id="gray-100-4"></a>

##### Gray 100

![Gray 100 테마의 실제 화면에 문맥 토큰을 적용한 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/color-implementation-contextual-2-G100.png)

<a id="building-components-with-contextual-tokens"></a>

### 문맥 토큰으로 컴포넌트 만들기

평소처럼 하나의 컴포넌트를 만들되 층 집합 토큰 대신 문맥 색상 토큰을 적용한다. 그런 다음 제품 코드에서 해당 컴포넌트를 layer 컴포넌트로 감싸 중첩된 층의 모습을 표현한다. 다른 층에서 사용하지 않는 컴포넌트에도 문맥 토큰을 사용해도 되며, 이를 권장한다.

<a id="designing-for-contextual-tokens"></a>

#### 문맥 토큰을 고려한 디자인

문맥 토큰은 코드에서만 제공하며 디자인 자료에는 포함되지 않는다. 디자이너는 자료를 만들 때 층 집합 토큰을 사용하되 명세와 치수 표시에 문맥 토큰을 함께 적을 수 있다. 층 집합 토큰을 문맥 토큰으로 바꾸려면 이름 끝의 숫자를 제거한다.

![문맥 토큰을 사용한 컴포넌트 명세의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/color-implementation-contextual-3.png)

<a id="inline-theming"></a>

## 영역별 테마

UI의 일부 영역에 페이지의 나머지 부분과 다른 테마가 필요할 때 영역별 테마를 사용한다. 별도 스타일이나 재정의 없이 테마를 서로 중첩할 수 있다.

제품에서는 UI 셸이나 측면 패널에 대비되는 테마를 적용하는 용도로 자주 사용한다. 특히 라이트 테마 제품이나 라이트 모드에서 흔하다. 예를 들어 페이지 대부분에는 White 테마를 적용하고 UI 셸과 오른쪽 측면 패널에는 Gray 100 테마를 적용할 수 있다. 이런 조합은 고대비를 만들어 작업 흐름의 강조와 집중을 도울 수 있다.

![영역별 테마의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/color-implementation-inline-1.png)

<a id="when-to-use-inline-theming"></a>

### 영역별 테마를 사용할 때

고대비처럼 색상 차이가 큰 경우에만 영역별 테마를 사용한다. 제품의 더 미묘한 색상 변화는 각 테마 안에서 층 구성 모델 토큰으로 처리한다. Gray 10 안에 White를, Gray 100 안에 Gray 90을 중첩해야 하는 경우는 드물다.

<a id="how-inline-theming-works"></a>

### 영역별 테마의 작동 방식

영역별 테마를 구현하려면 Carbon 색상 토큰과 테마를 사용해야 한다. 다른 테마를 적용할 영역에도 페이지의 나머지 부분처럼 Carbon 핵심 토큰을 적용한다. 그런 다음 대상 영역을 Theme 컴포넌트로 감싸 새로운 테마를 지정한다.

<a id="theme-component"></a>

#### Theme 컴포넌트

Theme 컴포넌트는 페이지 전체나 일부 영역에 사용할 테마를 지정한다. 주로 영역별 테마를 구현하여 특정 영역이 어떤 테마로 표시될지 정하는 데 사용한다.

Theme 컴포넌트의 자세한 지침은 [Storybook](https://react.carbondesignsystem.com/?path=/docs/components-theme--default#theme)을 참고한다.

```jsx
<Theme theme="g100">
  <ChildComponent />
</Theme>
```

<a id="designing-for-inline-theming"></a>

### 영역별 테마를 고려한 디자인

영역별 테마를 설계할 때는 다른 테마의 Figma 라이브러리 파일에서 프레임에 필요한 자료를 가져와야 한다. 자료는 라이브러리가 달라도 같은 토큰 이름을 사용하지만 값은 다르다. 디자인 산출물에 페이지의 어느 영역이 다른 테마를 사용할지 명시한다.

![영역별 테마의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/color-implementation-inline-2.png)

<a id="light-or-dark-mode"></a>

## 라이트·다크 모드

라이트·다크 모드는 사용자가 밝은 색상 중심의 UI와 어두운 색상 중심의 UI 중 하나를 선택하는 테마 설정이다. 밝은 배경과 어두운 글자 조합에서 어두운 배경과 밝은 글자 조합으로 UI가 자동 전환된다.

![영역별 테마의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/color-light-dark.png)

<a id="when-to-use-modes"></a>

### 모드를 제공할 때

IBM 제품에 라이트·다크 모드 전환을 반드시 제공해야 하는 것은 아니지만 적극 권장한다. 세부 사항에 대한 주의, 사용자 설정, 혁신을 앞서 적용하는 태도가 IBM을 경쟁 제품과 구별한다.

<a id="respecting-our-users-preferences"></a>

#### 사용자 선호 존중

대부분의 운영체제, 예를 들어 macOS, iOS, Windows, Android, Linux/GNOME 3는 라이트·다크 모드를 지원하며 웹사이트와 애플리케이션이 사용자 선호에 자동으로 맞출 수 있는 API를 제공한다. 많은 사용자가 다크 테마 IDE와 기기의 다크 모드에서 작업하기를 선호한다.

<a id="creating-optimal-user-conditions"></a>

#### 최적의 사용 조건 제공

일부 사용자에게 라이트·다크 모드 선택은 단순한 취향 이상의 의미가 있다. 일부 [연구](https://www.nngroup.com/articles/dark-mode/)에서는 시각 장애가 없는 사용자가 라이트 모드에서 더 나은 수행을 보이지만, 백내장과 관련 질환이 있는 사람에게는 다크 모드가 더 적합하다고 설명한다. 다크 모드는 빛을 덜 내므로 눈의 피로를 줄이고 두통과 편두통 예방에 도움이 될 수 있다.

<a id="how-modes-works"></a>

### 모드의 작동 방식

테마는 색상 토큰을 사용하여 각 테마에 필요한 값을 결정한다. UI가 모드 사이를 쉽게 전환할 수 있는 이유는 색상 토큰 때문이다. 제품 전반에 색상 토큰을 사용하지 않으면 라이트·다크 모드를 구현할 수 없다. 직접 적은 고정 값은 모드를 바꿔도 변하지 않는다.

<a id="light-mode"></a>

#### 라이트 모드

![라이트 모드의 대시보드](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/color-implementation-mode-light.png)

<a id="dark-mode"></a>

#### 다크 모드

![다크 모드의 대시보드](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/color-implementation-mode-dark.png)

<a id="designing-for-modes"></a>

### 모드를 고려한 디자인

Carbon 테마와 색상 토큰으로 라이트·다크 모드를 만들 수 있다. 제품에서는 라이트 테마인 White 또는 Gray 10 중 하나와 다크 테마인 Gray 100 또는 Gray 90 중 하나를 선택해야 한다. Carbon, PAL, 자체 제작 여부와 관계없이 모든 디자인과 컴포넌트의 색상 명세에는 Carbon 색상 토큰을 표시해야 한다. 디자인할 때 Carbon 자료 라이브러리의 색상 토큰 레이어 스타일을 사용하면 도움이 된다.

<a id="creating-a-mode-control"></a>

#### 모드 선택 컨트롤 만들기

모드는 사용자 선호이므로 제품 안에 테마 모드를 선택할 컨트롤을 제공해야 한다. 보통 표시 설정, 사용자 프로필, 계정 영역에 둔다. 현재 위치와 디자인은 제품 팀이 정한다. 원문은 IBM 제품의 모드 컨트롤에 관한 추가 지침과 디자인을 앞으로 제공할 수 있다고 설명한다.

![색상 모드 선택 컨트롤의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/color-modes-control.png)

IBM Cloud 베타에서는 헤더의 사용자 프로필 패널에서 테마 컨트롤에 접근한다(왼쪽). “Change theme” 링크는 테마 선호를 저장하는 모달을 연다(오른쪽).

<a id="inline-themes-with-modes"></a>

#### 모드와 영역별 테마의 조합

라이트·다크 모드에서도 영역별 테마를 조합할 수 있다. 모드에 따라 요소 사이의 영역별 대비를 다르게 구성해도 된다. 제품의 측면 패널이나 UI 셸을 라이트 모드에서는 고대비로, 다크 모드에서는 낮은 대비로 표시하는 경우가 흔하다. 이 관계는 [Theme 컴포넌트](https://react.carbondesignsystem.com/?path=/docs/components-theme--default)로 코드에 연결할 수 있다. 툴팁처럼 inverse 토큰으로 만든 작은 컴포넌트는 모드를 바꿔도 고대비를 유지해야 한다.

![색상 모드 선택 컨트롤의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/color-light-dark-inline.png)

Gray 100 패널에 영역별 테마를 적용한 라이트 모드(왼쪽)와 영역별 테마가 없는 다크 모드(오른쪽)

<a id="consider-illustrations"></a>

#### 일러스트레이션 고려

모드 사이에서 일러스트레이션과 픽토그램 같은 이미지의 색상이 바뀌는 점을 고려해야 한다. 그렇지 않으면 한 모드의 이미지 대비가 다른 모드보다 지나치게 높아질 수 있다. 가능하면 SVG 코드의 토큰을 사용하거나 PNG를 직접 교체하여 모드에 맞는 자료로 완전히 바꾼다. 교체가 불가능할 때는 투명 배경 이미지를 사용하는 것이 간단한 대안이다.

##### 올바른 예

![라이트 테마 일러스트레이션을 사용하는 밝은 UI](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/light-dark-mode-do-1.png)

라이트 테마의 일러스트레이션에는 밝은 색상의 자료, 명도, 배경을 사용한다. 가장 좋은 해결 방법이다.

##### 올바른 예

![다크 테마 일러스트레이션을 사용하는 어두운 UI](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/light-dark-mode-do-2.png)

다크 테마의 일러스트레이션에는 어두운 색상의 자료, 명도, 배경을 사용한다. 가장 좋은 해결 방법이다.

##### 잘못된 예

![흰 배경이 있는 밝은 일러스트레이션을 사용하는 어두운 UI](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/light-dark-mode-dont-1.png)

모드 전환 시 색상 배경이 있는 이미지를 사용하지 않는다. 반대 모드에서 이미지가 어색하게 분리되고 대비가 지나치게 높아진다.

##### 올바른 예

![어두운 배경 위에 밝은 테마 일러스트레이션을 사용하는 어두운 UI](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/light-dark-mode-do-3.png)

두 모드에 사용할 이미지가 하나뿐이면 투명 배경 이미지를 사용하고 컨테이너 배경색을 모드에 맞게 바꾼다. 허용할 수 있는 해결 방법이다.
