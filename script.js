const yes=document.getElementById('yes');
const no=document.getElementById('no');
const bear=document.getElementById('bear');
const question=document.getElementById('question');
const note=document.getElementById('note');
const card=document.getElementById('card');
const messages=[
 "What if I asked really nicely?",
 "With a chocolate rice cake on top 🍫",
 "PLEASE POOKIE",
 "I'm going to die (dramatic bear mode)",
 "ok but talking to nathan??",
 "STOOOOP 😭",
 "Pretty please? 💕",
 "You can't say no forever!"
];
let count=0;
no.addEventListener('click',()=>{
 count++;
 no.textContent=messages[(count-1)%messages.length];
 bear.textContent=count%2?'🐻‍❣️':'🥺🐻';
 note.textContent='You can still choose YES 💗';
});
yes.addEventListener('click',()=>{
 card.classList.add('ending');
 bear.textContent='🧸💗🐻';
 question.textContent='WOOOOOO!!! I love you pookie!! :)';
 document.getElementById('buttons').classList.add('hidden');
 note.textContent='💕 Happy Valentine’s Day! 💕';
 document.querySelector('.hearts').innerHTML='<span class="heart" style="left:8%;top:20%">♥</span><span class="heart" style="left:80%;top:18%">♥</span><span class="heart" style="left:15%;top:75%">💗</span><span class="heart" style="left:78%;top:70%">♥</span><span class="heart" style="left:45%;top:10%">♡</span>';
});
