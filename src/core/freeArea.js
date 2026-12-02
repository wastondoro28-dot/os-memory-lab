/**
 * 释放与相邻合并
 * 负责人：成员三　规范：docs/spec.md 第 3.2、5 节
 *
 * 要点：先校验（不存在/已释放/从未分配都归 bad_id），失败时原状态深相等返回；
 * 释放后与左邻、右邻的空闲块合并，一次释放最多两次合并。
 */

/**
 * @param {import('./model.js').MemState} state
 * @param {number} id
 * @returns {{ ok: boolean, state: import('./model.js').MemState, reason?: string, detail?: string }}
 */
export function free(state, id) {
  throw new Error('TODO(成员三): free 未实现，见 docs/spec.md 第 3.2 节');
}
