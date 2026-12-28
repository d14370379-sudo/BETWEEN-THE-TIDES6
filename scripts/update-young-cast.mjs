import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const charactersPath = path.join(root, "client/src/game/characters.ts");
let c = fs.readFileSync(charactersPath, "utf8");
const replacements = [
  ["fKF1qdMQS5HC7jwlKxVoXD/image-1.webp", "PPVWBc7wSSxkxgZiLi1tzB/image-1.webp"],
  ["fKF1qdMQS5HC7jwlKxVoXD/image-2.webp", "PPVWBc7wSSxkxgZiLi1tzB/image-2.webp"],
  ["fKF1qdMQS5HC7jwlKxVoXD/image-3.webp", "PPVWBc7wSSxkxgZiLi1tzB/image-3.webp"],
  ["fKF1qdMQS5HC7jwlKxVoXD/image-4.webp", "PPVWBc7wSSxkxgZiLi1tzB/image-4.webp"],
  ['name: "顧行舟"', 'name: "Evan Gu"'],
  ['reading: "GU XING-ZHOU"', 'reading: "EVAN GU"'],
  ['age: 30', 'age: 22'],
  ['name: "紀棠"', 'name: "Theo Ji"'],
  ['reading: "JI TANG"', 'reading: "THEO JI"'],
  ['age: 33', 'age: 24'],
  ['name: "陸昭"', 'name: "Leon Lu"'],
  ['reading: "LU ZHAO"', 'reading: "LEON LU"'],
  ['age: 26', 'age: 20'],
  ['name: "江晏"', 'name: "Adrian Jiang"'],
  ['reading: "JIANG YAN"', 'reading: "ADRIAN JIANG"'],
  ['age: 37', 'age: 24'],
  ['name: "程嶼"', 'name: "Julian Cheng"'],
  ['reading: "CHENG YU"', 'reading: "JULIAN CHENG"'],
  ['age: 29', 'age: 23'],
  ['二十五歲', '十九歲'],
  ['二十七歲', '二十一歲'],
  ['二十六歲進入市交，三十二歲升首席', '二十歲進入市交，二十三歲升首席'],
  ['二十歲開始以「ZHAO」的名義發表電子樂，在國外小廠牌發過三張 EP，硯港沒有人知道。二十四歲被紀棠介紹進市交', '十八歲開始以「LEON」的名義發表電子樂，在國外小廠牌發過三張 EP，硯港沒有人知道。十九歲被 Theo 介紹進市交'],
  ['當過十年樂評', '從學生時代就寫樂評'],
  ['二十三歲出道，二十五歲與顧行舟組成搭檔', '十八歲出道，二十歲與 Evan Gu 組成搭檔'],
  ['二十七歲那年', '二十二歲那年'],
];
for (const [from, to] of replacements) c = c.split(from).join(to);
c = c.replace('name: "紀棠"', 'name: "Theo Ji"');
c = c.replace('name: "陸昭"', 'name: "Leon Lu"');
c = c.replace('name: "江晏"', 'name: "Adrian Jiang"');
c = c.replace('name: "顧行舟"', 'name: "Evan Gu"');
fs.writeFileSync(charactersPath, c);

const scriptDir = path.join(root, "client/src/game/script");
function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const p = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(p) : [p];
  });
}
const nameMap = [
  ["顧行舟", "Evan"],
  ["紀棠", "Theo"],
  ["陸昭", "Leon"],
  ["江晏", "Adrian"],
  ["程嶼", "Julian"],
];
for (const file of walk(scriptDir).filter((p) => p.endsWith(".ts"))) {
  let s = fs.readFileSync(file, "utf8");
  for (const [from, to] of nameMap) s = s.split(from).join(to);
  fs.writeFileSync(file, s);
}
console.log("updated characters and scripts");
