# Button — 버튼 / 사양 (specifications)

- 원문: [button / specifications](https://www.carbondesignsystem.com/building-blocks/core/components/button/specifications)
- 원문 갱신일: 2026-10-15
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

버튼은 행동을 시작할 때 사용한다. 버튼 라벨은 사용자가 버튼과 상호작용하면 어떤 행동이 일어나는지 나타낸다.

<a id="color"></a>

## 색상

<a id="primary-button-color"></a>

### Primary 버튼 색상

| 요소     | 속성             | 색상 토큰         |
| -------- | ---------------- | ----------------- |
| 라벨     | text-color       | `$text-on-color`  |
| 아이콘   | svg              | `$icon-on-color`  |
| 컨테이너 | background-color | `$button-primary` |

**아이콘이 있는 버튼**

![Primary 버튼 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button-style-primary-1.png)

**아이콘 전용 버튼**

![Primary 아이콘 전용 버튼 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button-style-primary-icon-only-1.png)

<a id="primary-button-interactive-state-color"></a>

#### Primary 버튼 상호작용 상태 색상

| 상태        | 요소     | 속성             | 색상 토큰                 |
| ----------- | -------- | ---------------- | ------------------------- |
| 마우스 올림 | 컨테이너 | background-color | `$button-primary-hover`   |
| 포커스      | 컨테이너 | border           | `$focus`                  |
|             |          | inset            | `$focus-inset`            |
| 누름        | 컨테이너 | background-color | `$button-primary-active`  |
| 비활성      | 라벨     | text-color       | `$text-on-color-disabled` |
|             | 아이콘   | svg              | `$icon-on-color-disabled` |
|             | 컨테이너 | background-color | `$button-disabled`        |

**아이콘이 있는 버튼**

![Primary 버튼 상호작용 상태 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button-style-primary-interactive-states-1.png)

**아이콘 전용 버튼**

![Primary 아이콘 전용 버튼 상호작용 상태 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button-style-primary-icon-only-interactive-states-1.png)

<a id="secondary-button-color"></a>

### Secondary 버튼 색상

| 요소     | 속성             | 색상 토큰           |
| -------- | ---------------- | ------------------- |
| 라벨     | text-color       | `$text-on-color`    |
| 아이콘   | svg              | `$icon-on-color`    |
| 컨테이너 | background-color | `$button-secondary` |

**아이콘이 있는 버튼**

![Secondary 버튼 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button-style-secondary-1.png)

**아이콘 전용 버튼**

![Secondary 아이콘 전용 버튼 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button-style-secondary-icon-only-1.png)

<a id="secondary-button-interactive-state-color"></a>

#### Secondary 버튼 상호작용 상태 색상

| 상태        | 요소     | 속성             | 색상 토큰                  |
| ----------- | -------- | ---------------- | -------------------------- |
| 마우스 올림 | 컨테이너 | background-color | `$button-secondary-hover`  |
| 포커스      | 컨테이너 | border           | `$focus`                   |
|             |          | inset            | `$focus-inset`             |
| 누름        | 컨테이너 | background-color | `$button-secondary-active` |
| 비활성      | 라벨     | text-color       | `$text-on-color-disabled`  |
|             | 아이콘   | svg              | `$icon-on-color-disabled`  |
|             | 컨테이너 | background-color | `$button-disabled`         |

**아이콘이 있는 버튼**

![Secondary 버튼 상호작용 상태 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button-style-secondary-interactive-states.png)

**아이콘 전용 버튼**

![Secondary 아이콘 전용 버튼 상호작용 상태 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button-style-secondary-icon-only-interactive-states-1.png)

<a id="tertiary-button-color"></a>

### Tertiary 버튼 색상

| 요소     | 속성             | 색상 토큰          |
| -------- | ---------------- | ------------------ |
| 라벨     | text-color       | `$button-tertiary` |
| 아이콘   | svg              | `$button-tertiary` |
| 컨테이너 | background-color | transparent        |
|          | border           | `$button-tertiary` |

**아이콘이 있는 버튼**

![Tertiary 버튼 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button-style-tertiary-1.png)

**아이콘 전용 버튼**

![Tertiary 아이콘 전용 버튼 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button-style-tertiary-icon-only-1.png)

<a id="tertiary-button-interactive-state-color"></a>

#### Tertiary 버튼 상호작용 상태 색상

| 상태        | 요소     | 속성             | 색상 토큰                 |
| ----------- | -------- | ---------------- | ------------------------- |
| 마우스 올림 | 라벨     | text-color       | `$text-inverse`           |
|             | 아이콘   | svg              | `$icon-inverse`           |
|             | 컨테이너 | background-color | `$button-tertiary-hover`  |
| 포커스      | 컨테이너 | background-color | `$button-tertiary`        |
|             |          | border           | `$focus`                  |
|             |          | inset            | `$focus-inset`            |
| 누름        | 라벨     | text-color       | `$text-inverse`           |
|             | 아이콘   | svg              | `$icon-inverse`           |
|             | 컨테이너 | background-color | `$button-tertiary-active` |
| 비활성      | 라벨     | text-color       | `$text-disabled`          |
|             | 아이콘   | svg              | `$icon-disabled`          |
|             | 컨테이너 | background-color | transparent               |
|             |          | border           | `$button-disabled`        |

**아이콘이 있는 버튼**

![Tertiary 버튼 상호작용 상태 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button-style-tertiary-interactive-states-2.png)

**아이콘 전용 버튼**

![Tertiary 아이콘 전용 버튼 상호작용 상태 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button-style-tertiary-icon-only-interactive-states-1.png)

<a id="ghost-button-color"></a>

### Ghost 버튼 색상

<a id="ghost-button-color"></a>

#### Ghost 버튼 색상

| 요소     | 속성             | 색상 토큰       |
| -------- | ---------------- | --------------- |
| 라벨     | text-color       | `$link-primary` |
| 아이콘   | svg              | `$link-primary` |
| 컨테이너 | background-color | transparent     |

<a id="ghost-icon-only-button-color"></a>

#### Ghost 아이콘 전용 버튼 색상

| 요소     | 속성             | 색상 토큰       |
| -------- | ---------------- | --------------- |
| 아이콘   | svg              | `$icon-primary` |
| 컨테이너 | background-color | transparent     |

**아이콘이 있는 버튼**

![Ghost 버튼 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button-style-ghost-1.png)

**아이콘 전용 버튼**

![Ghost 아이콘 전용 버튼 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button-style-ghost-icon-only-1.png)

<a id="ghost-button-interactive-state-color"></a>

#### Ghost 버튼 상호작용 상태 색상

| 상태        | 요소     | 속성             | 색상 토큰             |
| ----------- | -------- | ---------------- | --------------------- |
| 마우스 올림 | 라벨     | text-color       | `$link-primary-hover` |
|             | 아이콘   | svg              | `$link-primary-hover` |
|             | 컨테이너 | background-color | `$background-hover`   |
| 포커스      | 컨테이너 | background-color | `$focus`              |
| 누름        | 컨테이너 | background-color | `$background-hover`   |
| 비활성      | 라벨     | text-color       | `$text-disabled`      |
|             | 아이콘   | svg              | `$icon-disabled`      |

<a id="ghost-icon-only-button-interactive-state-color"></a>

#### Ghost 아이콘 전용 버튼 상호작용 상태 색상

| 상태        | 요소     | 속성             | 색상 토큰            |
| ----------- | -------- | ---------------- | -------------------- |
| 마우스 올림 | 컨테이너 | background-color | `$background-hover`  |
| 포커스      | 컨테이너 | border           | `$focus`             |
| 누름        | 컨테이너 | background-color | `$background-active` |
| 비활성      | 아이콘   | svg              | `$icon-disabled`     |

**아이콘이 있는 버튼**

![Ghost 버튼 상호작용 상태 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button-style-ghost-interactive-states.png)

**아이콘 전용 버튼**

![Ghost 아이콘 전용 버튼 상호작용 상태 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button-style-ghost-icon-only-interactive-states.png)

<a id="danger-primary-button-color"></a>

### Danger primary 버튼 색상

| 요소     | 속성             | 색상 토큰                |
| -------- | ---------------- | ------------------------ |
| 라벨     | text-color       | `$text-on-color`         |
| 아이콘   | svg              | `$icon-on-color`         |
| 컨테이너 | background-color | `$button-danger-primary` |

![Danger primary 버튼 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button-style-danger-primary-1.png)

_Danger primary 버튼 색상_

<a id="danger-primary-button-interactive-state-color"></a>

#### Danger primary 버튼 상호작용 상태 색상

| 상태        | 요소     | 속성             | 색상 토큰                 |
| ----------- | -------- | ---------------- | ------------------------- |
| 마우스 올림 | 컨테이너 | background-color | `$button-danger-hover`    |
| 포커스      | 컨테이너 | border           | `$focus`                  |
|             |          | inset            | `$focus-inset`            |
| 누름        | 컨테이너 | background-color | `$button-danger-active`   |
| 비활성      | 라벨     | text-color       | `$text-on-color-disabled` |
|             | 아이콘   | svg              | `$icon-on-color-disabled` |
|             | 컨테이너 | background-color | `$button-disabled`        |

![Danger primary 버튼 상호작용 상태 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button-style-danger-primary-interactive-states-1.png)

_Danger primary 버튼 상호작용 상태 색상_

<a id="danger-tertiary-button-color"></a>

### Danger tertiary 버튼 색상

| 요소     | 속성       | 색상 토큰                  |
| -------- | ---------- | -------------------------- |
| 라벨     | text-color | `$button-danger-secondary` |
| 아이콘   | svg        | `$button-danger-secondary` |
| 컨테이너 | border     | `$button-danger-secondary` |

![Danger tertiary 버튼 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button-style-danger-tertiary-1.png)

_Danger tertiary 버튼 색상_

<a id="danger-tertiary-button-interactive-state-color"></a>

#### Danger tertiary 버튼 상호작용 상태 색상

| 상태        | 요소     | 속성             | 색상 토큰               |
| ----------- | -------- | ---------------- | ----------------------- |
| 마우스 올림 | 라벨     | text-color       | `$text-on-color`        |
|             | 아이콘   | svg              | `$icon-on-color`        |
|             | 컨테이너 | background-color | `$button-danger-hover`  |
| 포커스      |          | border           | `$focus`                |
|             |          | inset            | `$focus-inset`          |
| 누름        | 라벨     | text-color       | `$text-on-color`        |
|             | 아이콘   | svg              | `$icon-on-color`        |
|             | 컨테이너 | background-color | `$button-danger-active` |
| 비활성      | 라벨     | text-color       | `$text-disabled`        |
|             | 아이콘   | svg              | `$icon-disabled`        |
|             | 컨테이너 | background-color | `$button-disabled`      |

![Danger tertiary 버튼 상호작용 상태 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button-style-danger-tertiary-interactive-states-1.png)

_Danger tertiary 버튼 상호작용 상태 색상_

<a id="danger-ghost-button-color"></a>

### Danger ghost 버튼 색상

| 요소     | 속성             | 색상 토큰                  |
| -------- | ---------------- | -------------------------- |
| 라벨     | text-color       | `$button-danger-secondary` |
| 아이콘   | svg              | `$button-danger-secondary` |
| 컨테이너 | background-color | transparent                |

![Danger ghost 버튼 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button-style-danger-ghost-1.png)

_Danger ghost 버튼 색상_

<a id="danger-ghost-button-interactive-state-color"></a>

#### Danger ghost 버튼 상호작용 상태 색상

| 상태        | 요소     | 속성             | 색상 토큰               |
| ----------- | -------- | ---------------- | ----------------------- |
| 마우스 올림 | 라벨     | text-color       | `$text-on-color`        |
|             | 아이콘   | svg              | `$icon-on-color`        |
|             | 컨테이너 | background-color | `$button-danger-hover`  |
| 포커스      |          | border           | `$focus`                |
|             |          | inset            | `$focus-inset`          |
| 누름        | 라벨     | text-color       | `$text-on-color`        |
|             | 아이콘   | svg              | `$icon-on-color`        |
|             | 컨테이너 | background-color | `$button-danger-active` |
| 비활성      | 라벨     | text-color       | `$text-disabled`        |
|             | 아이콘   | svg              | `$icon-disabled`        |
|             | 컨테이너 | background-color | `$button-disabled`      |

![Danger ghost 버튼 상호작용 상태 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button-style-danger-ghost-interactive-states-1.png)

_Danger ghost 버튼 상호작용 상태 색상_

<a id="typography"></a>

## 글자

버튼 라벨은 문장형 대소문자로 쓴다. 구의 첫 단어와 고유 명사만 대문자로 쓴다.

| 요소                   | 글자 크기(px/rem) | 글자 굵기     | 글자 토큰          |
| ---------------------- | ----------------- | ------------- | ------------------ |
| 버튼 라벨              | 14 / 0.875        | Regular / 400 | `$body-compact-01` |
| 버튼 라벨 (expressive) | 16 / 1            | Regular / 400 | `$body-compact-02` |

<a id="structure"></a>

## 구조

Primary, Secondary, Tertiary, Danger primary, Danger tertiary 버튼은 같은 구조 치수를 따른다. 버튼의 테두리에서 16px / 1rem 안에는 라벨이나 어떤 요소도 둘 수 없다. 아이콘이 있는 버튼은 버튼 라벨과 아이콘 사이가 16px / 1rem 이상이어야 한다. 아이콘이 있는 버튼 두 개 이상이 함께 나타나는 경우를 수용하기 위해서다.

<a id="button-structure"></a>

### 버튼 구조

| 요소               | 속성                        | px / rem | 간격 토큰     |
| ------------------ | --------------------------- | -------- | ------------- |
| 아이콘이 없는 버튼 | padding-left                | 16 / 1   | `$spacing-05` |
|                    | padding-right               | 64 / 4   | `$spacing-10` |
| 아이콘이 있는 버튼 | padding-left, padding-right | 16 / 1   | `$spacing-05` |
|                    | spacing                     | 32 / 2   | `$spacing-07` |
| 아이콘 전용 버튼   | padding-left, padding-right | 16 / 1   | `$spacing-05` |
| 아이콘             | svg                         | 16 x 16  | –             |
| 아이콘: expressive | size                        | 20 x 20  | –             |
| 포커스             | box-shadow: inset           | 1px      | –             |

![버튼 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button-style-structure-1.png)

_버튼의 구조 치수 | px / rem_

<a id="ghost-button-structure"></a>

### Ghost 버튼 구조

Ghost 버튼과 Danger ghost 버튼은 같은 구조 치수를 따른다.

| 요소                     | 속성                        | px / rem | 간격 토큰     |
| ------------------------ | --------------------------- | -------- | ------------- |
| 아이콘이 없는 Ghost 버튼 | padding-left, padding-right | 16 / 1   | `$spacing-05` |
| 아이콘이 있는 Ghost 버튼 | spacing                     | 8 / 0.5  | `$spacing-03` |
| Ghost 아이콘 전용 버튼   | padding-left, padding-right | 16 / 1   | `$spacing-05` |

![Ghost 버튼 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button-style-structure-ghost-1.png)

_Ghost 버튼의 구조 치수 | px / rem_

<a id="button-groups-structure"></a>

### 버튼 그룹 구조

다음 사양은 어떤 버튼 컴포넌트에도 내장되어 있지 않다. 하지만 디자인에서 버튼 사이의 알맞은 거리로 권장한다.

버튼 그룹에서 Primary 버튼은 묶음의 바깥쪽에, Secondary 버튼은 안쪽에 둔다.

| 요소      | 속성                      | px / rem | 간격 토큰     |
| --------- | ------------------------- | -------- | ------------- |
| 버튼 그룹 | border (fluid)            | 1px      | –             |
|           | spacing (fixed)           | 16px     | `$spacing-05` |
|           | margin-left, margin-right | 0        | –             |

![버튼 그룹 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button-style-structure-button-groups.png)

_버튼 그룹의 구조 치수 | px / rem_

<a id="size"></a>

## 크기

버튼 크기는 일곱 가지다. **extra small, small, medium, large(productive), large(expressive), extra large**, **2XL**이다. large(expressive) 버튼은 편집과 디지털 마케팅 경험에서 쓴다. 크기별 사용 사례는 사용 지침 탭의 [버튼 크기](guidelines.md#button-sizes)를 참고한다.

#button-groups에서 서로 다른 버튼 크기를 섞지 않기를 권장한다.

| 변형                   | 크기               | 높이(px / rem) |
| ---------------------- | ------------------ | -------------- |
| 버튼                   | Extra small        | 24 / 1.5       |
|                        | Small              | 32 / 2         |
|                        | Medium             | 40 / 2.5       |
|                        | Large (productive) | 48 / 3         |
|                        | Large (expressive) | 48 / 3         |
| 가장자리까지 닿는 버튼 | Extra large        | 64 / 4         |
|                        | 2XL                | 80 / 5         |

![버튼 크기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button-style-sizes-1.png)

_버튼 크기_
