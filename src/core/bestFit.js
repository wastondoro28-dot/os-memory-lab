/**
 * 最佳适应
 * 负责人：成员二　规范：docs/spec.md 第 4 节
 *
 * 规则：所有 size >= request 的空闲块中取最小者；同大小取 start 最小者（低地址）。
 * 注意：这里的"最佳"只针对这一次申请，不代表整体效果最好——报告里要说明这一点。
 */

/**
 * @param {import('./model.js').Block[]} blocks
 * @param {number} request
 * @returns {number} 选中块的下标，没有合适块返回 -1
 */
export function pickBestFit(blocks, request) {
  throw new Error('TODO(成员二): pickBestFit 未实现');
}
