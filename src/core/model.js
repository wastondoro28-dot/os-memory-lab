/**
 * 块模型与不变量检查
 * 负责人：成员一　规范：docs/spec.md 第 2、6 节
 *
 * @typedef {{ id: number|null, start: number, size: number, state: 'free'|'used' }} Block
 * @typedef {{ size: number, blocks: Block[] }} MemState
 * @typedef {{ ok: boolean, violations: { rule: string, at: number, detail: string }[] }} InvariantReport
 */

/** 建初始状态：整块空闲（spec 第 2 节） */
export function createState(size) {
  if (!Number.isInteger(size) || size <= 0) {
    throw new Error(`createState: size 必须是正整数，收到 ${size}`);
  }
  return { size, blocks: [{ id: null, start: 0, size, state: 'free' }] };
}

/** 深拷贝块数组，避免调用方拿到内部引用后再改动 */
export function cloneBlocks(blocks) {
  return blocks.map((b) => ({ ...b }));
}

/** 按 id 找 used 块的下标，找不到返回 -1 */
export function indexOfBlock(blocks, id) {
  return blocks.findIndex((b) => b.state === 'used' && b.id === id);
}

/** 空闲块的起始地址列表，调试与 UI 用 */
export function freeBlocks(blocks) {
  return blocks.filter((b) => b.state === 'free');
}

/**
 * 检查 I1–I4（spec 第 6 节）
 * @param {MemState} state
 * @returns {InvariantReport}
 */
export function checkInvariants(state) {
  throw new Error('TODO(成员一): checkInvariants 未实现，见 docs/spec.md 第 6 节');
}
