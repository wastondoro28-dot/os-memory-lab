/**
 * 指标
 * 负责人：成员三　规范：docs/spec.md 第 7 节
 *
 * 四个指标分开报告，禁止合成"利用率"之类的单一数字。
 */

/**
 * @param {import('./model.js').MemState} state
 * @returns {{ freeTotal: number, maxFreeBlock: number, freeBlockCount: number, usedTotal: number }}
 */
export function metrics(state) {
  throw new Error('TODO(成员三): metrics 未实现，见 docs/spec.md 第 7 节');
}
