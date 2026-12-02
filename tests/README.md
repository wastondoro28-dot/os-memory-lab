# 测试

用 Node 内置测试框架，零依赖：

```bash
node --test tests/
```

## 约定

- 一个文件测一个模块：`tests/model.test.js`、`tests/firstFit.test.js`、`tests/bestFit.test.js`、`tests/free.test.js`、`tests/metrics.test.js`。
- 每个用例名写清**断言的是什么**，例如 `test('失败申请不改变状态', ...)`，不写 `test('case 3', ...)`。
- 每次操作后调用 `checkInvariants`，断言 `ok === true`。
- 除正常用例外，必须有：
  - 3 条不变量的**反例**（构造坏状态，确认检查器报得出）
  - 失败操作前后的状态**深相等**
  - 重复释放、非法 id、非法 size 都返回对应 `reason`

## 最小示例

```js
import test from 'node:test';
import assert from 'node:assert/strict';
import { createState, checkInvariants } from '../src/core/model.js';
import { alloc } from '../src/core/allocator.js';

test('首次适应选低地址第一个够大的空闲块', () => {
  const s = createState(64);
  const r = alloc(s, 8, 1, 'first');
  assert.equal(r.ok, true);
  assert.deepEqual(r.state.blocks.map((b) => [b.start, b.size, b.state]), [
    [0, 8, 'used'],
    [8, 56, 'free'],
  ]);
  assert.equal(checkInvariants(r.state).ok, true);
});
```
