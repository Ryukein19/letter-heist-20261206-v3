// Letter Heist — deterministic self-play verification entrypoint.
// Node 22+. Erasable-syntax-only TypeScript, no imports, no network, no randomness.
// Validates every prepared solution by letter accounting, proves each Seam
// ribbon has exactly one solution against the embedded word list, checks every
// Shrink rung removes exactly one letter, self-plays all 12 puzzles plus the
// tutorial, rejects wrong answers, and asserts the scoring math.
// Exits 0 and prints a deterministic log ending in ALL CHECKS PASSED.

/* Word list: 793 common English words, 3-9 letters, composed fresh.
   Identical to the list embedded in index.html. */
const WORDS: string[] = [
"PEAR","CAT","PEA","CART","PAINT","CAR","PAIN","PLANET","STAR","PLANT",
"STARE","PLANE","SUNSHINE","SUN","SHINE","WATER","MELON","CANDLE","LIGHT","BALL",
"LOON","BALLOON","SHADOW","OWED","SHADOWED","BUTTER","BUTTERFLY","PLANETS","PLANES","PLAN",
"PAN","TEACHER","CREATE","CRATE","CARE","RELATED","DEALER","ELDER","DEER","RED",
"PART","ART","START",
"ABLE","ABOUT","ABOVE","ACT","ADD","AFTER","AGAIN","AGE","AGO","AIR",
"ALL","ALSO","ALWAYS","AMONG","ANIMAL","ANSWER","ANY","APPLE","AREA","ARM",
"AROUND","ARRIVE","ASK","BACK","BAD","BAG","BAKER","BANANA","BAND","BANK",
"BAR","BARN","BASE","BASKET","BATH","BEACH","BEAR","BEARD","BEAUTY","BECOME",
"BED","BEE","BEEF","BEFORE","BEGIN","BEHIND","BELIEVE","BELL","BELONG","BELOW",
"BENCH","BEND","BERRY","BEST","BETTER","BETWEEN","BIG","BILL","BIRD","BIRTH",
"BITE","BLACK","BLADE","BLAME","BLANK","BLEND","BLIND","BLOCK","BLOOD","BLOW",
"BLUE","BOARD","BOAT","BODY","BOIL","BOLD","BOLT","BOND","BONE","BOOK",
"BOOST","BOOT","BORDER","BORN","BORROW","BOSS","BOTH","BOTTLE","BOTTOM","BOUGHT",
"BOWL","BOX","BOY","BRAIN","BRANCH","BRAVE","BREAD","BREAK","BREATH","BRIDGE",
"BRIGHT","BRING","BROAD","BROKE","BROOK","BROOM","BROTHER","BROWN","BRUSH","BUBBLE",
"BUCKET","BUILD","BULB","BUNCH","BURN","BURST","BUSH","BUSY","BUYER","BUZZ",
"CABLE","CAGE","CAKE","CALL","CALM","CAMP","CANAL","CANDY","CAP","CAPITAL",
"CAPTAIN","CARD","CAREER","CARRY","CASE","CASH","CAST","CATCH","CATTLE","CAUSE",
"CEILING","CELL","CENT","CENTER","CHAIN","CHAIR","CHALK","CHANCE","CHANGE","CHANNEL",
"CHARGE","CHARM","CHART","CHASE","CHEAP","CHECK","CHEESE","CHEST","CHICKEN","CHIEF",
"CHILD","CHILL","CHIN","CHIP","CHOICE","CHOOSE","CHURCH","CIRCLE","CITIZEN","CITY",
"CLAIM","CLASS","CLEAN","CLEAR","CLERK","CLEVER","CLICK","CLIMB","CLOCK","CLOSE",
"CLOTH","CLOUD","CLUB","CLUE","COACH","COAL","COAST","COAT","CODE","COFFEE",
"COIN","COLD","COLLAR","COLLECT","COLLEGE","COLONY","COLOR","COLUMN","COMB","COME",
"COMFORT","COMIC","COMMAND","COMMENT","COMMON","COMPANY","COMPARE","COMPETE","COMPLETE","COMPLEX",
"CONCERN","CONCERT","CONDITION","CONFIRM","CONNECT","CONSIDER","CONTAIN","CONTENT","CONTEST","COOK",
"COOL","COPY","CORN","CORNER","CORRECT","COST","COTTON","COUCH","COUGH","COULD",
"COUNT","COUNTRY","COUNTY","COUPLE","COURAGE","COURSE","COURT","COUSIN","COVER","COW",
"CRACK","CRAFT","CRASH","CREAM","CREW","CRIME","CRISIS","CRITIC","CROP","CROSS",
"CROWD","CROWN","CRY","CUP","CURE","CURIOUS","CURRENT","CURTAIN","CURVE","CUSTOM",
"CUT","CYCLE","DAILY","DAMAGE","DANCE","DANGER","DARK","DATA","DATE","DAUGHTER",
"DAWN","DAY","DEAD","DEAL","DEAR","DEATH","DEBATE","DEBT","DECADE","DECIDE",
"DECK","DECORATE","DEED","DEEP","DEFEAT","DEFEND","DEGREE","DELAY","DELIVER","DEMAND",
"DENSE","DENTIST","DENY","DEPART","DEPEND","DEPOSIT","DESCRIBE","DESERT","DESIGN","DESK",
"DESPITE","DETAIL","DETECT","DEVELOP","DEVICE","DEVOTE","DIAGRAM","DIAL","DIAMOND","DIARY",
"DIE","DIET","DIFFER","DIFFICULT","DIG","DILEMMA","DINNER","DIRECT","DIRT","DIRTY",
"DISCOVER","DISCUSS","DISEASE","DISH","DISMISS","DISPLAY","DISTANCE","DISTINCT","DITCH","DIVE",
"DIVIDE","DOCTOR","DOCUMENT","DOG","DOLL","DOLLAR","DOOR","DOUBLE","DOUBT","DOWN",
"DOZEN","DRAG","DRAMA","DRAW","DREAM","DRESS","DRIFT","DRILL","DRINK","DRIVE",
"DRIVER","DROP","DRUM","DRY","DUCK","DUE","DULL","DUMP","DUST","DUTY",
"EACH","EAGER","EAGLE","EAR","EARLY","EARN","EARTH","EASE","EAST","EASY",
"EAT","ECHO","EDGE","EDIT","EDUCATE","EFFECT","EFFORT","EGG","EIGHT","EITHER",
"ELBOW","ELDERLY","ELECT","ELEPHANT","ELSE","EMAIL","EMBRACE","EMERGE","EMOTION","EMPLOY",
"EMPTY","ENABLE","ENCOUNTER","END","ENEMY","ENERGY","ENGAGE","ENGINE","ENJOY","ENOUGH",
"ENSURE","ENTER","ENTIRE","ENTRY","ENVELOPE","EPISODE","EQUAL","EQUIP","ERASE","ERROR",
"ESCAPE","ESSAY","ESTATE","ESTIMATE","EVEN","EVENING","EVENT","EVERY","EVIDENCE","EVIL",
"EXACT","EXAM","EXAMPLE","EXCEED","EXCEPT","EXCHANGE","EXCITE","EXCUSE","EXECUTIVE","EXERCISE",
"EXHAUST","EXIST","EXIT","EXPAND","EXPECT","EXPENSE","EXPERT","EXPLAIN","EXPLORE","EXPORT",
"EXPOSE","EXPRESS","EXTEND","EXTRA","EYE","FABRIC","FACE","FACT","FACTOR","FAIL",
"FAINT","FAIR","FAITH","FALL","FALSE","FAME","FAMILY","FAMOUS","FAN","FANCY",
"FAR","FARM","FASHION","FAST","FAT","FATE","FATHER","FAULT","FAVOR","FEAR",
"FEATHER","FEATURE","FENDER","FEDERAL","FEE","FEED","FEEL","FELLOW","FENCE","FERRY",
"FEVER","FEW","FIELD","FIERCE","FIFTEEN","FIGHT","FIGURE","FILE","FILL","FILM",
"FINAL","FINANCE","FIND","FINE","FINGER","FINISH","FIRE","FIRM","FIRST","FISH",
"FIT","FIX","FLAG","FLAME","FLASH","FLAT","FLAVOR","FLEET","FLESH","FLEX",
"FLIGHT","FLOAT","FLOOD","FLOOR","FLOUR","FLOW","FLUENT","FLUID","FLY","FOCUS",
"FOLD","FOLK","FOLLOW","FOND","FOOD","FOOL","FOOT","FOR","FORCE","FOREST",
"FORGET","FORK","FORM","FORTUNE","FORUM","FORWARD","FOUND","FRAME","FREE","FREEDOM",
"FREEZE","FREQUENT","FRESH","FRIEND","FROG","FROM","FRONT","FROST","FRUIT","FUEL",
"FULL","FUN","FUNCTION","FUND","FUNNY","FURNITURE","FURTHER","FUTURE","GAIN","GALAXY",
"GALLERY","GAME","GAP","GARAGE","GARDEN","GARLIC","GAS","GATE","GATHER","GAVE",
"GEAR","GENDER","GENERAL","GENEROUS","GENIUS","GENTLE","GENTLEMAN","GEOGRAPHY","GIGGLE","GESTURE",
"GET","GHOST","GIANT","GIFT","GIRL","GIVE","GLAD","GLANCE","GLASS","GLEAM",
"GLIDE","GLOBAL","GLORY","GLOVE","GOAL","GOAT","GOWN","GOLD","GOLF","GOOD",
"GRAB","GRACE","GRADE","GRADUAL","GRAIN","GRAND","GRANT","GRAPE","GRAPH","GRASP",
"GRASS","GRATEFUL","GRAVE","GRAY","GREAT","GREEDY","GREEN","GREET","GRIEF","GRIN",
"GRIND","GRIP","GROCERY","GROUND","GROUP","GROW","GROWTH","GUARD","GUESS","GUEST",
"GUIDE","GUILTY","GUITAR","GUN","HABIT","HAIR","HALF","HALL","HAND","HANDLE",
"HANDSOME","HANG","HAPPEN","HAPPY","HARD","HARM","HAT","HATE","HAVE","HEAD",
"HEAL","HEALTH","HEAR","HEART","HEAT","HEAVEN","HEAVY","HEIGHT","HELD","HELMET",
"HELLO","HELP","HEN","HERB","HERE","HERO","HIDE","HIGH","HIGHWAY","HILL",
"HINT","HIP","HIRE","HISTORY","HIT","HOBBY","HOLD","HOLE","HOLIDAY","HOLLOW",
"HOLY","HOME","HONEST","HONEY","HONOR","HOOK","HOPE","HORIZON","HORN","HORSE",
"HOSPITAL","HOST","HOT","HOTEL","HOUR","HOUSE","HOWEVER","HUGE","HUMAN","HUMOR",
"HUNGER","HUNT","HURRY","HURT","HUSBAND","ICE","ICON","IDEA","IDENTIFY","IDENTITY",
"IGNORE","IMAGE","IMAGINE","IMMEDIATE","IMPACT","IMPLY","IMPORT","IMPORTANT","IMPOSE","IMPRESS",
"IMPROVE","INCH","INCIDENT","INCLUDE","INCOME","INCREASE","INDEX","INDICATE","INDOOR","INDUSTRY",
"INFANT","INFLATION","INFLUENCE","INFORM","INITIAL","INJURY","INNER","INNOCENT","INPUT","INSECT",
"INSIDE","INSIGHT","INSIST","INSPECT","INSPIRE","INSTALL","INSTANCE","INSTEAD","INTENSE","INSULT"
];
const WORD_SET: Set<string> = new Set(WORDS);

