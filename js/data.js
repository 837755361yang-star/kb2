// 《剑桥国际少儿英语 Kid's Box 第二版 学生包2》题库
// 单元、重点词汇、句型全部来自剑桥官方 Pupil's Book 2 目录（Language summary, ISBN 978-1-316-62767-9；
// 外研社版 ISBN 9787513564809 与之对应）。U0「基础」是第1册打底的语法点（家长指定的诊断重点）。
//
// 图片写法（pics.js 负责画）：
//   普通 emoji：'🪁'        多个同物：'3*📕'
//   人物+小标：'p:👧:😊'   高矮：'tall:🧍‍♂️' / 'short:🧍‍♂️'
//   颜色：'c:#e53935'       数字：'n:12'
//   方位：'prep:on:⚽:📦'  （in/on/under/next/behind/front）  中间：'btw:🐶:🐱:🦆'
//   远近：'near:🪁' / 'far:🪁'

const UNITS = [
  {
    id: 0, title: 'Basics', cn: '基础打底', scene: '🌈', place: '彩虹起点', color: '#7a6ad8',
    words: [
      { w: 'happy', cn: '开心的', pic: 'p:🙂:✨' }, { w: 'sad', cn: '难过的', pic: '😢' },
      { w: 'tall', cn: '高的', pic: 'tall:🧍' }, { w: 'short', cn: '矮的', pic: 'short:🧍' },
      { w: 'pen', cn: '钢笔', pic: '🖊️' }, { w: 'book', cn: '书', pic: '📕' },
    ],
    speak: ['I am seven.', 'How old are you?', "What's this?", 'This is my pen.', 'She is happy.'],
    listen: [
      { s: 'She is happy.', a: 'p:👧:😊', d: ['p:👦:😊', 'p:👧:😢'] },
      { s: 'He is sad.', a: 'p:👦:😢', d: ['p:👧:😢', 'p:👦:😊'] },
      { s: 'He is tall.', a: 'tall:🧍‍♂️', d: ['short:🧍‍♂️', 'tall:🧍‍♀️'] },
      { s: 'She is short.', a: 'short:🧍‍♀️', d: ['tall:🧍‍♀️', 'short:🧍‍♂️'] },
      { s: 'This is a pen.', a: 'near:🖊️', d: ['near:📕', 'far:🖊️'] },
      { s: 'That is a book.', a: 'far:📕', d: ['near:📕', 'far:🖊️'] },
    ],
  },
  {
    id: 1, title: 'Hello again!', cn: '你好，又见面了', scene: '⭐', place: '星星之家', color: '#e8505b',
    words: [
      ...[['one', '一'], ['two', '二'], ['three', '三'], ['four', '四'], ['five', '五'], ['six', '六'], ['seven', '七'], ['eight', '八'], ['nine', '九'], ['ten', '十']]
        .map(([w, cn], i) => ({ w, cn, pic: 'n:' + (i + 1) })),
      ...[['red', '红色', '#e53935'], ['yellow', '黄色', '#fdd835'], ['pink', '粉色', '#f48fb1'], ['green', '绿色', '#43a047'], ['orange', '橙色', '#fb8c00'], ['blue', '蓝色', '#1e88e5'],
        ['purple', '紫色', '#8e24aa'], ['brown', '棕色', '#6d4c41'], ['black', '黑色', '#212121'], ['white', '白色', '#ffffff'], ['grey', '灰色', '#9e9e9e']]
        .map(([w, cn, c]) => ({ w, cn, pic: 'c:' + c })),
      { w: 'in', cn: '在……里面', pic: 'prep:in:⚽:box' }, { w: 'on', cn: '在……上面', pic: 'prep:on:⚽:box' }, { w: 'under', cn: '在……下面', pic: 'prep:under:⚽:table' },
      { w: 'brother', cn: '哥哥；弟弟', pic: null }, { w: 'sister', cn: '姐姐；妹妹', pic: null },
    ],
    speak: ["Hello, we're the Star family.", "Who's he?", 'This is my brother, Simon.', "He's seven.", "She's four."],
    listen: [
      { s: 'The ball is in the box.', a: 'prep:in:⚽:box', d: ['prep:on:⚽:box', 'prep:under:⚽:table'] },
      { s: 'The ball is on the box.', a: 'prep:on:⚽:box', d: ['prep:in:⚽:box', 'prep:next:⚽:box'] },
      { s: 'The cat is under the table.', a: 'prep:under:🐱:table', d: ['prep:on:🐱:table', 'prep:under:⚽:table'] },
      { s: "It's purple.", a: 'c:#8e24aa', d: ['c:#f48fb1', 'c:#1e88e5'] },
      { s: "It's grey.", a: 'c:#9e9e9e', d: ['c:#212121', 'c:#ffffff'] },
      { s: "She's four.", a: 'n:4', d: ['n:5', 'n:7'] },
    ],
  },
  {
    id: 2, title: 'Back to school', cn: '回到学校', scene: '🏫', place: '学校', color: '#f08a24',
    words: [
      { w: 'bookcase', cn: '书架', pic: null }, { w: 'board', cn: '黑板', pic: null }, { w: 'cupboard', cn: '橱柜', pic: null },
      { w: 'computer', cn: '电脑', pic: '🖥️' }, { w: 'desk', cn: '课桌', pic: null }, { w: 'ruler', cn: '尺子', pic: '📏' },
      { w: 'teacher', cn: '老师', pic: '🧑‍🏫' }, { w: 'television', cn: '电视', pic: '📺' }, { w: 'whiteboard', cn: '白板', pic: null },
      ...[['eleven', '十一'], ['twelve', '十二'], ['thirteen', '十三'], ['fourteen', '十四'], ['fifteen', '十五'], ['sixteen', '十六'], ['seventeen', '十七'], ['eighteen', '十八'], ['nineteen', '十九'], ['twenty', '二十']]
        .map(([w, cn], i) => ({ w, cn, pic: 'n:' + (i + 11) })),
    ],
    speak: ['How many books are there?', 'There are ten desks.', 'Is there a ruler on the desk?', 'Yes, there is.', "No, there isn't."],
    listen: [
      { s: 'There are three books.', a: '3*📕', d: ['2*📕', '4*📕'] },
      { s: 'There are twelve pens.', a: 'n:12', d: ['n:20', 'n:11'] },
      { s: 'There are fifteen desks.', a: 'n:15', d: ['n:50', 'n:13'] },
      { s: "There's a computer on the desk.", a: '🖥️', d: ['📺', '📏'] },
      { s: 'The ruler is next to the book.', a: 'prep:next:📏:📕', d: ['prep:on:📏:📕', 'prep:under:📏:table'] },
    ],
  },
  {
    id: 3, title: 'Play time!', cn: '玩具时间', scene: '🧸', place: '玩具屋', color: '#e0a800',
    words: [
      { w: 'alien', cn: '外星人', pic: '👽' }, { w: 'camera', cn: '照相机', pic: '📷' }, { w: 'computer game', cn: '电脑游戏', pic: '🎮' },
      { w: 'kite', cn: '风筝', pic: '🪁' }, { w: 'lorry', cn: '卡车', pic: '🚚' }, { w: 'robot', cn: '机器人', pic: '🤖' }, { w: 'watch', cn: '手表', pic: '⌚' },
    ],
    speak: ['Whose is this bag?', "It's Tom's.", 'Whose are these shoes?', "They're Sue's."],
    listen: [
      { s: 'This is a kite.', a: 'near:🪁', d: ['2*🪁', 'far:🪁'] },
      { s: 'These are robots.', a: '3*🤖', d: ['near:🤖', '3*👽'] },
      { s: 'Those are cameras.', a: 'far:2*📷', d: ['near:2*📷', 'far:📷'] },
      { s: "It's a lorry.", a: '🚚', d: ['🤖', '🪁'] },
      { s: "It's a watch.", a: '⌚', d: ['📷', '🎮'] },
    ],
  },
  {
    id: 4, title: 'At home', cn: '在家里', scene: '🏠', place: '家', color: '#3aa860',
    words: [
      { w: 'bath', cn: '浴缸', pic: '🛁' }, { w: 'bed', cn: '床', pic: '🛏️' }, { w: 'clock', cn: '钟', pic: '🕰️' }, { w: 'lamp', cn: '台灯', pic: null },
      { w: 'mat', cn: '小地垫', pic: null }, { w: 'mirror', cn: '镜子', pic: '🪞' }, { w: 'phone', cn: '电话', pic: '📱' }, { w: 'sofa', cn: '沙发', pic: '🛋️' },
    ],
    speak: ["It's mine.", "It's yours.", 'Is that hat yours?', 'Yes, it is.', 'Are those blue socks yours?'],
    listen: [
      { s: 'The phone is on the bed.', a: 'prep:on:📱:🛏️', d: ['prep:under:📱:table', 'prep:next:📱:🛏️'] },
      { s: 'The cat is in the bath.', a: 'prep:in:🐱:🛁', d: ['prep:next:🐱:🛁', 'prep:on:🐱:🛋️'] },
      { s: "It's a mirror.", a: '🪞', d: ['🕰️', '🛋️'] },
      { s: 'The clock is on the sofa.', a: 'prep:on:🕰️:🛋️', d: ['prep:on:📱:🛋️', 'prep:next:🕰️:🛋️'] },
    ],
  },
  {
    id: 5, title: 'Meet my family', cn: '认识我的家人', scene: '👨‍👩‍👧', place: '家庭聚会', color: '#d0508a',
    words: [
      { w: 'baby', cn: '婴儿', pic: '👶' }, { w: 'cousin', cn: '堂（表）兄弟姐妹', pic: null }, { w: 'mum', cn: '妈妈', pic: '👩' },
      { w: 'dad', cn: '爸爸', pic: '👨' }, { w: 'grandma', cn: '奶奶；外婆', pic: '👵' }, { w: 'grandpa', cn: '爷爷；外公', pic: '👴' },
      { w: 'catch', cn: '接住', pic: null }, { w: 'clean', cn: '打扫；清洁', pic: '🧹' }, { w: 'fly', cn: '放（风筝）；飞', pic: null },
      { w: 'get', cn: '拿到；得到', pic: null }, { w: 'hit', cn: '击；打', pic: null }, { w: 'jump', cn: '跳', pic: null },
      { w: 'kick', cn: '踢', pic: null }, { w: 'run', cn: '跑', pic: '🏃' }, { w: 'sit', cn: '坐', pic: null },
      { w: 'sleep', cn: '睡觉', pic: '😴' }, { w: 'talk', cn: '说话', pic: null }, { w: 'throw', cn: '扔', pic: null },
      { w: 'running', cn: '正在跑（run 的 -ing 形式）', pic: null, spellOnly: true }, { w: 'swimming', cn: '正在游泳（swim 的 -ing 形式）', pic: null, spellOnly: true },
      { w: 'sitting', cn: '正坐着（sit 的 -ing 形式）', pic: null, spellOnly: true }, { w: 'hitting', cn: '正在击打（hit 的 -ing 形式）', pic: null, spellOnly: true },
    ],
    speak: ['What are you doing?', "I'm reading.", "What's Grandpa doing?", "He's sleeping."],
    listen: [
      { s: "He's running.", a: '🏃‍♂️', d: ['🏃‍♀️', '🏊‍♂️'] },
      { s: "She's swimming.", a: '🏊‍♀️', d: ['🏊‍♂️', '🏃‍♀️'] },
      { s: "Grandpa's sleeping.", a: 'p:👴:💤', d: ['p:👵:💤', 'p:👴:📖'] },
      { s: "Mum's reading.", a: 'p:👩:📖', d: ['p:👩:💤', 'p:👨:📖'] },
      { s: 'The baby is sleeping.', a: 'p:👶:💤', d: ['p:👶:🍼', 'p:👴:💤'] },
    ],
  },
  {
    id: 6, title: 'Dinner time', cn: '晚饭时间', scene: '🍽️', place: '餐厅', color: '#c0662a',
    words: [
      { w: 'bread', cn: '面包', pic: '🍞' }, { w: 'chicken', cn: '鸡肉', pic: '🍗' }, { w: 'chips', cn: '薯条（c 开头）', pic: '🍟' },
      { w: 'eggs', cn: '鸡蛋（复数）', pic: '🥚' }, { w: 'juice', cn: '果汁', pic: '🧃' }, { w: 'milk', cn: '牛奶', pic: '🥛' },
      { w: 'rice', cn: '米饭', pic: '🍚' }, { w: 'water', cn: '水', pic: '💧' },
    ],
    speak: ['Can I have some egg and chips?', 'Here you are.', 'Can I have some milk, please?', 'Can I have some chicken and rice?'],
    listen: [
      { s: 'Can I have some milk, please?', a: '🥛', d: ['🧃', '💧'] },
      { s: 'Can I have some chicken and rice?', a: '🍗🍚', d: ['🍗🍟', '🍞🍚'] },
      { s: 'Can I have some egg and chips?', a: '🥚🍟', d: ['🥚🍞', '🍗🍟'] },
      { s: "Here's some bread.", a: '🍞', d: ['🍚', '🥚'] },
    ],
  },
  {
    id: 7, title: 'At the farm', cn: '在农场', scene: '🐄', place: '农场', color: '#5a9e2e',
    words: [
      { w: 'cow', cn: '奶牛', pic: '🐄' }, { w: 'duck', cn: '鸭子', pic: '🦆' }, { w: 'frog', cn: '青蛙', pic: '🐸' }, { w: 'goat', cn: '山羊', pic: '🐐' },
      { w: 'lizard', cn: '蜥蜴', pic: '🦎' }, { w: 'sheep', cn: '绵羊', pic: '🐑' }, { w: 'spider', cn: '蜘蛛', pic: '🕷️' }, { w: 'horse', cn: '马', pic: '🐴' },
    ],
    speak: ['I love horses.', 'So do I.', "I don't.", 'I love cows and sheep.'],
    listen: [
      { s: 'I love ducks.', a: '🦆', d: ['🐸', '🐄'] },
      { s: 'There are three goats.', a: '3*🐐', d: ['2*🐐', '3*🐑'] },
      { s: "There's a spider on the cow.", a: 'prep:on:🕷️:🐄', d: ['prep:on:🦎:🐄', 'prep:next:🕷️:🐄'] },
      { s: 'The frog is under the table.', a: 'prep:under:🐸:table', d: ['prep:on:🐸:table', 'prep:under:🦎:table'] },
    ],
  },
  {
    id: 8, title: 'My town', cn: '我的小镇', scene: '🏙️', place: '小镇', color: '#2f86c8',
    words: [
      { w: 'café', cn: '咖啡馆', pic: '☕', type: 'cafe' }, { w: 'flat', cn: '公寓', pic: '🏢' }, { w: 'hospital', cn: '医院', pic: '🏥' },
      { w: 'park', cn: '公园', pic: '🏞️' }, { w: 'shop', cn: '商店', pic: '🏪' }, { w: 'street', cn: '街道', pic: '🛣️' },
      { w: 'behind', cn: '在……后面', pic: 'prep:behind:🚗:🏪' }, { w: 'between', cn: '在……中间', pic: 'btw:🚗:🏪:🏥' },
      { w: 'in front of', cn: '在……前面', pic: 'prep:front:🚗:🏪' }, { w: 'next to', cn: '在……旁边', pic: 'prep:next:🚗:🏪' },
    ],
    speak: ["Where's the blue car?", "It's in front of the shop.", "It's between the red car and the grey car.", "It's behind the hospital."],
    listen: [
      { s: 'The car is in front of the shop.', a: 'prep:front:🚗:🏪', d: ['prep:behind:🚗:🏪', 'prep:next:🚗:🏪'] },
      { s: 'The car is behind the shop.', a: 'prep:behind:🚗:🏪', d: ['prep:front:🚗:🏪', 'prep:next:🚗:🏥'] },
      { s: 'The dog is between the cat and the duck.', a: 'btw:🐶:🐱:🦆', d: ['btw:🐱:🐶:🦆', 'btw:🦆:🐱:🐶'] },
      { s: 'The café is next to the park.', a: 'prep:next:☕:🏞️', d: ['prep:next:🏥:🏞️', 'prep:next:☕:🏢'] },
    ],
  },
  {
    id: 9, title: 'Our clothes', cn: '我们的衣服', scene: '👗', place: '服装店', color: '#9a52c8',
    words: [
      { w: 'dress', cn: '连衣裙', pic: '👗' }, { w: 'glasses', cn: '眼镜', pic: '👓' }, { w: 'handbag', cn: '手提包', pic: '👜' }, { w: 'hat', cn: '帽子', pic: '👒' },
      { w: 'jeans', cn: '牛仔裤', pic: '👖' }, { w: 'shirt', cn: '衬衫', pic: '👔' }, { w: 'sunglasses', cn: '太阳镜', pic: '🕶️' },
    ],
    speak: ["She's wearing a blue T-shirt and white shoes.", "They're wearing sunglasses and big red hats.", "He's got a red hat.", "He's wearing jeans."],
    listen: [
      { s: "She's wearing a dress.", a: 'p:👧:👗', d: ['p:👦:👖', 'p:👧:👖'] },
      { s: "He's wearing sunglasses.", a: '😎', d: ['🤓', 'p:👦:👒'] },
      { s: "He's wearing glasses.", a: '🤓', d: ['😎', 'p:👧:👓'] },
      { s: "She's got a handbag.", a: 'p:👩:👜', d: ['p:👩:👒', 'p:👨:👜'] },
    ],
  },
  {
    id: 10, title: 'Our hobbies', cn: '我们的爱好', scene: '🎨', place: '兴趣乐园', color: '#1aa39a',
    words: [
      { w: 'paint', cn: '画画（用颜料）', pic: '🎨' }, { w: 'badminton', cn: '羽毛球', pic: '🏸' }, { w: 'baseball', cn: '棒球', pic: '⚾' },
      { w: 'basketball', cn: '篮球', pic: '🏀' }, { w: 'hockey', cn: '曲棍球', pic: '🏑' }, { w: 'table tennis', cn: '乒乓球', pic: '🏓' }, { w: 'guitar', cn: '吉他', pic: '🎸' },
    ],
    speak: ['I like painting.', 'I love playing hockey.', "I don't like playing the guitar.", 'Do you like reading?', 'Yes, I do.'],
    listen: [
      { s: 'I like playing basketball.', a: '🏀', d: ['⚾', '🏸'] },
      { s: 'I love playing table tennis.', a: '🏓', d: ['🏸', '🏑'] },
      { s: 'She likes painting.', a: 'p:👧:🎨', d: ['p:👧:🎸', 'p:👦:🎨'] },
      { s: 'He likes playing the guitar.', a: 'p:👦:🎸', d: ['p:👧:🎸', 'p:👦:🏀'] },
    ],
  },
  {
    id: 11, title: 'My birthday!', cn: '我的生日', scene: '🎂', place: '生日派对', color: '#e8608a',
    words: [
      { w: 'burger', cn: '汉堡', pic: '🍔' }, { w: 'cake', cn: '蛋糕', pic: '🎂' }, { w: 'fries', cn: '薯条（f 开头）', pic: '🍟' },
      { w: 'lemonade', cn: '柠檬水', pic: '🍋' }, { w: 'orange', cn: '橙子', pic: '🍊' }, { w: 'sausage', cn: '香肠', pic: '🌭' }, { w: 'watermelon', cn: '西瓜', pic: '🍉' },
    ],
    speak: ['Would you like some fries?', 'Yes, please.', 'No, thank you.', 'Can I have some lemonade?', 'Here you are.'],
    listen: [
      { s: 'Would you like some watermelon?', a: '🍉', d: ['🍊', '🍋'] },
      { s: 'Can I have a burger, please?', a: '🍔', d: ['🌭', '🎂'] },
      { s: 'Would you like a sausage?', a: '🌭', d: ['🍔', '🍟'] },
      { s: "It's my birthday. I'm eight.", a: 'n:8', d: ['n:7', 'n:9'] },
    ],
  },
  {
    id: 12, title: 'On holiday!', cn: '去度假', scene: '🏖️', place: '海边', color: '#1e8fd0',
    words: [
      { w: 'beach', cn: '海滩', pic: '🏖️' }, { w: 'mountain', cn: '山', pic: '⛰️' }, { w: 'sand', cn: '沙子', pic: null },
      { w: 'sea', cn: '大海', pic: '🌊' }, { w: 'shell', cn: '贝壳', pic: '🐚' }, { w: 'sun', cn: '太阳', pic: '☀️' },
    ],
    speak: ['Where do you want to go on holiday?', 'I want to go to the beach.', "I don't want to go to a big city.", 'I want to go to the mountains.'],
    listen: [
      { s: 'I want to go to the beach.', a: '🏖️', d: ['⛰️', '🏙️'] },
      { s: 'I want to go to the mountains.', a: '⛰️', d: ['🏖️', '🌊'] },
      { s: "I don't want to go to a big city. I want to go to the sea.", a: '🌊', d: ['🏙️', '⛰️'] },
      { s: "There's a shell on the sand.", a: '🐚', d: ['☀️', '🌊'] },
    ],
  },
];

