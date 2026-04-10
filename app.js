
function show(s){
 document.querySelectorAll('.screen').forEach(x=>x.style.display='none');
 document.getElementById(s+'Screen').style.display='block';
}
show('habits');

// ---------- HABITS ----------
const habits=[
"Acordar antes das 8h","Treinar","Beber 2L água","Estudar 1h",
"Ler 10 páginas","Sem pornografia","Comer limpo","Dormir antes das 23h"
];
let hDiv=document.getElementById('habitsScreen');
hDiv.innerHTML="<h2>Hábitos do Dia</h2>";
habits.forEach((h,i)=>{
 let c=localStorage.getItem('h'+i)==='1';
 hDiv.innerHTML+=`<label><input type="checkbox" ${c?'checked':''}
 onchange="localStorage.setItem('h${i}',this.checked?'1':'0')"> ${h}</label><br><br>`;
});

// ---------- STREAK ----------
let sDiv=document.getElementById('streakScreen');
let streak=localStorage.getItem('streak')||0;
sDiv.innerHTML=`<h2>Streak</h2><h1>${streak} dias</h1>
<button onclick="incStreak()">+1 dia</button>`;
function incStreak(){streak++;localStorage.setItem('streak',streak);location.reload();}

// ---------- WORKOUT ----------
let wDiv=document.getElementById('workoutScreen');
wDiv.innerHTML=`<h2>Treino Casa</h2>
<ul><li>Flexões 3x15</li><li>Agachamento 3x20</li><li>Abdominal 3x20</li></ul>
<h2>Treino Academia</h2>
<ul><li>Supino 3x10</li><li>Puxada 3x10</li><li>Leg press 3x12</li></ul>`;

// ---------- MONEY ----------
let mDiv=document.getElementById('moneyScreen');
mDiv.innerHTML=`<h2>Controle Financeiro</h2>
<input id="desc" placeholder="Descrição">
<input id="val" type="number" placeholder="Valor">
<button onclick="addMoney()">Adicionar</button>
<ul id="list"></ul>`;
function addMoney(){
 let d=document.getElementById('desc').value;
 let v=document.getElementById('val').value;
 let li=document.createElement('li');
 li.textContent=d+" - R$ "+v;
 document.getElementById('list').appendChild(li);
}

// ---------- CALORIES ----------
let cDiv=document.getElementById('caloriesScreen');
cDiv.innerHTML=`<h2>Calorias do Dia</h2>
<input id="food" placeholder="Alimento">
<input id="cal" type="number" placeholder="Calorias">
<button onclick="addCal()">Adicionar</button>
<ul id="calList"></ul>
<h3 id="totalCal">Total: 0 kcal</h3>`;
let total=0;
function addCal(){
 let f=document.getElementById('food').value;
 let c=parseInt(document.getElementById('cal').value);
 total+=c;
 let li=document.createElement('li');
 li.textContent=f+" - "+c+" kcal";
 document.getElementById('calList').appendChild(li);
 document.getElementById('totalCal').innerText="Total: "+total+" kcal";
}
