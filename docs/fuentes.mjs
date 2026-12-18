import {fichas} from './guia.mjs';
const root=document.querySelector('#fichas');
for(const [id,f] of Object.entries(fichas)){
  const section=document.createElement('section'); section.className='muestra'; section.id=id;
  const title=document.createElement('h2'); title.textContent=f.title;
  const text=document.createElement('p'); text.textContent=f.answer; section.append(title,text); root.append(section);
}
if(location.hash){document.getElementById(location.hash.slice(1))?.scrollIntoView();}