// 听指令做选择（课堂指令，KB 课堂风格）
const COMMANDS = [
  { s: 'Touch your nose.', a: '👃', d: ['👂', '👄', '👀'] },
  { s: 'Touch your ears.', a: '👂', d: ['👃', '👀', '✋'] },
  { s: 'Open your mouth.', a: '👄', d: ['👂', '👃', '👀'] },
  { s: 'Close your eyes.', a: '😌', d: ['😮', '😀', '👂'] },
  { s: 'Clap your hands.', a: '👏', d: ['👋', '🦶', '👃'] },
  { s: 'Wave your hand.', a: '👋', d: ['👏', '🦶', '👂'] },
  { s: 'Stamp your feet.', a: '🦶', d: ['👏', '👋', '👄'] },
  { s: 'Stand up.', a: '🧍', d: ['🪑', '🛌', '🏃'] },
  { s: 'Sit down.', a: '🪑', d: ['🧍', '🏃', '🛌'] },
  { s: 'Open your book.', a: '📖', d: ['📕', '✏️', '📏'] },
  { s: 'Close your book.', a: '📕', d: ['📖', '✏️', '🎒'] },
  { s: 'Pick up your pencil.', a: '✏️', d: ['📏', '📖', '🎒'] },
  { s: 'Point to the door.', a: '🚪', d: ['🪟', '🖥️', '📺'] },
  { s: 'Point to the window.', a: '🪟', d: ['🚪', '📺', '🖥️'] },
];

