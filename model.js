/* ScamLens: small, local multinomial Naive Bayes text classifier.
   Training data is synthetic and bilingual, not real messages. */
(function(root){
const data={
 suspicious:[
"urgent verify your account password immediately click the link to avoid suspension",
"your bank account has been blocked confirm your identity pin and security code",
"you have won a cash prize pay a small processing fee to claim it now",
"exclusive job offer work from home guaranteed income pay registration fee",
"your scholarship has been approved send your banking details and verification code",
"delivery failed pay customs fee using the link within 24 hours",
"your payment failed update credit card number and cvv here",
"we need your one time password to unlock your account",
"act now or your email account will be permanently deleted",
"free gift card enter personal information and password to claim",
"your account will be closed unless you verify credentials on this link",
"congratulations winner send a deposit before receiving your reward",
"urgente verifica tu cuenta contraseña ahora para evitar el bloqueo",
"tu banco ha bloqueado la cuenta confirma tu clave y código de seguridad",
"ganaste un premio paga una comisión para recibir el dinero",
"trabajo remoto sueldo garantizado sin experiencia paga inscripción",
"beca aprobada envía tus datos bancarios y código de verificación",
"paquete retenido paga la tarifa de aduana en este enlace",
"actualiza tarjeta crédito cvv para evitar suspensión",
"necesitamos tu código de un solo uso para desbloquear tu perfil",
"actúa inmediatamente o eliminaremos tu correo",
"regalo gratis ingresa datos personales para reclamar",
"transfiere dinero ahora para asegurar el puesto",
"tu cuenta será suspendida confirma credenciales en el enlace",
"urgent payment required to receive your scholarship grant",
"confirm your login details and forward the authentication code",
"deposita una garantía para acceder a la entrevista laboral",
"última oportunidad entrega tu contraseña y datos de la tarjeta",
"you are selected for a high paying job send us a refundable deposit",
"banco solicita token para liberar transferencia",
"verification required claim your refund by entering card details",
"te ofrecemos ingresos diarios seguros paga el curso obligatorio",
"cuenta limitada verifica tu identidad con la clave bancaria"
 ],
 benign:[
"your instructor posted the new course schedule on the official campus portal",
"meeting tomorrow at ten in the library bring your notes",
"the report is due on friday please upload your assignment on the usual platform",
"your library books are due next week renew in person",
"please review the attached meeting agenda for our study group",
"your order has shipped track it from your order history",
"the university published scholarship information on the official website",
"we received your job application and would like to schedule an interview",
"team lunch is scheduled for thursday confirm your attendance",
"the bank statement is available in your usual banking app",
"reminder never share your password or verification code with anyone",
"campus network maintenance will take place saturday morning",
"el profesor publicó el horario de clases en el portal del instituto",
"reunión mañana en la biblioteca trae tus apuntes",
"la tarea vence el viernes súbela a la plataforma habitual",
"los libros de biblioteca vencen la próxima semana",
"adjunto la agenda de la reunión del grupo de estudio",
"tu pedido fue despachado revisa el historial de compras",
"el instituto publicó información de becas en su sitio oficial",
"recibimos tu postulación queremos coordinar una entrevista",
"almuerzo de equipo el jueves confirma asistencia",
"el estado de cuenta está disponible en tu aplicación bancaria habitual",
"recuerda nunca compartir tu contraseña ni tus códigos",
"mantenimiento de la red del instituto el sábado",
"your application is under review please visit your usual student portal",
"you can check your scholarship status at the campus office",
"la entrevista será por videollamada confirma tu disponibilidad",
"no se solicita ningún pago para postular a la vacante",
"please update your class project before the deadline",
"la factura está disponible en el portal de clientes habitual",
"el horario de atención de secretaría cambió esta semana",
"your password reset was requested by you use the official app if needed",
"la profesora pide revisar los requisitos de la evaluación"
 ]};
const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const tokenize=s=>normalize(s).match(/[a-z0-9]+/g)||[];
function train(){
 const vocab=new Set(), models={};
 for(const [label,rows] of Object.entries(data)){
 let count={},total=0;
 for(const row of rows)for(const t of tokenize(row)){vocab.add(t);count[t]=(count[t]||0)+1;total++;}
 models[label]={count,total,docs:rows.length};
 }
 return {models,vocab};
}
const model=train();
const labels=['suspicious','benign'];
const signals=[
 {label:'Credentials or financial data',es:'Credenciales o datos financieros',regex:/\b(password|passcode|pin|cvv|otp|contrase[nñ]a|clave|token|codigo de (?:seguridad|verificacion|un solo uso)|banking details|datos bancarios)\b/i,weight:2},
 {label:'Urgency or threat',es:'Urgencia o amenaza',regex:/\b(urgent|urgente|immediately|inmediatamente|act now|actua|suspend|suspension|bloquead[oa]|bloqueo|24 hours|24 horas|permanently|ultima oportunidad)\b/i,weight:1},
 {label:'Upfront fee or deposit',es:'Pago anticipado o depósito',regex:/\b(fee|deposit|processing fee|registration fee|comision|garantia|deposit[ao]|paga|tarifa|inscripcion)\b/i,weight:2},
 {label:'Unexpected reward or offer',es:'Premio u oferta inesperada',regex:/\b(prize|reward|winner|ganaste|premio|regalo|guaranteed income|sueldo garantizado|ingresos diarios)\b/i,weight:1},
 {label:'Link or external redirect',es:'Enlace o redirección',regex:/https?:\/\/|www\.|\b(link|enlace|click)\b/i,weight:1}
];
function analyze(input){
 const tokens=tokenize(input),known=tokens.filter(t=>model.vocab.has(t)); 
 const scores=labels.map(l=>{const m=model.models[l];return Math.log(.5)+known.reduce((s,t)=>s+Math.log(((m.count[t]||0)+1)/(m.total+model.vocab.size)),0)});
 const raw=1/(1+Math.exp(Math.max(-700,Math.min(700,scores[1]-scores[0]))));
 const found=signals.filter(s=>s.regex.test(normalize(input)));
 const coverage=tokens.length?known.length/tokens.length:0;
 const enough=known.length>=4 && coverage>=.55;
 const negated=/\b(never share|do not share|no compart|nunca compart|no se solicita|no payment required)\b/i.test(normalize(input));
 const strong=found.reduce((s,x)=>s+x.weight,0)>=4&&!negated;
 const level=strong||(enough&&raw>=.8)?'high':(!enough||raw>.25||found.length&&!negated)?'review':'low';
 const unique=[...new Set(known)];
 const evidence=unique.map(t=>{const a=model.models.suspicious,b=model.models.benign;return {word:t,weight:Math.log(((a.count[t]||0)+1)/(a.total+model.vocab.size))-Math.log(((b.count[t]||0)+1)/(b.total+model.vocab.size))}}).sort((a,b)=>Math.abs(b.weight)-Math.abs(a.weight)).slice(0,6);
 return {level,raw,coverage,known:known.length,total:tokens.length,found,evidence,negated};
}
const api={analyze,data,tokenize};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
else root.ScamLens=api;
})(typeof globalThis!=='undefined'?globalThis:this);