/* ---------- helpers ---------- */
type Counts = Record<string, number>;
function counts(s: string): Counts {
  const m: Counts = {};
  for (const c of s) m[c] = (m[c] || 0) + 1;
  return m;
}
function sameLetters(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  const ma = counts(a), mb = counts(b);
  for (const k in ma) if (ma[k] !== mb[k]) return false;
  return true;
}
function removeOne(word: string, letter: string): string | null {
  const i = word.indexOf(letter);
  if (i < 0) return null;
  return word.slice(0, i) + word.slice(i + 1);
}
function rev(s: string): string { return s.split("").reverse().join(""); }
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return function (): number {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function shuffle<T>(arr: T[], rand: () => number): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    const t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}

/* ---------- puzzle data (same as index.html) ---------- */
interface StealPuzzle { donor: string; recipient: string; letter: string; newDonor: string; newRecipient: string; }
interface SeamPuzzle { ribbon: string; a: string; b: string; flip: string; }
interface EchoPuzzle { a: string; b: string; word: string; }
interface ShrinkPuzzle { start: string; rungs: string[]; }
const TUTORIAL: StealPuzzle = { donor: "PLANE", recipient: "STAR", letter: "E", newDonor: "PLAN", newRecipient: "STARE" };
const STEALS: StealPuzzle[] = [
  { donor: "PEAR", recipient: "CAT", letter: "R", newDonor: "PEA", newRecipient: "CART" },
  { donor: "PAINT", recipient: "CAR", letter: "T", newDonor: "PAIN", newRecipient: "CART" },
  { donor: "PLANET", recipient: "STAR", letter: "E", newDonor: "PLANT", newRecipient: "STARE" }
];
const SEAMS: SeamPuzzle[] = [
  { ribbon: "SUNSHINE", a: "SUN", b: "SHINE", flip: "none" },
  { ribbon: "RETAWMELON", a: "WATER", b: "MELON", flip: "left" },
  { ribbon: "CANDLETHGIL", a: "CANDLE", b: "LIGHT", flip: "right" }
];
const ECHOES: EchoPuzzle[] = [
  { a: "BALL", b: "LOON", word: "BALLOON" },
  { a: "SHADOW", b: "OWED", word: "SHADOWED" },
  { a: "BUTTER", b: "TERFLY", word: "BUTTERFLY" }
];
const SHRINKS: ShrinkPuzzle[] = [
  { start: "PLANETS", rungs: ["PLANES", "PLANE", "PLAN", "PAN"] },
  { start: "TEACHER", rungs: ["CREATE", "CRATE", "CARE", "CAR"] },
  { start: "RELATED", rungs: ["DEALER", "ELDER", "DEER", "RED"] }
];

