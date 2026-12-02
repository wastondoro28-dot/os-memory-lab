/**
 * 申请：校验 → 选块 → 切分
 * 负责人：成员一　规范：docs/spec.md 第 3.1、4、5 节
 */
import { pickFirstFit } from './firstFit.js';
import { pickBestFit } from './bestFit.js';

/** 策略标识，UI 与测试都用这里的常量，不要写字面量 */
export const STRATEGIES = ['first', 'best'];

/**
 * 按策略选候选空闲块下标，无候选返回 -1
 * @param {import('./model.js').Block[]} blocks
 * @param {number} request
 * @param {'first'|'best'} strategy
 */
export function pickCandidate(blocks, request, strategy = 'first') {
  if (strategy === 'first') return pickFirstFit(blocks, request);
  if (strategy === 'best') return pickBestFit(blocks, request);
  throw new Error(`pickCandidate: 未知策略 ${strategy}`);
}

/**
 * @param {import('./model.js').MemState} state
 * @param {number} size
 * @param {number} id
 * @param {'first'|'best'} strategy
 * @returns {{ ok: boolean, state: import('./model.js').MemState, blockId?: number, reason?: string, detail?: string }}
 */
export function alloc(state, size, id, strategy = 'first') {
  throw new Error('TODO(成员一): alloc 未实现，见 docs/spec.md 第 3.1 节');
}
