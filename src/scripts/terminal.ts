import { chooseTheme } from './theme';

const terminal = document.querySelector<HTMLDialogElement>('#terminal')!;
const input = terminal.querySelector<HTMLInputElement>('input')!;
const log = terminal.querySelector<HTMLElement>('[role=log]')!;
const suggestions = terminal.querySelector<HTMLElement>('.terminal-completions')!;
const form = terminal.querySelector<HTMLFormElement>('form')!;
const projects: {title:string; url:string}[] = JSON.parse(terminal.dataset.projects || '[]');
const email = terminal.dataset.email || '';
const commands = [
  'whoami', 'ls projects', 'cat about', 'skills', 'dsa', 'github', 'contact',
  'theme dark', 'theme light', 'clear', 'help', 'sudo hire-me', 'date',
];
const historyKey = 'bytarang.terminal-history';
let history: string[] = [];
try {
  const stored: unknown = JSON.parse(sessionStorage.getItem(historyKey) || '[]');
  if (Array.isArray(stored)) history = stored.filter((item): item is string => typeof item === 'string').slice(-40);
} catch { /* History stays in memory if browser storage is unavailable. */ }
let position = history.length;
let draft = '';
let matches: string[] = [];

function openTerminal() {
  if (document.querySelector('dialog[open]')) return;
  terminal.showModal(); input.focus();
}
document.querySelectorAll('[data-open-terminal]').forEach(button=>button.addEventListener('click',openTerminal));
terminal.querySelector('[data-quit]')?.addEventListener('click',()=>terminal.close());
terminal.addEventListener('click',event=>{ if(event.target===terminal) terminal.close(); });
document.addEventListener('keydown',event=>{
  if ((event.ctrlKey||event.metaKey) && event.key==='`') {
    event.preventDefault();
    if (terminal.open) terminal.close(); else openTerminal();
  }
});

function updateSuggestions() {
  const prefix = input.value.trim().toLowerCase();
  matches = prefix && !commands.includes(prefix) ? commands.filter(c=>c.startsWith(prefix)) : [];
  suggestions.replaceChildren();
  suggestions.hidden = matches.length === 0;
  for (const command of matches) {
    const button = document.createElement('button');
    button.type='button'; button.textContent=command;
    button.addEventListener('click',()=>complete(command));
    suggestions.append(button);
  }
}
function complete(value:string) {
  input.value=value; position=history.length; draft=value; updateSuggestions(); input.focus();
}
input.addEventListener('input',()=>{position=history.length; draft=input.value; updateSuggestions();});
input.addEventListener('keydown',event=>{
  if (event.isComposing) return;
  if (event.key==='Tab' && !event.shiftKey && matches.length) {
    event.preventDefault(); complete(matches[0]); return;
  }
  if (event.ctrlKey && event.key.toLowerCase()==='l') {
    event.preventDefault(); log.replaceChildren(); return;
  }
  if (event.key!=='ArrowUp' && event.key!=='ArrowDown') return;
  if (!history.length) return;
  event.preventDefault();
  if (position===history.length) draft=input.value;
  position=Math.max(0,Math.min(history.length,position+(event.key==='ArrowUp'?-1:1)));
  input.value=history[position] ?? draft;
  input.setSelectionRange(input.value.length,input.value.length); updateSuggestions();
});

function link(target:HTMLElement,title:string,url:string) {
  const a=document.createElement('a');
  a.textContent=title; a.href=url; target.append(a);
}
function line(target:HTMLElement,value:string) {
  const p=document.createElement('p'); p.textContent=value; target.append(p);
}
function respond(command:string,result:HTMLElement) {
  switch(command) {
    case 'help':
      line(result, 'Explore: whoami · ls projects · cat about · skills · dsa');
      line(result, 'Connect: github · contact · sudo hire-me');
      line(result, 'Workspace: theme dark · theme light · date · clear');
      line(result, 'A couple of things here answer to pwd and wave, too.');
      break;
    case 'whoami': line(result,'Tarang Agrawal. Developer, builder, and habitual tinkerer.'); break;
    case 'projects': case 'ls projects':
      projects.forEach(p=>link(result,p.title,p.url)); break;
    case 'cat about':
      line(result,'I like building things, breaking them, and figuring out how they work.');
      link(result,'Read the rest of about','/about/'); break;
    case 'skills':
      document.querySelectorAll('.tool-group').forEach(group=>{
        const title=group.querySelector('h3')?.textContent || '';
        const names=[...group.querySelectorAll('li span')].map(name=>name.textContent);
        line(result,title.padEnd(15)+names.join(' · '));
      }); break;
    case 'dsa': {
      const treeLink = document.createElement('a');
      treeLink.textContent = 'Try the binary search tree';
      treeLink.href = '#dsa';
      treeLink.addEventListener('click', () => terminal.close());
      result.append(treeLink);
      break;
    }
    case 'github': link(result,'github.com/Tarang06go',terminal.dataset.github!); break;
    case 'contact':
      link(result,email,'mailto:'+email);
      link(result,'GitHub',terminal.dataset.github!); link(result,'LinkedIn',terminal.dataset.linkedin!); break;
    case 'theme': case 'theme light': case 'theme dark': {
      const requested = command==='theme' ? undefined : command==='theme dark' ? 'dark' : 'light';
      line(result,'Theme set to '+chooseTheme(requested,input)+'.'); break;
    }
    case 'sudo hire-me':
      line(result,'No password needed. My inbox is open.'); link(result,email,'mailto:'+email); break;
    case 'date': {
      const stamp=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',dateStyle:'medium',timeStyle:'short'}).format(new Date());
      line(result,stamp+' IST · my local time'); break;
    }
    case 'pwd': line(result,'~/bytarang'); break;
    case 'wave':
      line(result,'▁▂▄▆█▆▄▂▁  A little pulse from this side of the screen.');
      link(result,'Play with the wave','/lab/'); break;
    case 'echo hello, world': case 'hello, world':
      line(result,'hello back, human_'); break;
    default: line(result,'Unknown command. Type help for the available commands.');
  }
}
form.addEventListener('submit',event=>{
  event.preventDefault();
  const value=input.value.trim();
  if (!value) return;
  if (history.at(-1)!==value) history.push(value);
  history=history.slice(-40);
  try {sessionStorage.setItem(historyKey,JSON.stringify(history));} catch {}
  position=history.length; draft=''; input.value=''; updateSuggestions();
  const command=value.toLowerCase().replace(/\s+/g,' ');
  if (command==='clear') {log.replaceChildren();return;}
  const block=document.createElement('div');
  const echo=document.createElement('p'); echo.className='terminal-echo'; echo.textContent='~ $ '+value;
  const result=document.createElement('div');
  respond(command,result); block.append(echo,result); log.append(block);
  while(log.children.length>30) log.firstElementChild?.remove();
  input.focus({preventScroll:true});
  const body=terminal.querySelector<HTMLElement>('.terminal-body')!;
  body.scrollTop=body.scrollHeight;
});