// 语法点（诊断报告里用的名字和讲解）
const GRAMMAR = {
  be_am: { u: 0, name: 'I am …', tip: '主语是 I 时，用 am：I am seven.' },
  be_is: { u: 0, name: 'he / she / it is …', tip: '一个人或一样东西（he、she、it、名字），用 is：She is happy.' },
  be_are: { u: 0, name: 'you / we / they are …', tip: 'you、we、they 和两个以上的人或东西，用 are：You are tall.' },
  pron: { u: 0, name: 'he 和 she', tip: '男孩、男人用 he；女孩、女人用 she。' },
  poss: { u: 0, name: 'my / your', tip: '“我的”是 my，“你的”是 your：This is my pen.' },
  wh: { u: 0, name: "What's this? / How old … ? / Who's … ?", tip: '问东西用 What，问年龄用 How old，问人用 Who。' },
  thisthat: { u: 0, name: 'this / that', tip: '近处一个用 this，远处一个用 that。' },
  adj: { u: 0, name: '形容词 happy / sad / tall / short', tip: 'happy 开心，sad 难过，tall 高，short 矮。' },
  who: { u: 1, name: "Who's he/she? He's seven.", tip: "问是谁：Who's he? / Who's she? 介绍：This is my brother. 说年龄：He's seven. She's four." },
  inon: { u: 1, name: 'in / on / under', tip: 'in 在……里面，on 在……上面，under 在……下面。' },
  there: { u: 2, name: 'There is / There are', tip: '一个用 There is，两个以上用 There are：There are ten desks.' },
  these: { u: 3, name: 'this / these / those', tip: '一个用 this/that，多个用 these（近处）/ those（远处）。' },
  whose: { u: 3, name: "Whose …? It's Tom's.", tip: '问“是谁的”用 Whose；回答在名字后加 ’s：It’s Tom’s.' },
  mine: { u: 4, name: 'mine / yours', tip: '后面没有东西时用 mine、yours：It’s mine. 后面有东西用 my：my hat。' },
  ing: { u: 5, name: '正在做：be + 动词-ing', tip: '正在做某事：am/is/are + 动词-ing：He’s sleeping. What are you doing?' },
  ingsp: { u: 5, name: '-ing 的拼写', tip: 'run→running，swim→swimming，sit→sitting，hit→hitting（双写最后一个字母）。' },
  can: { u: 6, name: 'Can I have …?', tip: '想要东西：Can I have some milk, please? 回答 Here you are.' },
  sodo: { u: 7, name: 'I love … / So do I.', tip: '别人说 I love horses，你也喜欢就说 So do I，不喜欢就说 I don’t.' },
  prep: { u: 8, name: '方位：in / on / under / next to / behind / in front of / between', tip: 'behind 后面，in front of 前面，between 两者中间，next to 旁边。' },
  wear: { u: 9, name: "He's wearing … / has got", tip: '穿着用 is wearing；有用 has got（他/她）、have got（我/你/他们）。' },
  like: { u: 10, name: 'I like + 动词-ing', tip: '喜欢做某事：I like painting. 问：Do you like reading? 答：Yes, I do. / No, I don’t.' },
  would: { u: 11, name: 'Would you like …?', tip: '请别人吃东西：Would you like some cake? 回答 Yes, please. / No, thank you.' },
  want: { u: 12, name: 'I want to go to …', tip: '想去哪里：I want to go to the beach. 不想去：I don’t want to go to …' },
  where: { u: 8, name: "Where's …?", tip: '问在哪里用 Where：Where’s the blue car?' },
};

