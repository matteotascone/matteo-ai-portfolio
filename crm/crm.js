const $=s=>document.querySelector(s)
const detail=$('#detail'), editor=$('#editor'), search=$('#search'), team=$('#team')
const people=['Andrea','Sara','Luca'], stages=['Nuova richiesta','In valutazione','Preventivo inviato','Confermata','Persa']
const tabs=['Trattative','Clienti','Attività','Comunicazioni']
const key='spazio-eventi-v1'
const date=(n=0)=>{const d=new Date();d.setDate(d.getDate()+n);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
const fmt=s=>s.split('-').reverse().join('/')
const money=n=>Number(n).toLocaleString('it-IT',{style:'currency',currency:'EUR',maximumFractionDigits:0})
const esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const now=()=>new Date().toLocaleString('it-IT',{dateStyle:'short',timeStyle:'short'})
function seed(){
 const clients=['Arco Studio|Marta Villa|Milano','Bosco Lab|Paolo Bassi|Monza','Forma Nord|Eva Costa|Rho','Nodo Verde|Marco Riva|Milano','Linea Otto|Irene Moretti|Lodi','Ponte Blu|Enrico Sala|Como','Vela Design|Ada Serra|Milano'].map((s,id)=>{
 const [name,person,city]=s.split('|');return {id,name,person,city,email:'eventi@'+name.toLowerCase().replaceAll(' ','')+'.example'}})
 const deals=[
 [0,'Workshop · 20 persone',1450,0,0,19,'Serve una sala con proiettore. Possiamo includere il pranzo?', 'Chiarire orari e budget',0],
 [1,'Presentazione prodotto',4200,0,1,39,'Ci aspettiamo 70 ospiti. Avete uno spazio per le prove?', 'Verificare sala e palco',1],
 [2,'Formazione vendite',2800,1,2,22,'Confermati 35 partecipanti. Richiesti due gruppi di lavoro.', 'Inviare due opzioni di sala',-1],
 [3,'Cena aziendale',6300,1,1,48,'La direzione vuole valutare un menu vegetariano per 90 persone.', 'Concordare la degustazione',2],
 [4,'Convention annuale',12500,2,0,65,'Inviata offerta con regia audio e tre sale. In attesa degli acquisti.', 'Richiamare ufficio acquisti',0],
 [5,'Riunione direzione',1900,2,2,15,'Inviato preventivo per 12 persone con pranzo e parcheggio.', 'Verificare approvazione',3],
 [6,'Incontro distributori',5600,3,1,28,'Accettata offerta per 80 ospiti. Richiesto accesso anticipato.', 'Passare programma alla logistica',1],
 [0,'Colazione di lavoro',950,3,0,10,'Confermata sala dalle 8.30 alle 10.30 con servizio caffè.', 'Confermare numero ospiti',2],
 [1,'Evento fuori sede',3200,4,1,35,'Scelta una sede interna per ridurre i costi.', '',0]
 ].map(([client,name,value,stage,o,day,msg,task,due],id)=>({id,client,name,value,stage,owner:people[o],event:date(day),
 tasks:task?[{name:task,owner:people[o],due:date(due),done:false}]:[],
 log:[{type:stage===2?'Email inviata':'Email ricevuta',text:msg,when:fmt(date(-1))+' 14:30',owner:people[o]},
 ...(stage?[{type:'Telefonata',text:'Raccolte le esigenze per '+name+'. Referente: '+clients[client].person+'.',when:fmt(date(-5))+' 10:15',owner:people[o]}]:[])]}))
 return {clients,deals}
}
let db,tab=0,mode='Attive',current=null
try{db=JSON.parse(localStorage.getItem(key))}catch{}
db??=seed()
function save(){
 try{localStorage.setItem(key,JSON.stringify(db))}catch{$('#storage').textContent='Salvataggio non disponibile. Dati solo in memoria'}
}
const c=d=>db.clients[d.client]
const btn=(a,t,cl='')=>'<button type="button" class="'+cl+'" data-action="'+a+'">'+esc(t)+'</button>'
const opts=(list,val)=>list.map((v,i)=>'<option value="'+esc(v)+'" '+(v===val?'selected':'')+'>'+esc(v)+'</option>').join('')
team.innerHTML=opts(['Tutti i responsabili',...people])
const match=(...v)=>v.join(' ').toLowerCase().includes(search.value.trim().toLowerCase())
const owned=o=>!team.selectedIndex||team.value===o
const total=list=>money(list.reduce((s,d)=>s+d.value,0))
const avatar=x=>'<span class="avatar" style="--bg:'+['#ffebc3','#d6e7ff','#d7f0e5','#ebe2ff'][x.id%4]+'">'+esc(x.name.split(/\s+/).slice(0,2).map(w=>w[0]).join('').toUpperCase())+'</span>'
const due=t=>t.done?'<span class="badge">Completata</span>':'<span class="badge '+(t.due<date()?'late':t.due===date()?'today':'')+'">'+(t.due===date()?'Oggi':(t.due<date()?'Scaduta · ':'')+fmt(t.due))+'</span>'
const next=d=>d.tasks.filter(t=>!t.done).sort((a,b)=>a.due.localeCompare(b.due))[0]
const empty='<p class="box">Nessun risultato. Controlla i filtri o aggiungi un elemento.</p>'
function card(d){
 const t=next(d)
 return '<button class="card" data-action="deal:'+d.id+'">'+avatar(c(d))+esc(c(d).name)+'<b>'+esc(d.name)+'</b>'+money(d.value)+'<br><small>Evento del '+fmt(d.event)+'</small><div class="line"><small>'+esc(d.owner)+'</small>'+(t?due(t):'')+'</div><small>'+esc(t?.name??(d.stage<3?'Da pianificare':'Nessuna attività aperta'))+'</small></button>'
}
function taskRow(d,t,inside=false){
 const id=d.id+':'+d.tasks.indexOf(t)
 return '<article><div class="grow"><b>'+esc(t.name)+'</b><small>'+esc(t.owner)+' · '+fmt(t.due)+'</small>'+(inside?'':btn('deal:'+d.id,c(d).name+' / '+d.name,'link'))+'</div>'+due(t)+btn('editTask:'+id,'Modifica','link')+btn('toggle:'+id,t.done?'Riapri':'Completa')+'</article>'
}
function logRow(d,l,inside=false){
 return '<div class="box"><div class="row"><b>'+esc(l.type)+'</b><small>'+esc(l.when)+' · '+esc(l.owner)+'</small></div><p>'+esc(l.text)+'</p>'+(inside?'':btn('deal:'+d.id,c(d).name+' / '+d.name,'link'))+'</div>'
}
function render(){
 $('#nav').innerHTML=tabs.map((v,i)=>btn('tab:'+i,v,tab===i?'active':'')).join('')
 $('#title').textContent=tabs[tab]
 $('#new').textContent=['+ Nuova trattativa','+ Nuovo cliente','+ Nuova attività','+ Registra comunicazione'][tab]
 const list=db.deals.filter(d=>match(c(d).name,c(d).person,d.name,...d.tasks.map(t=>t.name),...d.log.map(l=>l.text)))
 let html='',summary=''
 if(tab===0){
 const visible=list.filter(d=>owned(d.owner)&&(mode==='Perse'?d.stage===4:d.stage!==4))
 const open=visible.filter(d=>d.stage<3)
 summary=btn('mode:0','In corso e confermate',mode==='Attive'?'primary':'')+btn('mode:1','Perse',mode==='Perse'?'primary':'')
 html='<p style="margin-bottom:16px">'+(mode==='Perse'?'Valore perso '+total(visible):'<b>'+open.length+' aperte · '+total(open)+'</b> in trattativa　 /　 '+total(visible.filter(d=>d.stage===3))+' confermati')+'</p><div class="board">'
 stages.forEach((s,i)=>{
 if((i===4)!==(mode==='Perse'))return
 const group=visible.filter(d=>d.stage===i)
 html+='<div class="column" style="--tone:'+['#6695df','#eab346','#9174d3','#2eaa89','#be6262'][i]+'"><h3>'+s+' · '+group.length+'</h3><small>'+total(group)+'</small>'+group.map(card).join('')+'</div>'
 })
 html+='</div>'
 }else if(tab===1){
 const clients=db.clients.filter(x=>match(x.name,x.city,x.person,x.email)&&(!team.selectedIndex||db.deals.some(d=>d.client===x.id&&owned(d.owner))))
 summary=clients.length+' clienti'
 html=clients.map(x=>{
 const deals=db.deals.filter(d=>d.client===x.id)
 return '<article>'+avatar(x)+'<div class="grow"><b>'+esc(x.name)+'</b><small>'+esc(x.city)+'</small></div><div class="grow">'+esc(x.person)+'<small>'+esc(x.email)+'</small></div>'+deals.length+' trattative '+btn('client:'+x.id,'Apri scheda')+'</article>'
 }).join('')
 }else if(tab===2){
 const tasks=list.flatMap(d=>d.tasks.filter(t=>owned(t.owner)).map(t=>({d,t}))).sort((a,b)=>a.t.done-b.t.done||a.t.due.localeCompare(b.t.due))
 summary=tasks.filter(x=>!x.t.done).length+' da fare · '+tasks.filter(x=>!x.t.done&&x.t.due<date()).length+' scadute'
 html=tasks.map(({d,t})=>taskRow(d,t)).join('')
 }else{
 const logs=list.flatMap(d=>d.log.filter(l=>owned(l.owner)&&!l.system).map(l=>({d,l}))).sort((a,b)=>(b.l.ts||0)-(a.l.ts||0)||b.l.when.split(' ')[0].split('/').reverse().join('').localeCompare(a.l.when.split(' ')[0].split('/').reverse().join('')))
 summary=logs.length+' comunicazioni'
 html=logs.map(({d,l})=>logRow(d,l)).join('')
 }
 $('#summary').innerHTML=summary
 $('#view').innerHTML=html||empty
}
function show(dialog,html){
 dialog.innerHTML=html
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
}
function heading(name){return '<div class="row"><h2>'+esc(name)+'</h2>'+btn('close','Chiudi')+'</div>'}
function client(x){
 current=['client',x.id]
 const list=db.deals.filter(d=>d.client===x.id)
 show(detail,heading(x.name)+'<div class="box">'+esc(x.person)+' · '+esc(x.city)+'<p>'+esc(x.email)+'</p>'+btn('editClient:'+x.id,'Modifica cliente')+'</div>'+btn('addDeal:'+x.id,'+ Nuova trattativa','primary')+'<h3>Trattative del cliente</h3>'+list.map(d=>'<small>'+stages[d.stage]+'</small>'+card(d)).join('')+'<h3>Comunicazioni</h3>'+list.flatMap(d=>d.log.filter(l=>!l.system).map(l=>logRow(d,l))).join(''))
}
function deal(d){
 current=['deal',d.id]
 show(detail,heading(d.name)+btn('client:'+d.client,c(d).name+' · '+c(d).person,'link')+
 '<div class="box"><div class="row"><strong>'+money(d.value)+'</strong><span class="badge">'+stages[d.stage]+'</span></div><p>Evento del '+fmt(d.event)+' · '+esc(d.owner)+'</p>'+btn('editDeal:'+d.id,'Modifica fase e dettagli')+'</div><div class="row">'+btn('log:'+d.id,'+ Registra comunicazione','primary')+btn('task:'+d.id,'+ Attività')+'</div><h3>Attività</h3>'+(d.tasks.map(t=>taskRow(d,t,true)).join('')||'Nessuna attività')+'<h3>Storico della trattativa</h3>'+d.log.map(l=>logRow(d,l,true)).join(''))
}
const field=(label,k,v='',type='text')=>'<label>'+label+'<input required maxlength="120" type="'+type+'" name="'+k+'" value="'+esc(v)+'" '+(type==='number'?'min="0" max="99999999"':'')+'></label>'
const select=(label,k,items,val)=>'<label>'+label+'<select name="'+k+'">'+opts(items,val)+'</select></label>'
const pick=(label,k,items,id)=>'<label>'+label+'<select name="'+k+'">'+items.map(x=>'<option value="'+x.id+'" '+(x.id===id?'selected':'')+'>'+esc(x.name)+'</option>').join('')+'</select></label>'
function form(title,body,commit,submit='Salva'){
 show(editor,heading(title)+'<form>'+body+'<p role="alert"></p><button class="primary">'+submit+'</button></form>')
 editor.querySelector('form').onsubmit=e=>{
 e.preventDefault()
 const data=Object.fromEntries(new FormData(e.target))
 for(const k in data)data[k]=data[k].trim()
 const error=Object.values(data).includes('')?'Compila tutti i campi.':commit(data)
 if(error){editor.querySelector('[role=alert]').textContent=error;return}
 editor.close();save();render()
 }
}
function record(d,text,type='Aggiornamento',owner=d.owner,system=true){
 d.log.unshift({text,type,owner,system,when:now(),ts:Date.now()})
}
function editClient(x){
 form(x?'Modifica cliente':'Nuovo cliente',field('Azienda','name',x?.name)+field('Referente','person',x?.person)+field('Email','email',x?.email,'email')+field('Città','city',x?.city),v=>{
 if(db.clients.some(y=>y!==x&&y.email.toLowerCase()===v.email.toLowerCase()))return 'Email già presente. Apri la scheda esistente.'
 if(!x){x={id:db.clients.length};db.clients.push(x)}
 Object.assign(x,v);client(x)
 })
}
function editDeal(d,id){
 form(d?'Modifica trattativa':'Nuova trattativa',(d?'':pick('Cliente','client',db.clients,id))+field('Evento','name',d?.name)+field('Data evento','event',d?.event||date(30),'date')+field('Importo in euro','value',d?.value,'number')+select('Responsabile','owner',people,d?.owner)+select('Fase','stage',stages,stages[d?.stage])+'<small>Alla conferma viene creata un’attività per il passaggio al team operativo. Se la trattativa è persa, le attività aperte vengono archiviate.</small>',v=>{
 const stage=stages.indexOf(v.stage)
 const old=d?.stage
 if(!d){d={id:db.deals.length,tasks:[],log:[]};db.deals.push(d);v.client=Number(v.client)}
 const changes=old===undefined?'Nuova trattativa':stages[old]+' → '+v.stage
 Object.assign(d,v,{stage,value:Number(v.value)})
 record(d,changes+' · '+money(d.value)+' · '+d.owner+' · evento del '+fmt(d.event))
 if(stage===4||old===3&&stage!==3){
 d.tasks.filter(t=>!t.done&&(stage===4||t.handoff)).forEach(t=>{record(d,'Archiviata attività: '+t.name);d.tasks.splice(d.tasks.indexOf(t),1)})
 }
 if(stage===3&&old!==3){
 d.tasks.push({name:'Condividere programma e requisiti con il team operativo',due:date(),owner:d.owner,done:false,handoff:true})
 record(d,'Creato passaggio al team operativo per oggi.')
 }
 deal(d)
 })
}
function activity(d,t,log){
 const options=d?'':pick('Trattativa','id',db.deals.map(x=>({id:x.id,name:c(x).name+' / '+x.name})))
 const body=log?select('Canale','type',['Telefonata','Email ricevuta','Email inviata','Riunione','Messaggio'])+'<label>Resoconto<textarea required maxlength="1800" name="text" placeholder="Cosa avete concordato?"></textarea></label><small>Annota uno scambio già avvenuto. Nessuna comunicazione sarà inviata.</small>':
 field('Cosa fare','name',t?.name)+field('Scadenza','due',t?.due||date(),'date')
 form(log?'Registra comunicazione':t?'Modifica attività':'Nuova attività',options+body+select(log?'Registrata da':'Assegna a','owner',people,t?.owner||d?.owner),v=>{
 const target=d||db.deals[Number(v.id)]
 if(log)record(target,v.text,v.type,v.owner,false)
 else{
 if(target.stage===4)return 'Riapri la trattativa prima di aggiungere attività.'
 if(t)Object.assign(t,v)
 else target.tasks.push({...v,done:false})
 record(target,(t?'Attività aggiornata: ':'Nuova attività: ')+v.name+' · '+fmt(v.due),'Attività',v.owner)
 }
 deal(target)
 },log?'Aggiungi allo storico':'Salva attività')
}
document.addEventListener('click',e=>{
 const button=e.target.closest('[data-action]')
 if(!button)return
 const [a,i,j]=button.dataset.action.split(':')
 const d=db.deals[+i],x=db.clients[+i],t=d?.tasks[+j]
 switch(a){
 case 'close':button.closest('dialog').close();break
 case 'tab':tab=+i;search.value='';team.selectedIndex=0;mode='Attive';render();break
 case 'mode':mode=+i?'Perse':'Attive';render();break
 case 'client':client(x);break
 case 'deal':deal(d);break
 case 'editClient':editClient(x);break
 case 'editDeal':editDeal(d);break
 case 'addDeal':editDeal(null,+i);break
 case 'editTask':case 'task':case 'log':activity(d,t,a==='log');break
 case 'toggle':
 t.done=!t.done;record(d,(t.done?'Completata: ':'Riaperta: ')+t.name,'Attività',t.owner)
 save();render();if(detail.open)deal(d);break
 case 'reset':form('Ripristinare la demo?','<p>Le modifiche locali verranno sostituite dai dati di esempio.</p>',()=>{db=seed();search.value='';team.selectedIndex=0;mode='Attive';tab=0},'Ripristina dati di esempio')
 }
})
$('#new').onclick=()=>[()=>editDeal(),()=>editClient(),()=>activity(),()=>activity(null,null,true)][tab]()
search.oninput=team.onchange=render
save()
render()