/* ---------- pure validators (mirror the game logic in index.html) ---------- */
function validateSteal(donor: string, recipient: string, letter: string, nd: string, nr: string): boolean {
  if (letter.length !== 1) return false;
  const left = removeOne(donor, letter);
  if (left === null) return false;
  if (!sameLetters(left, nd)) return false;
  if (!sameLetters(recipient + letter, nr)) return false;
  if (!WORD_SET.has(nd)) return false;
  if (!WORD_SET.has(nr)) return false;
  return true;
}
function validateSeam(ribbon: string, a: string, b: string): boolean {
  if (!WORD_SET.has(a) || !WORD_SET.has(b)) return false;
  const pairs: [string, string][] = [[a, b], [b, a]];
  for (const pair of pairs) {
    const x = pair[0], y = pair[1];
    if (x + y === ribbon || rev(x) + y === ribbon || x + rev(y) === ribbon) return true;
  }
  return false;
}
/* Enumerate every (split, flip) parse of a ribbon against the word list.
   A parse is a split point k plus at most one flipped side. */
function seamParses(ribbon: string): { a: string; b: string; flip: string }[] {
  const out: { a: string; b: string; flip: string }[] = [];
  for (let k = 3; k <= ribbon.length - 3; k++) {
    const left = ribbon.slice(0, k), right = ribbon.slice(k);
    if (WORD_SET.has(left) && WORD_SET.has(right)) out.push({ a: left, b: right, flip: "none" });
    if (WORD_SET.has(rev(left)) && WORD_SET.has(right)) out.push({ a: rev(left), b: right, flip: "left" });
    if (WORD_SET.has(left) && WORD_SET.has(rev(right))) out.push({ a: left, b: rev(right), flip: "right" });
  }
  return out;
}
function validateEcho(a: string, b: string, w: string): boolean {
  if (!WORD_SET.has(w)) return false;
  if (w.indexOf(a) !== 0) return false;
  if (w.slice(-b.length) !== b) return false;
  if (w.length >= a.length + b.length) return false;
  if (w.length <= Math.max(a.length, b.length)) return false;
  return true;
}
function validateShrinkStep(cur: string, w: string): boolean {
  if (!WORD_SET.has(w)) return false;
  if (w.length !== cur.length - 1) return false;
  const mc = counts(cur), mw = counts(w);
  for (const k in mw) if ((mc[k] || 0) < mw[k]) return false;
  let dropped = 0;
  for (const k in mc) dropped += mc[k] - (mw[k] || 0);
  return dropped === 1;
}
function validateShrinkChain(p: ShrinkPuzzle): boolean {
  let cur = p.start;
  if (!WORD_SET.has(cur)) return false;
  for (const rung of p.rungs) {
    if (!validateShrinkStep(cur, rung)) return false;
    cur = rung;
  }
  return cur.length === 3;
}
function basePoints(job: number, p: StealPuzzle | SeamPuzzle | EchoPuzzle | ShrinkPuzzle): number {
  if (job === 3) return 25 * (p as ShrinkPuzzle).rungs.length + 30;
  if (job === 0) { const s = p as StealPuzzle; return 10 * (s.newDonor.length + s.newRecipient.length) + 30; }
  if (job === 1) { const s = p as SeamPuzzle; return 10 * (s.a.length + s.b.length) + 30; }
  const e = p as EchoPuzzle; return 10 * e.word.length + 30;
}

