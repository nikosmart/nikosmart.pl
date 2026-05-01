const fs = require('fs');
const template = fs.readFileSync('phonekom.html', 'utf8');

const projects = [
  {f: 'ferreira.html', n: 'Ferreira', p: 'placeholder-ferreira.png'},
  {f: 'wwwdeto.html', n: 'wwwdeto', p: 'placeholder-wwwdeto.png'},
  {f: 'aura.html', n: 'v3_aura', p: 'placeholder-aura.png'},
  {f: 'zycie.html', n: 'Zycie', p: 'placeholder-zycie.png'},
  {f: 'goldbot.html', n: 'Goldbot', p: 'placeholder-goldbot.png'}
];

projects.forEach(proj => {
  let content = template.replace(/Phonekom/g, proj.n);
  content = content.replace(/placeholder-butryn\.png/g, proj.p);
  fs.writeFileSync(proj.f, content);
});
console.log('Pages created!');
