// Confirme telefone e endereço com o responsável antes de publicar.
const CONFIG={whatsapp:"5582999956117"}; // número informado anteriormente; validar antes de usar
const intro=document.getElementById('intro'), introVideo=document.getElementById('introVideo');
function closeIntro(){if(!intro||intro.classList.contains('hide'))return;intro.classList.add('hide');sessionStorage.setItem('wvIntroSeen','1');introVideo?.pause();}
if(sessionStorage.getItem('wvIntroSeen'))closeIntro();else{introVideo?.addEventListener('ended',closeIntro,{once:true});setTimeout(closeIntro,8500);}
document.getElementById('skipIntro').addEventListener('click',closeIntro);
const nav=document.getElementById('nav');document.getElementById('hamb').addEventListener('click',()=>nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
const wa=msg=>'https://wa.me/'+CONFIG.whatsapp+'?text='+encodeURIComponent(msg);
document.getElementById('waMain').href=wa('Olá! Gostaria de conversar sobre imóveis.');
document.getElementById('waFloat').href=wa('Olá! Vim pelo site e gostaria de mais informações.');
document.getElementById('searchForm').addEventListener('submit',e=>{e.preventDefault();const type=document.getElementById('type').value,purpose=document.getElementById('purpose').value,place=document.getElementById('place').value||'A combinar';window.open(wa(`Olá! Procuro: ${type}. Finalidade: ${purpose}. Localização: ${place}. Poderia me ajudar?`),'_blank','noopener');});
document.getElementById('contactForm').addEventListener('submit',e=>{e.preventDefault();const name=document.getElementById('name').value.trim(),interest=document.getElementById('interest').value,message=document.getElementById('message').value.trim();window.open(wa(`Olá! Meu nome é ${name}. Tenho interesse em: ${interest}. ${message}`),'_blank','noopener');});
document.querySelectorAll('[data-type]').forEach(el=>el.addEventListener('click',()=>document.getElementById('type').value=el.dataset.type));
document.getElementById('year').textContent=new Date().getFullYear();