/* ---------- check harness ---------- */
let failures = 0;
function check(name: string, ok: boolean, detail?: string): void {
  if (ok) console.log("PASS " + name + (detail ? " — " + detail : ""));
  else { failures++; console.log("FAIL " + name + (detail ? " — " + detail : "")); }
}

/* ---------- word list ---------- */
console.log("Letter Heist — self-play verification");
check("word list has 793 entries", WORDS.length === 793, WORDS.length + " words");
check("word list has no duplicates", new Set(WORDS).size === WORDS.length);
check("word list words are 3-9 letters A-Z", WORDS.every((w) => /^[A-Z]{3,9}$/.test(w)));
const PUZZLE_WORDS = ["PEAR","CAT","PEA","CART","PAINT","CAR","PAIN","PLANET","STAR","PLANT",
  "STARE","PLANE","SUNSHINE","SUN","SHINE","WATER","MELON","CANDLE","LIGHT","BALL","LOON",
  "BALLOON","SHADOW","OWED","SHADOWED","BUTTER","BUTTERFLY","PLANETS","PLANES","PLAN","PAN",
  "TEACHER","CREATE","CRATE","CARE","RELATED","DEALER","ELDER","DEER","RED","PART","ART","START"];
check("word list holds every puzzle word", PUZZLE_WORDS.every((w) => WORD_SET.has(w)));

