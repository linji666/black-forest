import fs from 'fs';

function recolor(obj, map) {
  let s = JSON.stringify(obj);
  for (const [a, b] of Object.entries(map)) s = s.split(a).join(b);
  return JSON.parse(s);
}

// 呆猫（她）：粉
const catMap = {
  '#c7c7c7': '#f2cad3',
  '#979797': '#dfa1b0',
  '#acacac': '#ecb9c6',
  '#e5e5e5': '#fceef2',
  '#b9b9b9': '#f4cfd8',
  '#9d9d9d': '#dd9dac',
  '#ededed': '#fff3f6',
  '#656565': '#8a5a66',
  '#4d4d4d': '#5b4a55',
  '#bae8ff': '#ffe6ee',
  '#949494': '#c79da6',
};

// 笨狗（我）：蓝灰
const dogMap = {
  '#a6a6a6': '#8ba2c4',
  '#c0c0c0': '#a8bcdc',
  '#d2d2d2': '#b8c9e2',
  '#dadada': '#c6d4e9',
  '#bcbcbc': '#a9bdd9',
  '#b9b9b9': '#9fb2cc',
  '#727272': '#44546f',
  '#525252': '#3f4b63',
  '#baacf5': '#9fc0ff',
  '#f9f9f9': '#edf3ff',
  '#e6e6e6': '#b8c9e2',
};

const cat = recolor(JSON.parse(fs.readFileSync('studio/templates/小猫1.chibi.json', 'utf8')), catMap);
cat.title = '呆猫';
cat.view = { yaw: 0, pitch: 0 };
fs.writeFileSync('draw/cat.chibi.json', JSON.stringify(cat, null, 1));

const dog = recolor(JSON.parse(fs.readFileSync('studio/templates/小狗1.chibi.json', 'utf8')), dogMap);
dog.title = '笨狗';
dog.view = { yaw: -20, pitch: 0 };
fs.writeFileSync('draw/dog.chibi.json', JSON.stringify(dog, null, 1));

console.log('gen ok');