// 句型诊断：选一选补全句子（o[0] 是正确答案；同一个语法点出多道“对比题”）
const FILLS = [
  // be 动词（重中之重）
  { t: 'I ___ seven.', o: ['am', 'is', 'are'], g: 'be_am', cn: '我七岁。' },
  { t: 'I ___ happy.', o: ['am', 'is', 'are'], g: 'be_am', cn: '我很开心。' },
  { t: "I ___ Stella's brother.", o: ['am', 'is', 'are'], g: 'be_am', cn: '我是 Stella 的弟弟。' },
  { t: 'He ___ happy.', o: ['is', 'am', 'are'], g: 'be_is', cn: '他很开心。' },
  { t: 'She ___ my sister.', o: ['is', 'am', 'are'], g: 'be_is', cn: '她是我的妹妹。' },
  { t: 'It ___ a kite.', o: ['is', 'am', 'are'], g: 'be_is', cn: '它是一只风筝。' },
  { t: 'Simon ___ seven.', o: ['is', 'am', 'are'], g: 'be_is', cn: 'Simon 七岁。' },
  { t: 'You ___ tall.', o: ['are', 'is', 'am'], g: 'be_are', cn: '你很高。' },
  { t: 'We ___ the Star family.', o: ['are', 'is', 'am'], g: 'be_are', cn: '我们是 Star 一家。' },
  { t: 'They ___ my cousins.', o: ['are', 'is', 'am'], g: 'be_are', cn: '他们是我的表兄妹。' },
  { t: 'Stella and Suzy ___ sisters.', o: ['are', 'is', 'am'], g: 'be_are', cn: 'Stella 和 Suzy 是姐妹。' },
  // my / your
  { t: 'This is ___ brother, Simon.', o: ['my', 'I', 'me'], g: 'poss', cn: '这是我的弟弟 Simon。' },
  { t: 'Is this ___ pen?', o: ['your', 'you', 'yours'], g: 'poss', cn: '这是你的钢笔吗？' },
  // 问句
  { t: '___ old are you? I’m seven.', o: ['How', 'What', 'Who'], g: 'wh', cn: '你几岁了？我七岁。' },
  { t: "___'s this? It's a robot.", o: ['What', 'Who', 'How'], g: 'wh', cn: '这是什么？是一个机器人。' },
  { t: "___'s she? She's my sister.", o: ['Who', 'What', 'How'], g: 'wh', cn: '她是谁？她是我妹妹。' },
  // Who's he? / He's seven.（第1单元）
  { t: "___'s he? He's my brother.", o: ['Who', 'What', 'How'], g: 'who', cn: '他是谁？他是我的哥哥。' },
  { t: "This is my brother, Simon. ___ seven.", o: ["He's", "She's", "I'm"], g: 'who', cn: '这是我的弟弟 Simon，他七岁。' },
  { t: "This is my sister, Suzy. ___ four.", o: ["She's", "He's", "It's"], g: 'who', cn: '这是我的妹妹 Suzy，她四岁。' },
  { t: "Hello, ___ the Star family.", o: ["we're", "we", "I'm"], g: 'who', cn: '你好，我们是 Star 一家。' },
  { t: 'The ball is ___ the box.', o: ['in', 'at', 'of'], g: 'inon', cn: '球在盒子里。' },
  // There is / are
  { t: 'There ___ a ruler on the desk.', o: ['is', 'are', 'am'], g: 'there', cn: '桌子上有一把尺子。' },
  { t: 'There ___ ten desks.', o: ['are', 'is', 'am'], g: 'there', cn: '有十张课桌。' },
  { t: 'How many books are there? There ___ twelve.', o: ['are', 'is', 'am'], g: 'there', cn: '有几本书？有十二本。' },
  { t: '___ there a computer? Yes, there is.', o: ['Is', 'Are', 'Am'], g: 'there', cn: '有电脑吗？有。' },
  { t: 'Are there ten pens on the desk? No, there ___.', o: ["aren't", "isn't", "don't"], g: 'there', cn: '桌上有十支笔吗？没有。' },
  // this / these / those
  { t: '___ are my shoes.', o: ['These', 'This', 'It'], g: 'these', cn: '这些是我的鞋子。' },
  { t: '___ is my bag.', o: ['This', 'These', 'Those'], g: 'these', cn: '这是我的包。' },
  { t: 'Those ___ kites.', o: ['are', 'is', 'am'], g: 'these', cn: '那些是风筝。' },
  // whose
  { t: 'Whose ___ this camera?', o: ['is', 'are', 'am'], g: 'whose', cn: '这是谁的相机？' },
  { t: 'Whose ___ these shoes?', o: ['are', 'is', 'am'], g: 'whose', cn: '这些是谁的鞋子？' },
  { t: "Whose is this bag? It's ___.", o: ["Tom's", 'Tom', 'Toms'], g: 'whose', cn: '这是谁的包？是 Tom 的。' },
  // mine / yours
  { t: 'Is that hat yours? Yes, it’s ___.', o: ['mine', 'my', 'me'], g: 'mine', cn: '那顶帽子是你的吗？是的，是我的。' },
  { t: 'This is ___ bag.', o: ['my', 'mine', 'me'], g: 'mine', cn: '这是我的包。' },
  { t: 'Are those blue socks ___? Yes, they are.', o: ['yours', 'your', 'you'], g: 'mine', cn: '那双蓝袜子是你的吗？是的。' },
  // 进行时
  { t: 'What ___ you doing?', o: ['are', 'is', 'do'], g: 'ing', cn: '你在做什么？' },
  { t: "What's Grandpa doing? He's ___.", o: ['sleeping', 'sleep', 'sleeps'], g: 'ing', cn: '爷爷在做什么？他在睡觉。' },
  { t: "I'm ___ a book.", o: ['reading', 'read', 'reads'], g: 'ing', cn: '我在看书。' },
  { t: "She's ___.", o: ['running', 'runing', 'runs'], g: 'ingsp', cn: '她在跑步。' },
  { t: "He's ___ in the sea.", o: ['swimming', 'swiming', 'swim'], g: 'ingsp', cn: '他在海里游泳。' },
  { t: "The cat is ___ on the mat.", o: ['sitting', 'siting', 'sits'], g: 'ingsp', cn: '猫正坐在垫子上。' },
  // Can I have
  { t: 'Can I ___ some milk, please?', o: ['have', 'has', 'having'], g: 'can', cn: '我可以喝点牛奶吗？' },
  { t: '___ I have some bread, please?', o: ['Can', 'Am', 'Do'], g: 'can', cn: '我可以吃点面包吗？' },
  { t: 'Can I have some juice, please? — ___', o: ['Here you are.', 'Yes, I do.', 'So do I.'], g: 'can', cn: '我可以喝点果汁吗？——给你。' },
  { t: 'Can I have some ___, please?', o: ['rice', 'rices', 'a rice'], g: 'can', cn: '我可以吃点米饭吗？' },
  // So do I
  { t: 'I love horses. — So ___ I.', o: ['do', 'am', 'is'], g: 'sodo', cn: '我爱马。——我也是。' },
  { t: "I love frogs. — I ___. I love ducks.", o: ["don't", "doesn't", "am not"], g: 'sodo', cn: '我爱青蛙。——我不爱。我爱鸭子。' },
  { t: 'I love goats. — So do ___.', o: ['I', 'me', 'my'], g: 'sodo', cn: '我爱山羊。——我也是。' },
  { t: 'I ___ sheep.', o: ['love', 'loves', 'loving'], g: 'sodo', cn: '我喜爱绵羊。' },
  // 方位 / Where
  { t: "___'s the blue car? It's in front of the shop.", o: ['Where', 'What', 'Who'], g: 'where', cn: '蓝色的车在哪里？在商店前面。' },
  { t: "The café is ___ the shop and the park.", o: ['between', 'next', 'behind'], g: 'prep', cn: '咖啡馆在商店和公园中间。' },
  { t: "The car is in front ___ the shop.", o: ['of', 'to', 'on'], g: 'prep', cn: '车在商店前面。' },
  { t: "The cat is next ___ the sofa.", o: ['to', 'of', 'on'], g: 'prep', cn: '猫在沙发旁边。' },
  // wearing / has got
  { t: "She's ___ a red dress.", o: ['wearing', 'wear', 'wears'], g: 'wear', cn: '她穿着一条红裙子。' },
  { t: "They're wearing ___.", o: ['sunglasses', 'a sunglasses', 'sunglass'], g: 'wear', cn: '他们戴着太阳镜。' },
  { t: 'He ___ got a big hat.', o: ['has', 'have', 'is'], g: 'wear', cn: '他有一顶大帽子。' },
  { t: 'I ___ got a new watch.', o: ['have', 'has', 'am'], g: 'wear', cn: '我有一块新手表。' },
  // like + -ing
  { t: 'I like ___.', o: ['painting', 'paint', 'paints'], g: 'like', cn: '我喜欢画画。' },
  { t: 'I love ___ hockey.', o: ['playing', 'play', 'plays'], g: 'like', cn: '我非常喜欢打曲棍球。' },
  { t: 'Do you like reading? Yes, I ___.', o: ['do', 'am', 'like'], g: 'like', cn: '你喜欢看书吗？是的，我喜欢。' },
  { t: "I ___ like playing the guitar.", o: ["don't", "am not", "doesn't"], g: 'like', cn: '我不喜欢弹吉他。' },
  // Would you like
  { t: 'Would you like some fries? — ___', o: ['Yes, please.', 'Yes, I do.', 'Here you are.'], g: 'would', cn: '你想要薯条吗？——好的，谢谢。' },
  { t: '___ you like some cake?', o: ['Would', 'Do', 'Are'], g: 'would', cn: '你想吃蛋糕吗？' },
  { t: 'Would you like some lemonade? — No, ___.', o: ['thank you', 'please', 'I am'], g: 'would', cn: '你想喝柠檬水吗？——不了，谢谢。' },
  // want to
  { t: 'I want ___ go to the beach.', o: ['to', 'at', 'go'], g: 'want', cn: '我想去海滩。' },
  { t: 'Where do you want to go ___ holiday?', o: ['on', 'in', 'at'], g: 'want', cn: '你想去哪里度假？' },
  { t: "I ___ want to go to a big city.", o: ["don't", "am not", "isn't"], g: 'want', cn: '我不想去大城市。' },
];

