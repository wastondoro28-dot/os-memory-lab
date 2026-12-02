/**
 * 案例执行器：把案例 + 策略跑成完整轨迹
 * 负责人：成员五（呈现与回放）/ 全组共用
 * 规范：docs/spec.md 第 8、9 节
 *
 * 这一层只做编排，不含算法。页面、测试、报告附录都从这里取轨迹，
 * 保证"人工推演表、页面回放、报告数据"三者同源。
 */
import { createState, cloneBlocks } from './model.js';
import { alloc } from './allocator.js';
import { free } from './freeArea.js';
import { metrics } from './metrics.js';

/**
 * @param {{ caseId: string, size: number, ops: object[] }} caseObj
 * @param {'first'|'best'} strategy
 * @returns {{ caseId: string, strategy: string, trace: object[], final: object }}
 */
export function runCase(caseObj, strategy = 'first') {
  let state = createState(caseObj.size);
  const trace = [snapshot(0, { op: 'init' }, state)];

  caseObj.ops.forEach((op, i) => {
    const r =
      op.op === 'alloc' ? alloc(state, op.size, op.id, strategy) : free(state, op.id);
    state = r.state;
    trace.push(
      snapshot(i + 1, { ...op, ok: r.ok, reason: r.reason ?? null, blockId: r.blockId ?? null }, state),
    );
  });

  return { caseId: caseObj.caseId, strategy, trace, final: state };
}

/** 一步操作之后的快照（spec 第 8 节） */
function snapshot(step, r, state) {
  return {
    step,
    op: r.op,
    id: r.id ?? null,
    size: r.size ?? null,
    ok: r.ok ?? true,
    reason: r.reason ?? null,
    blockId: r.blockId ?? null,
    blocks: cloneBlocks(state.blocks),
    metrics: metrics(state),
  };
}
