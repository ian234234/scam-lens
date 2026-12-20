const $=id=>document.getElementById(id);
let lang='en', last=null;
const samples={
 en:["Congratulations! Your scholarship has been approved. Pay a processing fee now and send your banking details and verification code to claim your funds.","Reminder: tomorrow's class starts at 10 in the library. Please bring your assignment and review the course schedule on the usual campus portal.","Hello, please contact me when you can about this update."],
 es:["¡Felicitaciones! Tu beca ha sido aprobada. Paga una comisión ahora y envía tus datos bancarios y código de verificación para recibir el dinero.","Recuerda: mañana la clase empieza a las 10 en la biblioteca. Lleva tu tarea y revisa el horario en el portal del instituto.","Hola, por favor contáctame cuando puedas sobre esta actualización."]
};
const l=(en,es)=>lang==='en'?en:es;
function render(r){
 $('empty').hidden=true;$('result').hidden=false;
 const labels={high:l('High concern','Riesgo elevado'),review:l('Needs review','Requiere revisión'),low:l('Lower concern','Menor riesgo')};
 $('risk').className='risk '+r.level;$('risk').textContent=labels[r.level];
 $('result-title').textContent=r.level==='high'?l('Pause before responding','Detente antes de responder'):r.level==='low'?l('No strong pattern detected','No se detectó un patrón fuerte'):l('Verify independently','Verifica por otro canal');
 $('summary').textContent=r.known<4?l('Not enough familiar vocabulary to classify this reliably.','No hay suficiente vocabulario conocido para clasificarlo con fiabilidad.'):l('Based on a small synthetic training corpus and transparent warning indicators. This is not proof of fraud or safety.','Basado en un corpus sintético y señales transparentes. No confirma fraude ni seguridad.');
 $('score').textContent=r.known<4?'—':Math.round(r.raw*100)+'/100';$('bar').style.width=(r.known<4?0:r.raw*100)+'%';
 $('coverage').textContent=Math.round(r.coverage*100)+'%';
 $('signals').replaceChildren();for(const text of r.found.length?r.found.map(s=>lang==='en'?s.label:s.es):[l('No explicit indicator detected.','No se detectó un indicador explícito.')]){const li=document.createElement('li');li.textContent=text;$('signals').append(li)}
 $('words').replaceChildren();for(const item of r.evidence){const span=document.createElement('span');span.className='word';span.textContent=item.word+' '+(item.weight>0?'↑':'↓');span.title=item.weight>0?l('Increases suspicious signal','Aumenta señal de riesgo'):l('Decreases suspicious signal','Reduce señal de riesgo');$('words').append(span);}
 $('next').textContent=r.level==='high'?l('Do not send money, passwords or codes. Contact your institution using a known official channel.','No envíes dinero, contraseñas ni códigos. Contacta a tu institución por un canal oficial conocido.'):l('If unexpected, verify the sender independently. Do not rely on this result alone.','Si es inesperado, verifica al remitente por otro medio. No dependas solo de este análisis.');
}
function update(){ $('count').textContent=$('message').value.length+' / 3000'; }
function translate(){document.documentElement.lang=lang;document.querySelectorAll('[data-en]').forEach(e=>e.textContent=e.dataset[lang]);$('lang').textContent=l('Español','English');$('message').placeholder=l('Paste an email, SMS or chat message…','Pega un correo, SMS o mensaje…');if(last)render(last);}
$('lang').onclick=()=>{lang=lang==='en'?'es':'en';translate()};
$('message').oninput=update;
$('clear').onclick=()=>{$('message').value='';update();last=null;$('result').hidden=true;$('empty').hidden=false;$('message').focus()};
$('analyze').onclick=()=>{const t=$('message').value.trim();if(!t){$('message').focus();return;}last=ScamLens.analyze(t);render(last)};
document.querySelectorAll('[data-sample]').forEach(b=>b.onclick=()=>{$('message').value=samples[lang][Number(b.dataset.sample)];update();$('analyze').click()});
translate();update();