// 看图情景选择
const SCENES = [
  { pic: 'p:👧:😊', t: '___ is happy.', o: ['She', 'He'], g: 'pron' },
  { pic: 'p:👦:😢', t: '___ is sad.', o: ['He', 'She'], g: 'pron' },
  { pic: 'tall:🧍‍♂️', t: 'He is ___.', o: ['tall', 'short'], g: 'adj' },
  { pic: 'short:🧍‍♀️', t: 'She is ___.', o: ['short', 'tall'], g: 'adj' },
  { pic: 'p:👦:😊', t: 'He is ___.', o: ['happy', 'sad'], g: 'adj' },
  { pic: 'p:👧:😢', t: 'She is ___.', o: ['sad', 'happy'], g: 'adj' },
  { pic: 'near:🪁', t: '___ is a kite.', o: ['This', 'That'], g: 'thisthat' },
  { pic: 'prep:in:⚽:box', t: 'The ball is ___ the box.', o: ['in', 'on'], g: 'inon' },
  { pic: 'prep:on:🐱:table', t: 'The cat is ___ the table.', o: ['on', 'under'], g: 'inon' },
  { pic: 'prep:under:⚽:table', t: 'The ball is ___ the table.', o: ['under', 'in'], g: 'inon' },
  { pic: 'p:👦:😊', t: "Who's he? ___ my brother.", o: ["He's", "She's"], g: 'who' },
  { pic: 'p:👧:😊', t: "Who's she? ___ my sister.", o: ["She's", "He's"], g: 'who' },
  { pic: 'far:🚚', t: '___ is a lorry.', o: ['That', 'This'], g: 'thisthat' },
  { pic: '3*🤖', t: '___ are robots.', o: ['These', 'This'], g: 'these' },
  { pic: 'far:2*📷', t: '___ are cameras.', o: ['Those', 'These'], g: 'these' },
  { pic: '4*📕', t: 'There ___ four books.', o: ['are', 'is'], g: 'there' },
  { pic: '📏', t: 'There ___ a ruler.', o: ['is', 'are'], g: 'there' },
  { pic: 'p:👴:💤', t: "Grandpa is ___.", o: ['sleeping', 'reading'], g: 'ing' },
  { pic: '🏊‍♀️', t: "She's ___.", o: ['swimming', 'running'], g: 'ing' },
  { pic: 'prep:under:🐱:table', t: 'The cat is ___ the table.', o: ['under', 'on'], g: 'prep' },
  { pic: 'prep:behind:🚗:🏪', t: 'The car is ___ the shop.', o: ['behind', 'in front of'], g: 'prep' },
  { pic: 'prep:front:🚗:🏪', t: 'The car is ___ the shop.', o: ['in front of', 'behind'], g: 'prep' },
  { pic: 'btw:🐶:🐱:🦆', t: 'The dog is ___ the cat and the duck.', o: ['between', 'next to'], g: 'prep' },
  { pic: 'p:👧:👗', t: "She's wearing a ___.", o: ['dress', 'shirt'], g: 'wear' },
  { pic: 'p:👦:🏀', t: 'He likes playing ___.', o: ['basketball', 'badminton'], g: 'like' },
];

