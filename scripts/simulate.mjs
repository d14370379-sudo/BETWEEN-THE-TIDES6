// 劇情模擬：檢查死路、隨機遊玩分佈、以及各結局是否可達
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const engine = await import(pathToFileURL(join(root, "client/src/game/engine.ts")).href);
const { SCRIPT } = await import(pathToFileURL(join(root, "client/src/game/script/index.ts")).href);
const { ENDINGS } = await import(pathToFileURL(join(root, "client/src/game/endings.ts")).href);

const { createInitialState, getNode, advance, choose, enterNode, isChoiceAvailable } = engine;

// 1) 死路檢查
const dead = [];
for (let i = 0; i < SCRIPT.length; i += 1) {
  const node = SCRIPT[i];
  if (node.kind === "ending") continue;
  if (node.kind === "say" || node.kind === "card") {
    if (node.next) continue;
    if (i === SCRIPT.length - 1) dead.push(`${node.id}（陣列末端）`);
  }
}
console.log(`節點 ${SCRIPT.length}｜死路 ${dead.length}`);
if (dead.length) console.log(dead.join("\n"));

function play(pick, limit = 4000) {
  let state = createInitialState();
  let steps = 0;
  while (!state.endingId && steps < limit) {
    const node = getNode(state.nodeId);
    if (node.kind === "choice") {
      const avail = node.options.map((o, i) => (isChoiceAvailable(o, state) ? i : -1)).filter((i) => i >= 0);
      let index = pick(node, state);
      if (!avail.includes(index)) index = avail[0] ?? 0;
      state = choose(state, Math.max(0, Math.min(node.options.length - 1, index))).state;
    } else {
      const next = advance(state);
      if (next.nodeId === state.nodeId) return { state, stuck: state.nodeId };
      state = next;
    }
    steps += 1;
  }
  return { state, steps };
}

// 2) 隨機遊玩
const counts = {};
const stuck = new Set();
let rng = 20261120;
function random() {
  rng = (rng * 1103515245 + 12345) & 0x7fffffff;
  return rng / 0x7fffffff;
}
for (let i = 0; i < 4000; i += 1) {
  const { state, stuck: s } = play((node) => Math.floor(random() * node.options.length));
  if (s) stuck.add(s);
  const key = state.endingId ?? "NO_ENDING";
  counts[key] = (counts[key] ?? 0) + 1;
}
console.log("\n隨機遊玩 4000 次結局分佈：");
Object.entries(counts)
  .sort((a, b) => b[1] - a[1])
  .forEach(([k, v]) => console.log(`  ${k.padEnd(14)} ${v}`));
if (stuck.size) console.log("卡住節點：", [...stuck].join(", "));

// 3) 針對性遊玩：最大化單一角色好感，驗證各路線
function greedy(target) {
  return play((node) => {
    let best = 0;
    let bestScore = -1e9;
    node.options.forEach((opt, i) => {
      const gain = opt.effects?.aff?.[target] ?? 0;
      const creation = opt.effects?.creation ?? 0;
      const score = gain * 10 + creation;
      if (score > bestScore) {
        bestScore = score;
        best = i;
      }
    });
    return best;
  });
}

console.log("\n單一角色最大化：");
["jitang", "luzhao", "jiangyan"].forEach((t) => {
  const { state } = greedy(t);
  console.log(
    `  ${t.padEnd(9)} → ${String(state.endingId).padEnd(14)} 好感 ${JSON.stringify(state.affection)} 創作 ${state.creation} 旗標 ${Object.keys(state.flags).join(",")}`,
  );
});

// 4) 平衡型：三人平均
const balanced = play((node) => {
  let best = 0;
  let bestScore = -1e9;
  node.options.forEach((opt, i) => {
    const aff = opt.effects?.aff ?? {};
    const total = (aff.jitang ?? 0) + (aff.luzhao ?? 0) + (aff.jiangyan ?? 0);
    const score = total + (opt.effects?.creation ?? 0) * 0.8;
    if (score > bestScore) {
      bestScore = score;
      best = i;
    }
  });
  return best;
});
console.log(
  `\n平衡型 → ${balanced.state.endingId} 好感 ${JSON.stringify(balanced.state.affection)} 創作 ${balanced.state.creation}`,
);

// 5) 全部負面
const negative = play((node) => {
  let best = 0;
  let bestScore = 1e9;
  node.options.forEach((opt, i) => {
    const aff = opt.effects?.aff ?? {};
    const total = (aff.jitang ?? 0) + (aff.luzhao ?? 0) + (aff.jiangyan ?? 0);
    const score = total + (opt.effects?.creation ?? 0);
    if (score < bestScore) {
      bestScore = score;
      best = i;
    }
  });
  return best;
});
console.log(`負面型 → ${negative.state.endingId} 好感 ${JSON.stringify(negative.state.affection)} 創作 ${negative.state.creation}`);

const reached = new Set(Object.keys(counts));
console.log("\n隨機遊玩未觸及的結局：", ENDINGS.filter((e) => !reached.has(e.id)).map((e) => e.name).join("、") || "無");
