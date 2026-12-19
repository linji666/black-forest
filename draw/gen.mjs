import fs from 'fs';

const cat = JSON.parse(fs.readFileSync('studio/templates/小猫1.chibi.json', 'utf8'));
cat.title = '呆猫';
cat.view = { yaw: 20, pitch: 0 };
fs.writeFileSync('draw/cat.chibi.json', JSON.stringify(cat, null, 1));

const dog = JSON.parse(fs.readFileSync('studio/templates/小狗1.chibi.json', 'utf8'));
dog.title = '笨狗';
dog.view = { yaw: -20, pitch: 0 };
fs.writeFileSync('draw/dog.chibi.json', JSON.stringify(dog, null, 1));

console.log('gen ok');