// 判断对不对（✔ / ✘）
const JUDGES = [
  { s: 'I am seven.', ok: true, g: 'be_am' }, { s: 'I is seven.', ok: false, fix: 'I am seven.', g: 'be_am' },
  { s: 'She are happy.', ok: false, fix: 'She is happy.', g: 'be_is' }, { s: 'He is my brother.', ok: true, g: 'be_is' },
  { s: 'You is tall.', ok: false, fix: 'You are tall.', g: 'be_are' }, { s: 'They are my cousins.', ok: true, g: 'be_are' },
  { s: 'This is my pen.', ok: true, g: 'poss' }, { s: 'This is I pen.', ok: false, fix: 'This is my pen.', g: 'poss' },
  { s: "This is my sister. He's four.", ok: false, fix: "This is my sister. She's four.", g: 'who' }, { s: "Who's he? He's my brother.", ok: true, g: 'who' },
  { s: 'The ball is in the box.', ok: true, g: 'inon' },
  { s: 'I love cows. So am I.', ok: false, fix: 'I love cows. So do I.', g: 'sodo' }, { s: 'Can I have some rice, please? Here you are.', ok: true, g: 'can' },
  { s: 'There is two books.', ok: false, fix: 'There are two books.', g: 'there' }, { s: 'There are twelve desks.', ok: true, g: 'there' },
  { s: 'These is my shoes.', ok: false, fix: 'These are my shoes.', g: 'these' }, { s: 'Those are kites.', ok: true, g: 'these' },
  { s: "It's Tom's bag.", ok: true, g: 'whose' }, { s: 'Whose are this bag?', ok: false, fix: 'Whose is this bag?', g: 'whose' },
  { s: "It's mine.", ok: true, g: 'mine' }, { s: 'This is mine bag.', ok: false, fix: 'This is my bag.', g: 'mine' },
  { s: "He's sleeping.", ok: true, g: 'ing' }, { s: "She's run.", ok: false, fix: "She's running.", g: 'ing' },
  { s: 'Can I has some milk?', ok: false, fix: 'Can I have some milk?', g: 'can' }, { s: 'Can I have some bread, please?', ok: true, g: 'can' },
  { s: 'I love horses. So do I.', ok: true, g: 'sodo' },
  { s: "She's wearing a dress.", ok: true, g: 'wear' }, { s: 'He have got a hat.', ok: false, fix: 'He has got a hat.', g: 'wear' },
  { s: 'I like paint.', ok: false, fix: 'I like painting.', g: 'like' }, { s: 'I love playing hockey.', ok: true, g: 'like' },
  { s: 'Would you like some cake? Yes, please.', ok: true, g: 'would' },
  { s: 'I want go to the beach.', ok: false, fix: 'I want to go to the beach.', g: 'want' }, { s: 'I want to go to the mountains.', ok: true, g: 'want' },
];

