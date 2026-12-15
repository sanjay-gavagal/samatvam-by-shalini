'use strict';
const zone='America/Los_Angeles';
const parts=new Intl.DateTimeFormat('en-US',{timeZone:zone,year:'numeric',month:'numeric',day:'numeric'}).formatToParts(new Date());
const field=k=>Number(parts.find(p=>p.type===k).value);
const today=new Date(Date.UTC(field('year'),field('month')-1,field('day')));
const monday=new Date(today);monday.setUTCDate(today.getUTCDate()-((today.getUTCDay()+6)%7));
const fmt=new Intl.DateTimeFormat('en-US',{timeZone:'UTC',month:'short',day:'numeric',year:'numeric'});
const first=document.querySelector('#this-week'),next=document.querySelector('#next-week');
function showWeek(offset){const start=new Date(monday);start.setUTCDate(start.getUTCDate()+7*offset);const end=new Date(start);end.setUTCDate(end.getUTCDate()+6);document.querySelector('#week-label').textContent=fmt.format(start)+' – '+fmt.format(end);first.setAttribute('aria-pressed',String(offset===0));next.setAttribute('aria-pressed',String(offset===1));}
first.addEventListener('click',()=>showWeek(0));next.addEventListener('click',()=>showWeek(1));showWeek(0);