/* ---------- Job 1: The Steal (letter accounting) ---------- */
check("tutorial steal valid", validateSteal(TUTORIAL.donor, TUTORIAL.recipient, TUTORIAL.letter, TUTORIAL.newDonor, TUTORIAL.newRecipient),
  "PLANE gives E to STAR -> PLAN + STARE");
STEALS.forEach((p, i) => {
  check("steal " + (i + 1) + " valid", validateSteal(p.donor, p.recipient, p.letter, p.newDonor, p.newRecipient),
    p.donor + " gives " + p.letter + " to " + p.recipient + " -> " + p.newDonor + " + " + p.newRecipient);
});

/* ---------- Job 2: The Seam (exactly one solution per ribbon) ---------- */
SEAMS.forEach((p, i) => {
  const parses = seamParses(p.ribbon);
  check("seam " + (i + 1) + " has exactly one solution", parses.length === 1,
    p.ribbon + " -> " + parses.map((s) => s.a + " + " + s.b + " (" + s.flip + ")").join("; "));
  if (parses.length === 1) {
    check("seam " + (i + 1) + " solution is the prepared one",
      parses[0].a === p.a && parses[0].b === p.b && parses[0].flip === p.flip);
    check("seam " + (i + 1) + " prepared answer validates", validateSeam(p.ribbon, p.a, p.b));
  }
});

/* ---------- Job 3: The Echo (overlap accounting) ---------- */
ECHOES.forEach((p, i) => {
  check("echo " + (i + 1) + " valid", validateEcho(p.a, p.b, p.word),
    p.a + " + " + p.b + " -> " + p.word);
});

/* ---------- Job 4: The Shrink (one letter per rung) ---------- */
SHRINKS.forEach((p, i) => {
  check("shrink " + (i + 1) + " chain valid", validateShrinkChain(p),
    p.start + " -> " + p.rungs.join(" -> "));
});

/* ---------- wrong answers must be rejected ---------- */
const WRONG: [string, boolean][] = [
  ["steal: letter not in donor", validateSteal("PEAR", "CAT", "Z", "PEA", "CART")],
  ["steal: wrong donor word", validateSteal("PEAR", "CAT", "R", "PAR", "CART")],
  ["steal: right letters but not in list", validateSteal("PEAR", "CAT", "E", "PAR", "CATE")],
  ["steal: extra letter in recipient word", validateSteal("PAINT", "CAR", "T", "PAIN", "CARTT")],
  ["seam: words do not spell ribbon", validateSeam("SUNSHINE", "SUN", "BALL")],
  ["seam: word not in list", validateSeam("SUNSHINE", "SUN", "SHIN")],
  ["seam: flipped both sides is not allowed", validateSeam("RETAWMELON", "RETAW", "MELON")],
  ["echo: does not end with fragment", validateEcho("SHADOW", "OWED", "SHADOW")],
  ["echo: no overlap", validateEcho("BALL", "LOON", "BALLOONX")],
  ["echo: word not in list", validateEcho("BALL", "LOON", "BALLON")],
  ["shrink: drops two letters", validateShrinkStep("PLANETS", "PLANE")],
  ["shrink: in-list word, wrong length", validateShrinkStep("RELATED", "ELDER")],
  ["shrink: word not in list", validateShrinkStep("TEACHER", "TEACHE")],
  ["shrink: same length", validateShrinkStep("RELATED", "DEALERS".slice(0, 7))]
];
let wrongRejected = 0;
for (const w of WRONG) if (!w[1]) wrongRejected++;
check("wrong answers rejected", wrongRejected === WRONG.length, wrongRejected + "/" + WRONG.length + " rejected");