// 句子排序（拖一拖拼成句子）
const ORDERS = [
  { s: 'I am seven years old.', g: 'be_am', u: 0 }, { s: 'She is my sister.', g: 'be_is', u: 0 }, { s: 'How old are you?', g: 'wh', u: 0 },
  { s: 'This is my brother.', g: 'poss', u: 1 }, { s: "Who's she? She's my sister.", g: 'who', u: 1 }, { s: 'The cat is under the table.', g: 'inon', u: 1 },
  { s: 'Can I have some chicken and rice?', g: 'can', u: 6 }, { s: 'I love ducks. So do I.', g: 'sodo', u: 7 },
  { s: 'There are ten desks.', g: 'there', u: 2 }, { s: 'Is there a ruler on the desk?', g: 'there', u: 2 },
  { s: 'Whose is this bag?', g: 'whose', u: 3 }, { s: 'These are my shoes.', g: 'these', u: 3 },
  { s: 'Is that hat yours?', g: 'mine', u: 4 },
  { s: 'What are you doing?', g: 'ing', u: 5 }, { s: 'Grandpa is sleeping on the sofa.', g: 'ing', u: 5 },
  { s: 'Can I have some milk?', g: 'can', u: 6 },
  { s: 'I love horses.', g: 'sodo', u: 7 },
  { s: 'The car is in front of the shop.', g: 'prep', u: 8 },
  { s: 'She is wearing a red dress.', g: 'wear', u: 9 },
  { s: 'I like playing hockey.', g: 'like', u: 10 },
  { s: 'Would you like some fries?', g: 'would', u: 11 },
  { s: 'I want to go to the beach.', g: 'want', u: 12 },
];

