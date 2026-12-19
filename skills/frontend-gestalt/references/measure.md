# 렌더링된 웹 요소의 간격

화면이 열려 있고 기존 Playwright를 쓸 수 있을 때만 `scripts/measure-group.cjs`를 사용한다. 자동 실행이나 신규 설치가 필요 없다. 네이티브 앱과 스크린샷에는 적용하지 않는다. 브라우저가 없으면 선언된 수치와 실측을 구분한다.

Node.js에서 `skillDir`은 SKILL.md가 들어 있는 폴더의 절대 경로, `page`는 대상 페이지로 설정한다. 글꼴과 레이아웃이 안정된 뒤 실제 DOM에 맞는 고유 선택자를 쓴다. 아래 예시는 비동기 함수 안에서 실행한다.

```js
const path = require('node:path');
const measure = require(path.join(skillDir, 'scripts', 'measure-group.cjs'));
await page.evaluate(() => document.fonts.ready.then(() => true));
const pair = {anchor: 'label[for="email"]', related: '#email', axis: 'y'};
const distance = await page.evaluate(measure, pair);
const comparison = await page.evaluate(measure, {...pair, other: '#username'});
```

- 한 간격만 물으면 첫 호출만, 인접 항목과 비교하면 둘째 호출만 쓴다. `axis`는 세로 `y`, 가로 `x`다. 각 선택자는 같은 문서 안에서 서로 다른 대상 하나씩만 가리킨다.
- `inside.gapPx`는 기준과 짝의 테두리 상자 사이 거리다. `aligned`가 false이면 축에 맞지 않고 `overlaps`가 true이면 겹친다. 두 경우 모두 0을 붙어 있는 여백으로 단정하지 않는다.
- `other`를 생략하면 `outside`와 `extraSeparationPx`는 null이고 `comparable`은 false다. 상대 비교에서는 `comparable`이 true일 때만 바깥 간격에서 안쪽 간격을 뺀 차이를 쓴다. 안쪽 18px, 바깥 6px면 −12px다. 혼동 후보가 더 가까우며 의미가 틀렸는지는 화면과 함께 판단한다.
- CSS 픽셀 기준으로 화면 폭과 검사 상태를 함께 밝힌다. 가려짐, 잘린 글자, 그림자, 시각적 의미는 이 수치로 알 수 없다. 중복 대상은 선택자를 좁힌다. 프레임은 해당 프레임에서 실행하며 Shadow DOM 내부는 직접 지원하지 않는다.