/* ---------- scoring math ---------- */
const BASES: number[] = [];
STEALS.forEach((p) => BASES.push(basePoints(0, p)));
SEAMS.forEach((p) => BASES.push(basePoints(1, p)));
ECHOES.forEach((p) => BASES.push(basePoints(2, p)));
SHRINKS.forEach((p) => BASES.push(basePoints(3, p)));
const baseTotal = BASES.reduce((a, b) => a + b, 0);
check("base total is 1440", baseTotal === 1440, "bases " + BASES.join("+") + " = " + baseTotal);
function simulate(outcomes: ("solve" | "hint" | "skip")[]): number {
  let score = 0, streak = 0;
  outcomes.forEach((o, i) => {
    if (o === "hint") { score += 50; streak = 0; }
    else if (o === "skip") { streak = 0; }
    else {
      const bonus = streak === 0 ? 0 : (streak === 1 ? 10 : 20);
      score += BASES[i] + bonus; streak++;
    }
  });
  return score;
}
const perfect = simulate(["solve","solve","solve","solve","solve","solve","solve","solve","solve","solve","solve","solve"]);
check("perfect run is 1650", perfect === 1650, "perfect run " + perfect);
const allHinted = simulate(["hint","hint","hint","hint","hint","hint","hint","hint","hint","hint","hint","hint"]);
check("all-hinted run is 600", allHinted === 600, "all-hinted " + allHinted);
const hintSkip = simulate(["hint","skip","solve","solve","solve","solve","solve","solve","solve","solve","solve","solve"]);
check("hint+skip scenario is 1450", hintSkip === 1450, "hint first (100), skip second (110), rest unaided: " + hintSkip);

/* ---------- self-play: tutorial + 12 puzzles, run-key shuffle ---------- */
/* Mirror of the run ordering in index.html: puzzles shuffled within each job,
   seeded by the run key; run key 111 plays in spec order. */
function buildOrder(key: number): number[] {
  const order: number[] = [];
  for (let ji = 0; ji < 4; ji++) {
    let idxs = [0, 1, 2];
    if (key !== 111) idxs = shuffle(idxs, mulberry32(key * 31 + ji * 7 + 13));
    idxs.forEach((pi) => order.push(ji * 3 + pi));
  }
  return order;
}
let played = 0;
if (validateSteal(TUTORIAL.donor, TUTORIAL.recipient, TUTORIAL.letter, TUTORIAL.newDonor, TUTORIAL.newRecipient)) played++;
STEALS.forEach((p) => { if (validateSteal(p.donor, p.recipient, p.letter, p.newDonor, p.newRecipient)) played++; });
SEAMS.forEach((p) => { if (validateSeam(p.ribbon, p.a, p.b)) played++; });
ECHOES.forEach((p) => { if (validateEcho(p.a, p.b, p.word)) played++; });
SHRINKS.forEach((p) => { if (validateShrinkChain(p)) played++; });
check("self-play solves tutorial + 12 puzzles", played === 13, played + "/13 solved");
const order111 = buildOrder(111);
const order112 = buildOrder(112);
check("run key 112 shuffles within each job (seeded)", order112.join(",") !== order111.join(",")
  && order112.slice(0, 3).sort((a, b) => a - b).join(",") === "0,1,2"
  && order112.slice(3, 6).sort((a, b) => a - b).join(",") === "3,4,5"
  && order112.slice(6, 9).sort((a, b) => a - b).join(",") === "6,7,8"
  && order112.slice(9, 12).sort((a, b) => a - b).join(",") === "9,10,11",
  "run 111: " + order111.join(",") + " / run 112: " + order112.join(","));
const order112again = buildOrder(112);
check("run key 112 shuffle is deterministic", order112.join(",") === order112again.join(","));

console.log("self-play: tutorial + 12 puzzles solved, perfect run " + perfect);
if (failures === 0) console.log("ALL CHECKS PASSED");
else console.log("CHECKS FAILED: " + failures);
process.exitCode = failures === 0 ? 0 : 1;