// 短对话理解（F=女声，M=男声）
const DIALOGS = [
  { u: 0, lines: [['M', 'How old are you?'], ['F', "I'm seven."]], q: 'How old is she?', o: ['7', '8', '9'] },
  { u: 0, lines: [['F', "What's this?"], ['M', "It's a pen."]], q: 'What is it?', o: ['🖊️', '📕', '📏'], pic: true },
  { u: 1, lines: [['F', "Who's he?"], ['M', "This is my brother, Simon. He's seven."]], q: 'How old is Simon?', o: ['7', '4', '10'] },
  { u: 1, lines: [['M', 'Where is my ball?'], ['F', "It's under the bed."]], q: 'Where is the ball?', o: ['under the bed', 'on the bed', 'in the box'] },
  { u: 2, lines: [['F', 'How many books are there?'], ['M', 'There are twelve.']], q: 'How many books are there?', o: ['12', '20', '2'] },
  { u: 2, lines: [['M', 'Is there a ruler on the desk?'], ['F', "No, there isn't. It's in my bag."]], q: 'Where is the ruler?', o: ['in the bag', 'on the desk', 'under the desk'] },
  { u: 3, lines: [['F', 'Whose is this camera?'], ['M', "It's Simon's."]], q: 'Whose camera is it?', o: ["Simon's", "Stella's", "Suzy's"] },
  { u: 3, lines: [['M', 'Whose are these kites?'], ['F', "They're Sue's."]], q: 'Whose are the kites?', o: ["Sue's", "Tom's", "Simon's"] },
  { u: 4, lines: [['F', 'Is that hat yours?'], ['M', "No, it isn't. It's Dad's."]], q: 'Whose is the hat?', o: ["Dad's", "the boy's", "Mum's"] },
  { u: 4, lines: [['M', "Where's the clock?"], ['F', "It's on the sofa."]], q: 'Where is the clock?', o: ['on the sofa', 'on the bed', 'in the bath'] },
  { u: 5, lines: [['M', 'What are you doing, Stella?'], ['F', "I'm reading."]], q: "What's Stella doing?", o: ['📖', '💤', '🏃‍♀️'], pic: true },
  { u: 5, lines: [['F', "What's Grandpa doing?"], ['M', "He's sleeping."]], q: "What's Grandpa doing?", o: ['💤', '📖', '🏊‍♂️'], pic: true },
  { u: 6, lines: [['F', 'Can I have some milk, please?'], ['M', 'Here you are.']], q: 'What does she want?', o: ['🥛', '🧃', '💧'], pic: true },
  { u: 6, lines: [['M', 'Can I have some chicken and rice?'], ['F', 'Here you are.']], q: 'What does he want?', o: ['🍗🍚', '🍗🍟', '🥚🍞'], pic: true },
  { u: 7, lines: [['F', 'I love ducks.'], ['M', 'So do I!']], q: 'What do they love?', o: ['🦆', '🐄', '🐸'], pic: true },
  { u: 7, lines: [['M', 'I love spiders.'], ['F', "I don't. I love frogs."]], q: 'What does she love?', o: ['🐸', '🕷️', '🐐'], pic: true },
  { u: 8, lines: [['F', "Where's the red car?"], ['M', "It's behind the hospital."]], q: 'Where is the red car?', o: ['behind the hospital', 'in front of the hospital', 'next to the park'] },
  { u: 8, lines: [['M', "Where's the café?"], ['F', "It's between the shop and the park."]], q: 'Where is the café?', o: ['between the shop and the park', 'next to the hospital', 'behind the shop'] },
  { u: 9, lines: [['F', "What's Grandpa wearing?"], ['M', "He's wearing a blue shirt and black shoes."]], q: 'What colour is his shirt?', o: ['blue', 'black', 'white'] },
  { u: 9, lines: [['M', "What's Mum wearing?"], ['F', "She's wearing a pink dress and a big hat."]], q: "What's Mum wearing?", o: ['👗👒', '👖👒', '👗🕶️'], pic: true },
  { u: 10, lines: [['F', 'Do you like playing basketball?'], ['M', "No, I don't. I like playing table tennis."]], q: 'What does he like?', o: ['🏓', '🏀', '🏸'], pic: true },
  { u: 10, lines: [['M', 'Do you like painting?'], ['F', 'Yes, I do. I love painting!']], q: 'Does she like painting?', o: ['Yes, she does.', "No, she doesn't."] },
  { u: 11, lines: [['M', 'Would you like some cake?'], ['F', 'Yes, please.']], q: 'What would she like?', o: ['🎂', '🍔', '🍉'], pic: true },
  { u: 11, lines: [['F', 'Would you like some lemonade?'], ['M', 'No, thank you. Can I have some orange juice?']], q: 'What does he want?', o: ['🧃', '🍋', '🥛'], pic: true },
  { u: 12, lines: [['F', 'Where do you want to go on holiday?'], ['M', 'I want to go to the mountains.']], q: 'Where does he want to go?', o: ['⛰️', '🏖️', '🏙️'], pic: true },
  { u: 12, lines: [['M', 'Do you want to go to the beach?'], ['F', "Yes! I want to swim in the sea."]], q: 'What does she want to do?', o: ['🏊‍♀️', '⛰️', '🛌'], pic: true },
];

// 故事片段听力（拔高项）：KB 人物 + 本册句型写成的短故事，题目简单
const STORIES = [
  {
    u: 3, title: "Simon's kite",
    text: ["This is Simon. He's seven.", "He's got a new kite. It's red and yellow.", '"Whose is this kite?" asks Suzy.', '"It\'s mine!" says Simon.',
      'They go to the park.', 'Oh no! The kite is in the tree.', 'Grandpa gets the kite. "Thank you, Grandpa!"'],
    qs: [{ q: 'What colour is the kite?', o: ['red and yellow', 'blue and green', 'pink and purple'] }, { q: 'Where is the kite?', o: ['in the tree', 'in the bag', 'on the bed'] }],
  },
  {
    u: 5, title: 'Where is Monty?',
    text: ["Marie can't find Monty.", 'Is he under the bed? No, he isn\'t.', 'Is he behind the sofa? No, he isn\'t.', 'Is he in the cupboard? No!',
      'Look! He\'s in the bath.', "He's sleeping!"],
    qs: [{ q: 'Where is Monty?', o: ['in the bath', 'under the bed', 'behind the sofa'] }, { q: "What's Monty doing?", o: ['💤', '📖', '🏃'], pic: true }],
  },
  {
    u: 7, title: 'On the farm',
    text: ['Stella is on Grandma\'s farm.', 'She can see a cow, a goat and three ducks.', '"I love ducks!" says Stella. "So do I!" says Simon.',
      'At dinner time, there\'s chicken, rice and bread.', '"Can I have some juice, please?" says Suzy. "Here you are."'],
    qs: [{ q: 'How many ducks are there?', o: ['3', '2', '4'] }, { q: 'What does Suzy want?', o: ['🧃', '🥛', '🍞'], pic: true }],
  },
  {
    u: 9, title: 'In town',
    text: ['Mrs Star and Suzy are in town.', 'The café is next to the park.', 'The shop is between the café and the hospital.',
      'Suzy is wearing a pink dress and a big hat.', 'Mrs Star is wearing sunglasses.'],
    qs: [{ q: 'Where is the café?', o: ['next to the park', 'behind the hospital', 'between the shops'] }, { q: "What's Suzy wearing?", o: ['👗👒', '👖👒', '🕶️👔'], pic: true }],
  },
  {
    u: 11, title: "Stella's birthday",
    text: ["It's Stella's birthday. She's eight today.", "There's a big cake and some lemonade.", '"Would you like some watermelon?" asks Mum. "Yes, please!"',
      'Simon likes playing basketball.', 'Stella loves painting. Her present is a new paint box.'],
    qs: [{ q: 'How old is Stella?', o: ['8', '7', '9'] }, { q: 'What does Stella love doing?', o: ['🎨', '🏀', '🎸'], pic: true }],
  },
  {
    u: 12, title: 'On holiday',
    text: ['The Star family are on holiday. They\'re at the beach.', 'The sun is hot.', 'Simon is swimming in the sea.', 'Suzy is playing in the sand.',
      'Stella has got a beautiful shell.', 'Grandpa doesn\'t want to go to the beach. He wants to go to the mountains.'],
    qs: [{ q: "What's Simon doing?", o: ['🏊‍♂️', '🏃‍♂️', '💤'], pic: true }, { q: 'Where does Grandpa want to go?', o: ['⛰️', '🏖️', '🏙️'], pic: true }],
  },
];

// 维度
const DIMS = [
  { k: 'read', name: '词汇认读' },
  { k: 'spell', name: '词汇拼写' },
  { k: 'listen', name: '听力理解' },
  { k: 'gram', name: '句型语法感知' },
  { k: 'speak', name: '口语朗读输出' },
];
