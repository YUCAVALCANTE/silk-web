// Coral Web: o motor do jogo (trilhas de HTML & CSS e de JavaScript). O conteúdo fica em conteudo/.
{
const L=(pt,en)=>[pt,en];
const M=(p,code,opts,a,ex)=>({k:'mc',p,code,opts,a,ex});
const T=(p,code,ans,ex)=>({k:'tx',p,code,ans,ex});
const B=(p,ans,extra,ex)=>({k:'bd',p,ans,extra,ex});
const P={gap:L('Complete as lacunas','Fill in the blanks'),out:L('O que aparece no console?','What gets logged to the console?'),tp:L('Qual é o tipo deste valor?','What is the type of this value?'),pick:L('Qual opção está correta?','Which option is correct?'),typ:L('Digite o que aparece no console','Type what gets logged'),tela:L('O que aparece na página?','What shows up on the page?'),tag:L('Qual tag faz isso?','Which tag does this?'),prop:L('Qual propriedade de CSS faz isso?','Which CSS property does this?')};
const NADA=L('Nada','Nothing'),ERRO=L('Dá erro','Error');
let UNITS=[],ALL=[];
const UI={pt:{sub:'Do primeiro &lt;h1&gt; ao primeiro app: uma lição por vez.',of:'de',lessons:'lições concluídas',unit:'Mundo',start:'Jogar',lock:'Termine a lição anterior para liberar esta.',newIdea:'Nova ideia',got:'Entendi',check:'Verificar',cont:'Continuar',right:['Isso aí!','Mandou bem!','Perfeito!','Boa!'],wrong:'Quase!',ans:'Resposta certa:',typeHere:'Digite aqui',typeLinhas:'Uma linha depois da outra, separadas por espaço',typeLinhasTx:'Aparece mais de uma linha: escreva todas, na ordem, separadas por um espaço (ex.: 1 2 3).',tap:'Toque nos blocos na ordem certa',done:'Lição completa!',doneTx:'Cada lição feita deixa a próxima liberada.',fail:'Acabaram as vidas',failTx:'Sem problema: revise a ideia e tente de novo.',retry:'Tentar de novo',back:'Voltar à trilha',xp:'XP',acc:'Acertos',streak:'Sequência',soon:'Depois desta trilha',trilhas:'Trilhas',tHtml:'HTML & CSS',tJs:'JavaScript',tPy:'Python',comecarH:'Começar por HTML & CSS',comecarJ:'Começar por JavaScript',previa:'Prévia ao vivo',metas:'Metas',metaOk:'feito',metaNao:'falta',paginaDica:'Escreva HTML (e CSS dentro de &lt;style&gt;). A prévia muda enquanto você digita. Tab indenta; para sair do editor pelo teclado, aperte Esc e depois Tab.',paginaQuase:'Quase: ainda falta {n} meta(s).',outraTrilha:'Ir para a trilha {t}',pyLink:'Aprender Python no Coral.py',nivelUp:'NOVO NÍVEL',certLinha:'{n} mundos e {l} lições de {t}.',fonte:'Texto',fontePix:'normal',fonteLeg:'maior',cert:'Certificado',certT:'Seu certificado',certTx:'Você terminou a trilha inteira! Escreva o nome que vai aparecer no certificado. Ele é criado aqui no seu aparelho e não é enviado para lugar nenhum.',certNome:'Nome',certBaixar:'Baixar certificado',certFechar:'Fechar',certL1:'Certificado de conclusão',certL2:'concluiu uma trilha completa do Coral Web:',certData:'Em',legal:'Ao entrar, você concorda com os <a href="termos.html">termos de uso</a> e a <a href="privacidade.html">política de privacidade</a>.',privacidade:'Privacidade',termos:'Termos',creditos:'Créditos',numeros:'Números abertos',baixar:'Baixar meus dados',apagar:'Apagar minha conta',apagarT:'Apagar sua conta?',apagarTx:'Isso apaga sua conta e todo o progresso salvo na nuvem, na hora e de vez, no Coral Web e no Coral.py (a conta é a mesma). Não dá para desfazer. O progresso guardado neste navegador também é apagado.',apagarSim:'Apagar de vez',apagarNao:'Cancelar',apagado:'Conta apagada. Obrigado por ter jogado!',apagarErro:'Não deu para apagar agora. Tente de novo em instantes.',metricas:'Métricas anônimas',ligadas:'ligadas',desligadas:'desligadas',ligar:'ligar',desligar:'desligar',gapTap:'Toque nos blocos para preencher as lacunas, na ordem.',treinar:'Treinar',treinarTx:'{n} para revisar',treinoFim:'Treino feito!',treinoTx:'Revisar o que você já viu é o que faz ficar na memória.',nivelBtn:'Já sei um pouco desta trilha',nivelFim:'Você pulou {n} mundos!',nivelZero:'Melhor começar do começo: o primeiro mundo é rapidinho.',nivelTx:'2 perguntas de cada um dos 6 primeiros mundos desta trilha. Cada mundo acertado por inteiro, em sequência, fica concluído.',desafio:'Desafio',rodar:'▶ Rodar',conferir:'Conferir',verSol:'Ver solução',saidaT:'Console',esperado:'Console esperado',rodando:'Rodando…',desafioOk:'Desafio concluído!',desafioQuase:'Ainda não: compare o seu console com o esperado.',tempo:'O código demorou mais de 3 segundos e foi parado. Tem algum laço que nunca termina?',desafioLock:'Termine as lições deste mundo para liberar o desafio.',editorDica:'Escreva e rode JavaScript de verdade. Tab indenta; Ctrl+Enter roda; para sair do editor pelo teclado, aperte Esc e depois Tab.',recomecar:'Recomeçar',soonTx:'Monte algo seu: uma página pessoal, uma lista de tarefas, um joguinho. Abra o editor do navegador (F12) e brinque com qualquer site. E, se quiser outra linguagem, o Coral.py ensina Python do zero.',reset:'Apagar progresso',resetQ:'Toque de novo para apagar tudo',saved:'O progresso fica salvo neste navegador.',quit:'Sair da lição',all:'Trilha completa! Pratique de novo quando quiser.',cont2:'Continuar?',helpQ:'Opa! Vi que você errou essa. Quer que eu explique?',helpYes:'Sim, explica',helpNo:'Agora não',helpT:'O Bloco explica',youSaid:'Você respondeu:',right2:'O certo é:',why:'Por quê:',recap:'Relembrando a ideia desta fase:',next:'próximo:',lessons2:'lições',som:'Som',welT:'Aprenda HTML, CSS e JavaScript jogando, do zero',welTx:'Comece agora, sem cadastro: seu progresso fica salvo neste navegador. Se quiser, crie uma conta grátis para guardar tudo e continuar em qualquer aparelho.',semConta:'Jogar sem conta',ouConta:'ou entre para salvar na nuvem:',entrarCurto:'Entrar',convT:'Quer guardar seu progresso?',convTx:'Você já fez {n} lições! Se quiser, entre com um clique e seu progresso fica salvo na sua conta, em qualquer aparelho. É grátis e opcional.',convNao:'Agora não',salvarNuvem:'Entrar para salvar na nuvem',withGh:'Entrar com GitHub',withGo:'Entrar com Google',priv:'Guardamos só o seu progresso no jogo.',units:'mundos',loading:'Carregando sua trilha…',cloud:'Progresso salvo na sua conta',logout:'Sair',offline:'Sem conexão com a conta agora: o progresso fica neste aparelho e sobe quando voltar.'},
en:{sub:'From your first &lt;h1&gt; to your first app: one lesson at a time.',of:'of',lessons:'lessons done',unit:'World',start:'Play',lock:'Finish the previous lesson to unlock this one.',newIdea:'New idea',got:'Got it',check:'Check',cont:'Continue',right:['Nice!','Well done!','Perfect!','Great!'],wrong:'Almost!',ans:'Correct answer:',typeHere:'Type here',typeLinhas:'One line after another, separated by spaces',typeLinhasTx:'More than one line is logged: type them all, in order, separated by a space (e.g. 1 2 3).',tap:'Tap the blocks in the right order',done:'Lesson complete!',doneTx:'Every lesson you finish unlocks the next one.',fail:'Out of lives',failTx:'No problem: review the idea and try again.',retry:'Try again',back:'Back to the trail',xp:'XP',acc:'Accuracy',streak:'Streak',soon:'After this trail',trilhas:'Trails',tHtml:'HTML & CSS',tJs:'JavaScript',tPy:'Python',comecarH:'Start with HTML & CSS',comecarJ:'Start with JavaScript',previa:'Live preview',metas:'Goals',metaOk:'done',metaNao:'to do',paginaDica:'Write HTML (and CSS inside &lt;style&gt;). The preview updates as you type. Tab indents; to leave the editor with the keyboard, press Esc, then Tab.',paginaQuase:'Almost: {n} goal(s) left.',outraTrilha:'Go to the {t} trail',pyLink:'Learn Python on Coral.py',nivelUp:'LEVEL UP',certLinha:'{n} worlds and {l} lessons of {t}.',fonte:'Text',fontePix:'normal',fonteLeg:'larger',cert:'Certificate',certT:'Your certificate',certTx:'You finished the whole trail! Type the name to show on the certificate. It is made here on your device and not sent anywhere.',certNome:'Name',certBaixar:'Download certificate',certFechar:'Close',certL1:'Certificate of completion',certL2:'completed a full Coral Web trail:',certData:'On',legal:'By signing in, you agree to the <a href="termos.html#en">terms of use</a> and the <a href="privacidade.html#en">privacy policy</a>.',privacidade:'Privacy',termos:'Terms',creditos:'Credits',numeros:'Open numbers',baixar:'Download my data',apagar:'Delete my account',apagarT:'Delete your account?',apagarTx:'This deletes your account and all progress saved in the cloud, immediately and permanently, on both Coral Web and Coral.py (it is the same account). It cannot be undone. Progress stored in this browser is deleted too.',apagarSim:'Delete permanently',apagarNao:'Cancel',apagado:'Account deleted. Thanks for playing!',apagarErro:'Could not delete right now. Try again in a moment.',metricas:'Anonymous metrics',ligadas:'on',desligadas:'off',ligar:'turn on',desligar:'turn off',gapTap:'Tap the blocks to fill the blanks, in order.',treinar:'Practice',treinarTx:'{n} to review',treinoFim:'Practice done!',treinoTx:'Reviewing what you have already seen is what makes it stick.',nivelBtn:'I already know some of this',nivelFim:'You skipped {n} worlds!',nivelZero:'Better start from the beginning: the first world is quick.',nivelTx:'2 questions from each of the first 6 worlds of this trail. Each world you get fully right, in a row, is marked as done.',desafio:'Challenge',rodar:'▶ Run',conferir:'Check',verSol:'Show solution',saidaT:'Console',esperado:'Expected console',rodando:'Running…',desafioOk:'Challenge complete!',desafioQuase:'Not yet: compare your console with the expected one.',tempo:'The code took more than 3 seconds and was stopped. Is there a loop that never ends?',desafioLock:'Finish this world’s lessons to unlock the challenge.',editorDica:'Write and run real JavaScript. Tab indents; Ctrl+Enter runs; to leave the editor with the keyboard, press Esc, then Tab.',recomecar:'Start over',soonTx:'Build something of your own: a personal page, a to-do list, a tiny game. Open the browser dev tools (F12) and play with any site. And for another language, Coral.py teaches Python from scratch.',reset:'Reset progress',resetQ:'Tap again to erase everything',saved:'Progress is saved in this browser.',quit:'Leave lesson',all:'Trail complete! Practise again any time.',cont2:'Continue?',helpQ:'Oops! You missed that one. Want me to explain?',helpYes:'Yes, explain',helpNo:'Not now',helpT:'Bloco explains',youSaid:'You answered:',right2:'The right answer is:',why:'Why:',recap:'A reminder of this level’s idea:',next:'next:',lessons2:'lessons',som:'Sound',welT:'Learn HTML, CSS and JavaScript by playing, from scratch',welTx:'Start now, no sign-up: your progress is saved in this browser. If you like, create a free account to keep everything and continue on any device.',semConta:'Play without an account',ouConta:'or sign in to save to the cloud:',entrarCurto:'Sign in',convT:'Want to keep your progress?',convTx:'You have finished {n} lessons! If you like, sign in with one click and your progress is saved to your account, on any device. Free and optional.',convNao:'Not now',salvarNuvem:'Sign in to save to the cloud',withGh:'Sign in with GitHub',withGo:'Sign in with Google',priv:'We only store your progress in the game.',units:'worlds',loading:'Loading your trail…',cloud:'Progress saved to your account',logout:'Sign out',offline:'Cannot reach your account right now: progress stays on this device and syncs when it is back.'}};
const SV=(vb,body,cls='ic')=>`<svg class="${cls}" viewBox="${vb}" aria-hidden="true">${body}</svg>`;
const I={heart:SV('0 0 24 22','<path d="M12 21 2 11a5.5 5.5 0 0 1 10-7 5.5 5.5 0 0 1 10 7Z" fill="#d62828" stroke="#111" stroke-width="2.5" stroke-linejoin="round"/>'),
heart0:SV('0 0 24 22','<path d="M12 21 2 11a5.5 5.5 0 0 1 10-7 5.5 5.5 0 0 1 10 7Z" fill="#d9d2c4" stroke="#111" stroke-width="2.5" stroke-linejoin="round"/>'),
star:SV('0 0 24 24','<rect x="3" y="3" width="18" height="18" fill="#f4c20d" stroke="#111" stroke-width="2.5" transform="rotate(45 12 12)"/>'),
flame:SV('0 0 24 24','<polygon points="12,2 22,21 2,21" fill="#d62828" stroke="#111" stroke-width="2.5" stroke-linejoin="round"/>'),
check:SV('0 0 24 24','<path d="M3 12.5 9.5 19 21 5" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="square"/>'),
lock:SV('0 0 24 24','<rect x="4" y="10" width="16" height="12" fill="currentColor"/><path d="M8 10V7a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="3"/>'),
play:SV('0 0 24 24','<polygon points="6,3 21,12 6,21" fill="currentColor"/>'),
trofeu:SV('0 0 24 24','<path d="M5 4h14v4a7 7 0 0 1-14 0Z" fill="currentColor"/><rect x="10" y="14" width="4" height="5" fill="currentColor"/><rect x="6" y="19" width="12" height="3" fill="currentColor"/>'),
x:SV('0 0 24 24','<path d="M4 4 20 20M20 4 4 20" stroke="currentColor" stroke-width="4"/>'),
som:SV('0 0 24 24','<polygon points="3,9 8,9 13,4 13,20 8,15 3,15" fill="currentColor"/><path d="M16 8a5 5 0 0 1 0 8M19 5a9 9 0 0 1 0 14" fill="none" stroke="currentColor" stroke-width="2.5"/>'),
mudo:SV('0 0 24 24','<polygon points="3,9 8,9 13,4 13,20 8,15 3,15" fill="currentColor"/><path d="M16 9l6 6M22 9l-6 6" stroke="currentColor" stroke-width="2.5"/>'),
google:'<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>',
gh:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .5C5.7.5.5 5.7.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.2.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A11.5 11.5 0 0 0 23.5 12C23.5 5.7 18.3.5 12 .5z"/></svg>'};
// A mascote, o Bloco: um círculo (cabeça), um quadrado (corpo) e um triângulo, nas cores da Bauhaus.
const blocoSvg=mood=>{const triste=mood==='sad';return `<svg viewBox="0 0 64 70" aria-hidden="true"><rect x="4" y="28" width="38" height="38" fill="#1f4fbf" stroke="#111" stroke-width="3.5"/><circle cx="38" cy="24" r="20" fill="#f4c20d" stroke="#111" stroke-width="3.5"/>${triste?'<path d="M28 21h6M42 21h6" stroke="#111" stroke-width="3.5"/><path d="M31 34q7-5 14 0" fill="none" stroke="#111" stroke-width="3.5"/>':'<circle cx="31" cy="21" r="3.4" fill="#111"/><circle cx="45" cy="21" r="3.4" fill="#111"/><path d="M31 30q7 6 14 0" fill="none" stroke="#111" stroke-width="3.5"/>'}<polygon points="50,68 62,44 38,44" fill="#d62828" stroke="#111" stroke-width="3.5" stroke-linejoin="round"/></svg>`};
const snake=(mood,cls)=>`<span class="sn${cls?' '+cls:''}" aria-hidden="true">${blocoSvg(mood)}</span>`;
// Progressão: XP para chegar a cada nível e o título de cada um
const LV=[0,25,60,110,180,270,380,520,700];
const LVN={pt:['Rascunho','Esboço','Aprendiz','Caça-bugs','Mestre das tags','Domador do CSS','Mago do DOM','Arquiteto web','Mestre Bauhaus'],en:['Draft','Sketch','Apprentice','Bug hunter','Tag master','CSS tamer','DOM wizard','Web architect','Bauhaus master']};
const nivel=xp=>{let i=0;while(i+1<LV.length&&xp>=LV[i+1])i++;return i};
function scene(){return `<svg class="scene" viewBox="0 0 160 50" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="160" height="50" fill="#f2ede4"/><circle cx="132" cy="10" r="22" fill="#d62828" stroke="#111" stroke-width="1.2"/><rect x="104" y="22" width="30" height="30" fill="#1f4fbf" stroke="#111" stroke-width="1.2"/><polygon points="150,52 160,30 160,52" fill="#f4c20d" stroke="#111" stroke-width="1.2"/><rect x="88" y="0" width="3" height="50" fill="#111"/><rect x="88" y="38" width="72" height="3" fill="#111"/><circle cx="96" cy="44" r="4" fill="#111"/></svg>`}
let ATIVOS=null;
let SOM=true;try{SOM=localStorage.getItem('coral-web-som')!=='0'}catch(e){}
let AC=null;
function sfx(k){if(!SOM)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const seq={ok:[[660,.07],[880,.07],[1320,.12]],bad:[[220,.12],[165,.22]],tap:[[520,.035],[780,.035]],go:[[392,.05],[523,.05],[659,.08]],win:[[523,.1],[659,.1],[784,.1],[1047,.28]],up:[[523,.08],[659,.08],[784,.08],[1047,.08],[784,.08],[1047,.36]],over:[[392,.18],[330,.18],[262,.18],[196,.45]]}[k];let t0=AC.currentTime+.01;seq.forEach(([f,d])=>{const o=AC.createOscillator(),g=AC.createGain();o.type='square';o.frequency.value=f;g.gain.setValueAtTime(.05,t0);g.gain.exponentialRampToValueAtTime(.001,t0+d);o.connect(g).connect(AC.destination);o.start(t0);o.stop(t0+d);t0+=d})}catch(e){}}
// Conteúdo: cada trilha tem um índice (conteudo/<trilha>/indice.json) e um arquivo por mundo.
// Os textos vêm como {pt, en}; aqui viram [pt, en], o formato que o resto do jogo usa.
const conv=x=>x&&typeof x==='object'&&!Array.isArray(x)&&'pt' in x?[x.pt,x.en]:x;
function deJson(m){return {c:m.cor,f:m.corTexto,t:conv(m.titulo),d:conv(m.descricao),desafio:m.desafio&&Object.assign({},m.desafio,{titulo:conv(m.desafio.titulo),enunciado:conv(m.desafio.enunciado),checagens:(m.desafio.checagens||[]).map(c=>Object.assign({},c,{descricao:conv(c.descricao)}))}),ls:m.licoes.map(l=>({id:l.id,t:conv(l.titulo),
  cards:l.cartoes.map(c=>({h:conv(c.titulo),tx:conv(c.texto),code:c.codigo,previa:c.previa})),
  qs:l.exercicios.map(e=>{const b={id:e.id,p:conv(e.pergunta),code:e.codigo,ex:conv(e.explicacao)};
    if(e.tipo==='escolha')return Object.assign(b,{k:'mc',opts:e.opcoes.map(conv),a:e.certa});
    if(e.tipo==='digitar')return Object.assign(b,{k:'tx',ans:e.resposta});
    if(e.tipo==='lacuna')return Object.assign(b,{k:'gap',gaps:e.lacunas,extra:e.extras||[]});
    return Object.assign(b,{k:'bd',ans:e.blocos,extra:e.extras||[]})})}))}}
const TR={},TRILHAS=[];
async function carregarConteudo(){
  const pega=u=>fetch(u).then(r=>{if(!r.ok)throw new Error(u+' '+r.status);return r.json()});
  const idx=await pega('conteudo/trilhas.json');
  await Promise.all(idx.trilhas.map(async tr0=>{const ind=await pega('conteudo/'+tr0.id+'/indice.json');
    const units=(await Promise.all(ind.mundos.map(n=>pega('conteudo/'+tr0.id+'/'+n)))).map(deJson),all=[];
    units.forEach((u,ui)=>u.ls.forEach(l=>all.push(Object.assign(l,{u,ui,g:all.length,tr:tr0.id}))));
    all.forEach(l=>l.qs.forEach(q=>{QL[q.id]=l;QM[q.id]=l.ui}));
    TR[tr0.id]={id:tr0.id,t:conv(tr0.titulo),sub:tr0.sub?conv(tr0.sub):null,c:tr0.cor,units,all}}));
  idx.trilhas.forEach(x=>TRILHAS.push(x.id));
  usarTrilha(S.trilha);
}
function usarTrilha(id){if(!TR[id])id=TRILHAS[0];S.trilha=id;UNITS=TR[id].units;ALL=TR[id].all}
const QL={},QM={};
// Prévia ao vivo: o HTML é limpo (sem scripts, eventos ou iframes) e desenhado dentro de um
// shadow DOM, para o CSS da lição não vazar para o jogo nem o do jogo para a lição.
function limparHtml(src){const doc=new DOMParser().parseFromString('<body>'+String(src)+'</body>','text/html');
  doc.querySelectorAll('script,iframe,frame,frameset,object,embed,link,meta,base,noscript,template,portal').forEach(n=>n.remove());
  doc.querySelectorAll('*').forEach(n=>[...n.attributes].forEach(a=>{const k=a.name.toLowerCase(),v=a.value.replace(/[\s\u0000-\u001f]/g,'').toLowerCase();
    if(k.startsWith('on')||k==='srcdoc'||k==='formaction'||((k==='href'||k==='src'||k==='action'||k==='xlink:href')&&/^(javascript|data:text|vbscript)/.test(v)))n.removeAttribute(a.name)}));
  return doc.body.innerHTML}
const BASE_PREVIA=':host{all:initial;display:block;font:16px/1.4 system-ui,sans-serif;color:#111;background:#fff}img{max-width:100%}';
const PREVIAS=[];
const previaHtml=src=>{PREVIAS.push(src);return `<figure class="previa" aria-label="${t('previa')}"><figcaption>${t('previa')}</figcaption><div class="pv" data-pv="${PREVIAS.length-1}"></div></figure>`};
function pintarPrevia(el,src){const r=el.shadowRoot||el.attachShadow({mode:'open'});r.innerHTML=`<style>${BASE_PREVIA}</style>`+limparHtml(src);
  if(!r.__ok){r.addEventListener('submit',e=>e.preventDefault(),true);r.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a');if(a)e.preventDefault()},true);r.__ok=true}return r}
function montarPrevias(){document.querySelectorAll('.pv[data-pv]').forEach(el=>{const src=PREVIAS[+el.dataset.pv];if(src!==undefined)pintarPrevia(el,src)});PREVIAS.length=0}
const cardsOf=l=>l.cards||[l.intro];
function cardAjuda(l,q){const cs=cardsOf(l),pal=s=>new Set(String(s||'').match(/[A-Za-z_][\w.]+/g)||[]),w=pal((q.code||'')+' '+answerText(q)+' '+tr(q.p));let best=cs[0],bs=-1;
  cs.forEach(c=>{if(!c.code)return;const cw=pal(c.code);let n=0;w.forEach(x=>{if(cw.has(x))n++});if(n>bs){bs=n;best=c}});return best}
// Cadastro e progresso na nuvem (Supabase). Vazio = o jogo funciona só com o progresso local.
// A chave aqui é a "anon"/"publishable", feita para ficar no navegador. Nunca use a service_role.
// Nome do jogo e da mascote: troque aqui.
const JOGO={nome:'Coral Web',mascote:'Bloco'};
const NUVEM={url:'https://mssudkzjvzbbdnlwnxso.supabase.co',chave:'sb_publishable_PSiSjHw3-xnuczAaKUvrOg_B0oe5wuR',provedores:['google','github']};
const usaNuvem=!!(NUVEM.url&&NUVEM.chave);
// Login é opcional: quem preferir joga como visitante e o progresso fica no navegador.
const KV='coral-web-visitante',KC='coral-web-convite';
const lsGet=k=>{try{return localStorage.getItem(k)}catch(e){return null}},lsSet=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
let convite=false;
const feitas=()=>ALL.filter(l=>S.done[l.id]).length;
const jaJoga=()=>lsGet(KV)==='1'||feitas()>0;
const podeEntrar=()=>usaNuvem&&!!sb&&!U;
// Convida depois da 2ª lição; se a pessoa disser "agora não", só volta a convidar 5 lições depois.
const hojeConvida=()=>{if(!podeEntrar())return false;const n=feitas(),x=+(lsGet(KC)||0);return n>=2&&(!x||n>=x+5)};
const botoesLogin=()=>(ATIVOS&&ATIVOS.length?ATIVOS:NUVEM.provedores.filter(p=>p==='github')).map(p=>p==='github'?`<button class="btn gh" data-act="entrar" data-v="github">${I.gh}${t('withGh')}</button>`:`<button class="btn alt" data-act="entrar" data-v="${esc(p)}">${p==='google'?I.google+t('withGo'):esc(p)}</button>`).join('');
const caixaConvite=modal=>`<div class="${modal?'modal':'conv'}" role="dialog"${modal?' aria-modal="true"':''} aria-label="${t('convT')}"><div class="${modal?'mbox':'cbox'}"><div class="fbrow">${snake('','hop')}<h3>${t('convT')}</h3></div><p>${t('convTx').replace('{n}',feitas())}</p><div class="btns">${botoesLogin()}<button class="btn alt" data-act="conv-nao">${t('convNao')}</button></div><p class="small">${t('priv')} ${t('legal')}</p></div></div>`;
const KEY='coral-web-v1';
// Métricas anônimas: nenhum nome, conta, IP guardado ou identificador; nada de cookies.
// Respeitam Do Not Track, Global Privacy Control e o botão no rodapé do mapa.
const KM='coral-web-metricas',KF='coral-web-fonte';
const aplicarFonte=()=>document.documentElement.classList.toggle('legivel',lsGet(KF)==='1');aplicarFonte();
// Certificado: desenhado num canvas, no próprio aparelho.
let certAberto=false;
const caixaCert=()=>`<div class="modal" role="dialog" aria-modal="true" aria-labelledby="ceT"><div class="mbox"><div class="fbrow">${snake('','hop')}<h3 id="ceT">${t('certT')}</h3></div><p>${t('certTx')}</p><label class="hint" for="certNome">${t('certNome')}</label><input id="certNome" class="field cert-campo" maxlength="60" autocomplete="name" value="${esc(lsGet('coral-web-cert-nome')||nomeU()||'')}"><div class="btns"><button class="btn ok" data-act="cert-baixar">${t('certBaixar')}</button><button class="btn alt" data-act="cert-fechar">${t('certFechar')}</button></div></div></div>`;
function baixarCert(){const nome=(document.getElementById('certNome').value||'').trim().slice(0,60);if(!nome){document.getElementById('certNome').focus();return}lsSet('coral-web-cert-nome',nome);
  const W=1600,H=1130,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
  x.fillStyle='#f2ede4';x.fillRect(0,0,W,H);x.strokeStyle='#111111';x.lineWidth=14;x.strokeRect(40,40,W-80,H-80);x.fillStyle='#d62828';x.beginPath();x.arc(W-160,160,90,0,7);x.fill();x.fillStyle='#1f4fbf';x.fillRect(90,H-260,170,170);x.fillStyle='#f4c20d';x.beginPath();x.moveTo(W-90,H-90);x.lineTo(W-330,H-90);x.lineTo(W-90,H-330);x.fill();
  const img=new Image();img.onload=()=>{x.drawImage(img,W/2-96,110,192,210);fimCert()};img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(blocoSvg().replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" '));
  function fimCert(){
  x.textAlign='center';const F=(w,sz,f)=>`${w} ${sz}px ${f}`;
  x.fillStyle='#111111';x.font=F('700',40,'Segoe UI,Roboto,Arial,sans-serif');x.fillText('Coral Web · '+tr(TR[S.trilha].t),W/2,400);
  x.fillStyle='#4a453d';x.font=F('600',34,'Segoe UI,Roboto,Arial,sans-serif');x.fillText(t('certL1').toUpperCase(),W/2,490);
  let sz=84;x.font=F('700',sz,'Georgia,serif');while(x.measureText(nome).width>W-260&&sz>36){sz-=4;x.font=F('700',sz,'Georgia,serif')}
  x.fillStyle='#111111';x.fillText(nome,W/2,620);x.fillStyle='#d62828';x.fillRect(W/2-300,650,600,8);
  x.fillStyle='#111111';x.font=F('400',36,'Segoe UI,Roboto,Arial,sans-serif');x.fillText(t('certL2'),W/2,730);x.fillText(t('certLinha').replace('{n}',UNITS.length).replace('{l}',ALL.length).replace('{t}',tr(TR[S.trilha].t)),W/2,782);
  const dt=new Date().toLocaleDateString(S.lang==='en'?'en-GB':'pt-BR',{day:'numeric',month:'long',year:'numeric'});
  x.fillStyle='#4a453d';x.font=F('400',30,'Segoe UI,Roboto,Arial,sans-serif');x.fillText(`${t('certData')} ${dt} · ${S.xp} XP`,W/2,880);x.fillText('yucavalcante.com/coral-web',W/2,1000);
  c.toBlob(b=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='certificado-coral-web-'+S.trilha+'.png';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)},'image/png')}}
const metricasOk=()=>usaNuvem&&!/^(localhost|127.0.0.1)$/.test(location.hostname)&&lsGet(KM)!=='0'&&navigator.doNotTrack!=='1'&&!navigator.globalPrivacyControl;
let filaEv=[],evT=null;
function ev(tipo,o){if(!metricasOk())return;filaEv.push(Object.assign({tipo,jogo:'web',idioma:S.lang==='en'?'en':'pt'},o||{}));clearTimeout(evT);evT=setTimeout(enviarEv,4000)}
function enviarEv(){if(!filaEv.length)return;const corpo=JSON.stringify(filaEv.splice(0,50));try{fetch(NUVEM.url+'/rest/v1/eventos',{method:'POST',keepalive:true,headers:{apikey:NUVEM.chave,'Content-Type':'application/json',Prefer:'return=minimal'},body:corpo}).catch(()=>{})}catch(e){}}
addEventListener('pagehide',enviarEv);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')enviarEv()});
addEventListener('error',e=>ev('erro',{detalhe:(String(e.message||'erro')+' @'+String(e.filename||'').split('/').pop()+':'+(e.lineno||0)).slice(0,300)}));
addEventListener('unhandledrejection',e=>ev('erro',{detalhe:String(e.reason&&e.reason.message||e.reason).slice(0,300)}));
const novoS=()=>({lang:S?S.lang:'pt',trilha:S?S.trilha:'html',done:{},xp:0,streak:0,last:'',rev:{},desafios:{}});
// Só espera o login carregar se houver uma sessão guardada ou se a pessoa está voltando do Google/GitHub.
const temSessao=()=>{try{return /access_token|[?&]code=|error_description/.test(location.href)||Object.keys(localStorage).some(k=>/^sb-.*-auth-token/.test(k))}catch(e){return true}};
let S=null;S=novoS();let DZ=null,R=null,resetArm=false,sb=null,U=null,auth=usaNuvem?(temSessao()?'carregando':'fora'):'off',nuvemT;
const app=document.getElementById('app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const t=k=>UI[S.lang][k];
const tr=x=>Array.isArray(x)?x[S.lang==='pt'?0:1]:(P[x]?tr(P[x]):x);
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const dstr=d=>`${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`;
const today=()=>dstr(new Date());
const yest=()=>{const d=new Date();d.setDate(d.getDate()-1);return dstr(d)};
const liveStreak=()=>(S.last===today()||S.last===yest())?S.streak:0;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}if(sb&&U){clearTimeout(nuvemT);nuvemT=setTimeout(enviar,600)}};
async function enviar(){if(!sb||!U)return;const {error}=await sb.from('progresso_web').upsert({user_id:U.id,dados:S,atualizado:new Date().toISOString()});if(error)toast(t('offline'))}
const dnum=x=>{if(!x)return 0;const [y,m,d]=x.split('-').map(Number);return y*10000+m*100+d};
// Junta o progresso do navegador com o da conta: nada que foi feito em um dos dois se perde.
function juntar(a,b){if(!b||typeof b!=='object')return a;const done=Object.assign({},b.done||{},a.done||{});const na=dnum(a.last),nb=dnum(b.last);const w=na>nb?a:nb>na?b:((a.streak||0)>=(b.streak||0)?a:b);
  const rev=Object.assign({},b.rev||{});Object.entries(a.rev||{}).forEach(([k,v])=>{if(!rev[k]||v.t>=rev[k].t)rev[k]=v});
  return {lang:a.lang,trilha:a.trilha||b.trilha,done,xp:Math.max(a.xp||0,b.xp||0),streak:w.streak||0,last:w.last||'',rev,desafios:Object.assign({},b.desafios||{},a.desafios||{}),nivelFeito:!!(a.nivelFeito||b.nivelFeito)}}
const carregarLib=()=>new Promise((ok,no)=>{if(window.supabase)return ok();const el=document.createElement('script');el.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.119.2/dist/umd/supabase.min.js';el.integrity='sha384-7i/4BYWz4Mn+lJfg2HWfEPfZQ7tmFKF3CTSKlXBpxWjNlLjcg+T6smpHG4gLmU1u';el.crossOrigin='anonymous';el.onload=ok;el.onerror=no;document.head.appendChild(el)});
async function conectar(){
  try{await carregarLib();sb=window.supabase.createClient(NUVEM.url,NUVEM.chave);
    try{const r=await fetch(NUVEM.url+'/auth/v1/settings',{headers:{apikey:NUVEM.chave}});const j=await r.json();ATIVOS=NUVEM.provedores.filter(p=>j.external&&j.external[p])}catch(e){ATIVOS=null}
    const {data}=await sb.auth.getSession();await entrou(data.session);
    sb.auth.onAuthStateChange((ev,ses)=>{if(ev==='SIGNED_OUT'){U=null;auth='fora';render()}else if(ses&&(!U||U.id!==ses.user.id))entrou(ses)});
  }catch(e){sb=null;auth='off';render();toast(t('offline'))}
}
async function entrou(ses){
  if(!ses){U=null;auth='fora';render();return}
  U=ses.user;auth='dentro';
  const {data,error}=await sb.from('progresso_web').select('dados').eq('user_id',U.id).maybeSingle();
  if(error)toast(t('offline'));S=juntar(S,data&&data.dados);usarTrilha(S.trilha);save();render();
}
function entrar(p){if(!sb)return;sb.auth.signInWithOAuth({provider:p,options:{redirectTo:location.origin+location.pathname}})}
async function sair(){clearTimeout(nuvemT);if(sb&&U)await enviar();U=null;S=novoS();save();auth='fora';if(sb)await sb.auth.signOut();render()}
function baixarDados(){const prov=U&&U.app_metadata&&U.app_metadata.provider;
  const dados={jogo:'Coral Web',exportado:new Date().toISOString(),conta:U?{id:U.id,email:U.email||null,nome:nomeU()||null,provedor:prov||null,criada:U.created_at||null}:null,progresso:S};
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(dados,null,2)],{type:'application/json'}));a.download='coral-py-meus-dados.json';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)}
let apagando=false;
async function apagarConta(){if(!sb||!U)return;const {error}=await sb.rpc('apagar_minha_conta');if(error){apagando=false;render();toast(t('apagarErro'));return}
  try{[KEY,KV,KC].forEach(k=>localStorage.removeItem(k));Object.keys(localStorage).filter(k=>k.startsWith(KR)).forEach(k=>localStorage.removeItem(k))}catch(e){}
  clearTimeout(nuvemT);await sb.auth.signOut().catch(()=>{});U=null;auth='fora';apagando=false;S=novoS();render();toast(t('apagado'))}
const caixaApagar=()=>`<div class="modal" role="alertdialog" aria-modal="true" aria-labelledby="apT" aria-describedby="apTx"><div class="mbox"><div class="fbrow">${snake('sad')}<h3 id="apT">${t('apagarT')}</h3></div><p id="apTx">${t('apagarTx')}</p><div class="btns"><button class="btn bad" data-act="apagar-sim">${t('apagarSim')}</button><button class="btn alt" data-act="apagar-nao" autofocus>${t('apagarNao')}</button></div></div></div>`;
const nomeU=()=>U?(U.user_metadata&&(U.user_metadata.user_name||U.user_metadata.name))||U.email||'':'';
const cur=()=>ALL.findIndex(l=>!S.done[l.id]);
const norm=s=>String(s).trim().replace(/\s+/g,' ').replace(/^['"](.*)['"]$/,'$1');
function hlPy(src){const re=/(#.*$)|(f?"[^"\n]*"|'[^'\n]*')|\b(if|elif|else|for|in|and|or|not|is|True|False|None|while|def|return|import|as|from|try|except|finally|raise|class|self|lambda|with)\b|\b(print|type|len|int|float|str|range|list|dict|sum|max|min|round|abs|sorted|enumerate|zip)\b|\b(\d+(?:\.\d+)?)\b/gm;let out='',i=0;src.replace(re,(m,c,s,k,b,n,off)=>{out+=esc(src.slice(i,off));out+=`<span class="${c?'cm':s?'st':k?'kw':b?'bi':'nu'}">${esc(m)}</span>`;i=off+m.length;return m});return out+esc(src.slice(i))}
// Realce de código: HTML, CSS ou JavaScript, adivinhado pelo próprio código.
const lingua=src=>/^\s*</.test(src)||/<\/?[a-z][a-z0-9]*[\s>\/]/i.test(src)&&!/\b(const|let|function|=>|console)\b/.test(src)?'html':/^[^\n]*\{[^}]*:[^}]*;?\s*\}?/m.test(src)&&!/\b(const|let|var|function|return|if|console|=>)\b/.test(src)&&/[a-z-]+\s*:\s*[^;]+;/.test(src)?'css':'js';
function hlRe(src,re,cls){let out='',i=0;src.replace(re,(...m)=>{const off=m[m.length-2],g=m.slice(1,m.length-2);const k=g.findIndex(x=>x!==undefined);out+=esc(src.slice(i,off))+`<span class="${cls[k]}">${esc(m[0])}</span>`;i=off+m[0].length;return m[0]});return out+esc(src.slice(i))}
function hl(src,lg){lg=lg||lingua(src);
  if(lg==='html')return hlRe(src,/(<!--[\s\S]*?-->)|(<\/?[a-zA-Z][a-zA-Z0-9-]*|\/?>)|("[^"\n]*"|'[^'\n]*')|(\b[a-z-]+(?==))/g,['cm','kw','st','bi']);
  if(lg==='css')return hlRe(src,/(\/\*[\s\S]*?\*\/)|("[^"\n]*"|'[^'\n]*')|(#[0-9a-fA-F]{3,8}\b|-?\d*\.?\d+(?:px|rem|em|%|vh|vw|fr|s|ms|deg)?\b)|([a-z-]+(?=\s*:))|(@[a-z-]+|[.#]?[a-zA-Z][\w-]*(?=[^{};]*\{))/g,['cm','st','nu','bi','kw']);
  return hlRe(src,/(\/\/.*$|\/\*[\s\S]*?\*\/)|(`(?:[^`\\]|\\.)*`|"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')|\b(const|let|var|if|else|for|of|in|while|do|function|return|new|class|this|true|false|null|undefined|typeof|async|await|try|catch|finally|throw|switch|case|break|continue|default|import|export)\b|\b(console|document|window|Math|JSON|Array|Object|String|Number|Promise|setTimeout|fetch|parseInt|parseFloat)\b|\b(\d+(?:\.\d+)?)\b/gm,['cm','st','kw','bi','nu'])}
const codeBlock=c=>c?`<pre class="code" data-lg="${lingua(c)}"><code>${hl(c)}</code></pre>`:'';
const optHtml=o=>Array.isArray(o)?`<span>${esc(tr(o))}</span>`:`<code>${esc(o)}</code>`;

const logo=()=>`<svg class="logo" viewBox="0 0 34 30" aria-hidden="true"><circle cx="9" cy="9" r="8" fill="#f4c20d" stroke="#111" stroke-width="2"/><rect x="18" y="1" width="15" height="15" fill="#1f4fbf" stroke="#111" stroke-width="2"/><polygon points="9,29 1,18 17,18" fill="#d62828" stroke="#111" stroke-width="2" stroke-linejoin="round"/></svg>`;
const abas=()=>`<nav class="abas" aria-label="${t('trilhas')}"><div class="wrap">${TRILHAS.map(id=>`<button data-act="trilha" data-v="${id}" aria-pressed="${S.trilha===id}">${esc(tr(TR[id].t))}</button>`).join('')}<a href="/coral-py/">${t('tPy')} ↗</a></div></nav>`;
function topBar(){const pt=S.lang==='pt';return `<header class="top"><div class="wrap"><a class="brand" href="./">${logo()}<span>${esc(JOGO.nome)}</span></a><div class="stat" title="${t('streak')}">${I.flame}${liveStreak()}</div><div class="stat" title="XP">${I.star}${S.xp}</div><button class="icbtn" data-act="som" aria-label="${t('som')}" aria-pressed="${SOM}">${SOM?I.som:I.mudo}</button><div class="lang" role="group" aria-label="Idioma / Language"><button data-act="lang" data-v="pt" aria-pressed="${pt}">PT</button><button data-act="lang" data-v="en" aria-pressed="${!pt}">EN</button></div>${podeEntrar()?`<button class="link entrar" data-act="convite">${t('entrarCurto')}</button>`:''}${U&&U.user_metadata&&U.user_metadata.avatar_url?`<img class="ava" src="${esc(U.user_metadata.avatar_url)}" alt="${esc(nomeU())}" title="${esc(nomeU())}">`:''}</div></header>`}

function renderMap(){
  const c=cur(),n=ALL.filter(l=>S.done[l.id]).length,OFF=[0,60,90,60,0,-60,-90,-60];
  let h=topBar()+abas()+`<section class="hero">${scene()}<div class="wrap"><div><h1>${esc(tr(TR[S.trilha].t))}</h1><p>${TR[S.trilha].sub?esc(tr(TR[S.trilha].sub)):t('sub')}</p>${(()=>{const lv=nivel(S.xp),lo=LV[lv],hi=LV[lv+1],pct=hi?(S.xp-lo)/(hi-lo)*100:100;return `<div class="lvl"><b>LV ${lv+1}</b><span>${esc(LVN[S.lang][lv])}</span></div><div class="meter"><i style="width:${pct}%"></i></div><div class="small">${hi?`${S.xp}/${hi} XP · ${t('next')} ${esc(LVN[S.lang][lv+1])}`:`${S.xp} XP`} · ${n}/${ALL.length} ${t('lessons2')}</div>`})()}${(()=>{const dv=n?devidas().length:0,niv=c!==-1&&ALL[c].ui<NIVEL_MUNDOS&&!S.nivelFeito;return n||niv?`<div class="acoes">${n===ALL.length?`<button class="btn mini ok" data-act="cert">${t('cert')}</button>`:''}${n?`<button class="btn mini" data-act="treinar">${t('treinar')}${dv?` · ${t('treinarTx').replace('{n}',dv)}`:''}</button>`:''}${niv?`<button class="btn mini alt" data-act="nivel" title="${t('nivelTx')}">${t('nivelBtn')}</button>`:''}</div>`:''})()}</div>${snake()}</div></section><main class="wrap">`;
  if(c===-1)h+=`<p class="small" style="margin-top:20px">${t('all')}</p>`;
  UNITS.forEach((u,ui)=>{
    h+=`<div class="unit" style="--u:${u.c};background:${u.c};color:${u.f}"><small>${t('unit')} ${ui+1} · ${I.star} ${u.ls.filter(l=>S.done[l.id]).length}/${u.ls.length}</small><h2>${esc(tr(u.t))}</h2><p>${esc(tr(u.d))}</p><i class="forma f${ui%3}" aria-hidden="true"></i></div><div class="path">`;
    u.ls.forEach(l=>{const done=S.done[l.id],isCur=l.g===c,lock=!done&&c!==-1&&l.g>c;
      h+=`<div class="stop${isCur?' cur':''}" style="transform:translateX(${OFF[l.g%8]}px)">${isCur?`<span class="bub">${t('start')}</span>`:''}<button class="node f${l.g%3}${done?' done':''}${lock?' lock':''}" style="--u:${u.c};--uf:${u.f}" data-act="open" data-g="${l.g}" aria-label="${esc(tr(l.t))}">${done?I.check:lock?I.lock:I.play}</button><span class="lbl">${esc(tr(l.t))}</span></div>`});
    if(u.desafio){const ok=S.desafios[u.desafio.id],lib=u.ls.every(l=>S.done[l.id]);h+=`<div class="stop"><button class="node trofeu${ok?' done':''}${lib?'':' lock'}" style="--u:#f4c20d;--uf:#111" data-act="desafio" data-u="${ui}" aria-label="${t('desafio')}: ${esc(tr(u.desafio.titulo))}">${ok?I.check:lib?I.trofeu:I.lock}</button><span class="lbl">${t('desafio')}: ${esc(tr(u.desafio.titulo))}</span></div>`}
    h+='</div>'});
  const outra=TRILHAS.find(id=>id!==S.trilha);
  h+=`<div class="soon"><div class="node f2" style="--u:#1f4fbf;--uf:#fff">${I.star}</div><div><h3>${t('soon')}</h3><div>${t('soonTx')}</div><div class="mais">${outra?`<button class="link" data-act="trilha" data-v="${outra}">${t('outraTrilha').replace('{t}',esc(tr(TR[outra].t)))} →</button>`:''}<a href="/coral-py/">${t('pyLink')} ↗</a></div></div></div><div class="foot"><span>${U?`${t('cloud')} (${esc(nomeU())}) · <button class="link" data-act="sair">${t('logout')}</button>`:t('saved')+(podeEntrar()?` · <button class="link" data-act="convite">${t('salvarNuvem')}</button>`:'')}</span><button class="link" data-act="reset">${resetArm?t('resetQ'):t('reset')}</button></div><nav class="foot2" aria-label="${t('creditos')}">${U?`<button class="link" data-act="baixar">${t('baixar')}</button><button class="link" data-act="apagar">${t('apagar')}</button>`:''}${usaNuvem?`<span>${t('metricas')}: ${lsGet(KM)==='0'?t('desligadas'):t('ligadas')} · <button class="link" data-act="metricas">${lsGet(KM)==='0'?t('ligar'):t('desligar')}</button></span>`:''}<span>${t('fonte')}: <button class="link" data-act="fonte" aria-pressed="${lsGet(KF)==='1'}">${lsGet(KF)==='1'?t('fonteLeg'):t('fontePix')}</button></span><a href="privacidade.html${S.lang==='en'?'#en':''}">${t('privacidade')}</a><a href="termos.html${S.lang==='en'?'#en':''}">${t('termos')}</a><a href="creditos.html${S.lang==='en'?'#en':''}">${t('creditos')}</a><a href="numeros.html">${t('numeros')}</a><a href="https://github.com/YUCAVALCANTE/coral-web">GitHub</a></nav></main>`;
  app.innerHTML=h;
}

// Revisão espaçada (caixas de Leitner): cada acerto empurra a pergunta para mais longe; um erro a traz de volta.
const INTERV=[0,1,3,7,16,35],NIVEL_MUNDOS=6;
const diaN=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);
function registrar(q,ok){if(!q||!q.id)return;const r=S.rev[q.id]||{b:0,t:0,e:0};if(ok)r.b=Math.min(r.b+1,INTERV.length-1);else{r.b=0;r.e=(r.e||0)+1}r.t=diaN();S.rev[q.id]=r}
const vistas=()=>ALL.filter(l=>S.done[l.id]).flatMap(l=>l.qs);
const devidas=()=>{const h=diaN();return vistas().filter(q=>S.rev[q.id]&&h-S.rev[q.id].t>=INTERV[S.rev[q.id].b])};
function marcarDia(){const d=today();if(S.last!==d){S.streak=S.last===yest()?S.streak+1:1;S.last=d}}
function iniciar(l,modo){R={l,modo,q:l.qs.map(q=>({q})),total:l.qs.length,n:0,hearts:modo==='nivel'?Infinity:3,wrong:0,res:{}};prep();render();window.scrollTo(0,0)}
function startTreino(){const dv=devidas().sort((a,b)=>S.rev[a.id].b-S.rev[b.id].b||S.rev[a.id].t-S.rev[b.id].t);let qs=dv.slice(0,10);
  if(qs.length<6)qs=qs.concat(shuffle(vistas().filter(q=>!qs.includes(q))).slice(0,6-qs.length));
  if(qs.length)iniciar({id:'__treino',t:L('Treino','Practice'),cards:[],qs:shuffle(qs)},'treino')}
function startNivel(){const qs=[];UNITS.slice(0,NIVEL_MUNDOS).forEach(u=>qs.push(...shuffle(u.ls.flatMap(l=>l.qs).filter(q=>q.k==='mc'||q.k==='tx')).slice(0,2)));
  iniciar({id:'__nivel',t:L('Teste de nivelamento','Placement test'),cards:[],qs},'nivel')}
const repetir=()=>R.modo==='treino'?startTreino():R.modo==='nivel'?startNivel():startLesson(R.l.g);
function startLesson(g){const l=ALL[g];ev('licao_inicio',{licao:l.id});R={modo:'licao',l,q:cardsOf(l).map((_,c)=>({intro:1,c})).concat(l.qs.map(q=>({q}))),total:l.qs.length+cardsOf(l).length,n:0,hearts:3,wrong:0};prep();render();window.scrollTo(0,0)}
function prep(){const it=R.q[0];Object.assign(R,{sel:null,txt:'',built:[],phase:'ask',ok:null,help:null});if(it&&it.q){if(it.q.k==='mc')R.ord=shuffle(it.q.opts.map((_,i)=>i));if(it.q.k==='bd')R.bank=shuffle(it.q.ans.concat(it.q.extra));if(it.q.k==='gap')R.bank=shuffle(it.q.gaps.concat(it.q.extra))}}
function canCheck(){const q=R.q[0].q;if(!q)return true;return q.k==='mc'?R.sel!==null:q.k==='tx'?R.txt.trim()!=='':q.k==='gap'?R.built.length===q.gaps.length:R.built.length>0}
function answerText(q){return q.k==='mc'?(Array.isArray(q.opts[q.a])?tr(q.opts[q.a]):q.opts[q.a]):q.k==='tx'?q.ans:q.k==='gap'?q.gaps.join(' · '):q.ans.join(' ')}
function check(){const q=R.q[0].q;let ok;if(q.k==='mc')ok=R.sel===q.a;else if(q.k==='tx')ok=norm(R.txt)===norm(q.ans);else if(q.k==='gap')ok=R.built.map(i=>R.bank[i]).join('\u0001')===q.gaps.join('\u0001');else ok=R.built.map(i=>R.bank[i]).join(' ')===q.ans.join(' ');R.phase='fb';R.ok=ok;R.praise=t('right')[Math.floor(Math.random()*4)];
  registrar(q,ok);ev('resposta',{exercicio:q.id,acertou:ok});if(R.modo==='nivel')(R.res[QM[q.id]]=R.res[QM[q.id]]||[]).push(ok);
  if(!ok){R.wrong++;if(R.modo!=='nivel'){R.hearts--;R.help='ask'}}sfx(ok?'ok':'bad');render()}
function next(){const it=R.q[0];
  if(it.intro||R.ok||R.modo==='nivel'){R.q.shift();R.n++}else if(R.hearts<=0){R.fail=true;sfx('over');render();return}else R.q.push(R.q.shift());
  if(!R.q.length){finish();return}prep();render();window.scrollTo(0,0)}
function finish(){const lv0=nivel(S.xp),nq=R.l.qs.length;let gain,pulou=null;
  if(R.modo==='nivel'){let k=0;while(k<NIVEL_MUNDOS&&(R.res[k]||[]).length&&R.res[k].every(Boolean))k++;UNITS.slice(0,k).forEach(u=>u.ls.forEach(l=>{S.done[l.id]=true}));S.nivelFeito=true;pulou=k;gain=0;ev('nivel',{detalhe:String(k)})}
  else if(R.modo==='treino'){gain=R.wrong?3:5;ev('treino',{acertou:!R.wrong})}
  else{const first=!S.done[R.l.id];gain=first?10+(R.wrong?0:5):5;S.done[R.l.id]=true;ev('licao_fim',{licao:R.l.id,acertou:!R.wrong})}
  S.xp+=gain;marcarDia();save();
  const lv1=nivel(S.xp);R.end={gain,pulou,acc:Math.round(100*(R.modo==='nivel'?nq-R.wrong:nq)/(R.modo==='nivel'?nq:nq+R.wrong)),up:lv1>lv0?lv1:null,conv:hojeConvida()};render();confetti();sfx(R.end.up!==null?'up':'win')}
function confetti(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const c=document.createElement('div');c.className='conf';const cols=['#4aa3ff','#ffd43b','#ff4d6d','#5ee06a','#b06cff'];
  c.innerHTML=Array.from({length:36},(_,i)=>`<i style="left:${Math.random()*100}%;background:${cols[i%5]};animation-delay:${Math.random()*.6}s;animation-duration:${1.6+Math.random()}s"></i>`).join('');document.body.appendChild(c);setTimeout(()=>c.remove(),3200)}

function userAns(q){return q.k==='mc'?(Array.isArray(q.opts[R.sel])?tr(q.opts[R.sel]):q.opts[R.sel]):q.k==='tx'?R.txt:R.built.map(i=>R.bank[i]).join(q.k==='gap'?' · ':' ')}
function ajuda(){const q=R.q[0].q;
  if(R.help==='ask')return `<div class="pop" role="dialog" aria-label="${t('helpT')}"><div class="popin fbrow">${snake('','hop')}<div><p class="bubble">${t('helpQ')}</p><div class="row2"><button class="btn" data-act="ajuda-sim">${t('helpYes')}</button><button class="btn alt" data-act="ajuda-nao">${t('helpNo')}</button></div></div></div></div>`;
  const x=cardAjuda(QL[q.id]||R.l,q);return `<div class="modal" role="dialog" aria-modal="true" aria-label="${t('helpT')}"><div class="mbox"><div class="fbrow">${snake()}<h3>${t('helpT')}</h3></div><p>${t('youSaid')} <code>${esc(userAns(q))}</code></p><p>${t('right2')} <code>${esc(answerText(q))}</code></p><p>${t('why')} ${esc(tr(q.ex))}</p><p class="hint">${t('recap')}</p><div class="say">${esc(tr(x.tx))}</div>${codeBlock(x.code)}<button class="btn" data-act="ajuda-nao">${t('got')}</button></div></div>`}
function renderLesson(){
  const head=`<div class="wrap lhead"><button class="xbtn" data-act="quit" aria-label="${t('quit')}">${I.x}</button><div class="track"><i style="width:${R.n/R.total*100}%"></i></div>${R.modo==='nivel'?'':`<div class="hearts" aria-label="${R.hearts}/3">${[0,1,2].map(i=>i<R.hearts?I.heart:I.heart0).join('')}</div>`}</div>`;
  if(R.end){app.innerHTML=`<div class="lesson"><div class="wrap center">${snake('','hop')}<h2>${R.modo==='treino'?t('treinoFim'):R.modo==='nivel'?(R.end.pulou?t('nivelFim').replace('{n}',R.end.pulou):t('nivelZero')):t('done')}</h2>${R.end.up!==null?`<div class="lvup"><span class="blink">${t('nivelUp')}</span><b>LV ${R.end.up+1} · ${esc(LVN[S.lang][R.end.up])}</b></div>`:''}<p>${R.modo==='treino'?t('treinoTx'):R.modo==='nivel'?'':t('doneTx')}</p><div class="tiles"><div class="tile"><b>${I.star}+${R.end.gain}</b><span>${t('xp')}</span></div><div class="tile"><b>${R.end.acc}%</b><span>${t('acc')}</span></div><div class="tile"><b>${I.flame}${liveStreak()}</b><span>${t('streak')}</span></div></div><div class="btns"><button class="btn" data-act="home" autofocus>${t('cont')}</button></div>${R.end.conv?caixaConvite(false):''}</div></div>`;return}
  if(R.fail){app.innerHTML=`<div class="lesson">${head}<div class="wrap center"><div class="go" aria-hidden="true">×</div>${snake('sad','shake')}<h2>${t('fail')}</h2><p>${t('failTx')}</p><p class="blink">${t('cont2')}</p><div class="btns"><button class="btn" data-act="retry">${t('retry')}</button><button class="btn alt" data-act="home">${t('back')}</button></div></div></div>`;return}
  const it=R.q[0];let body='',main='',bar='';
  if(it.intro){const cs=cardsOf(R.l),x=cs[it.c];body=`<span class="kicker">${I.star}${t('newIdea')}${cs.length>1?` · ${it.c+1}/${cs.length}`:''}</span><h2>${esc(tr(R.l.t))}</h2>${x.h?`<h3 class="ch">${esc(tr(x.h))}</h3>`:''}<div class="intro">${snake()}<div class="say">${esc(tr(x.tx))}</div></div>${codeBlock(x.code)}${x.previa?previaHtml(x.previa):''}`;main=`<button class="btn" data-act="main">${t('got')}</button>`}
  else{const q=it.q,fb=R.phase==='fb';body=`${R.modo!=='licao'&&QL[q.id]?`<span class="kicker">${esc(tr(R.l.t))} · ${esc(tr(QL[q.id].t))}</span>`:''}<h2>${esc(tr(q.p))}</h2>${q.k==='gap'?'':codeBlock(q.code)}`;
    if(q.k==='gap'){const ps=q.code.split('___'),lg=lingua(q.code.replace(/___/g,'x'));body+=`<pre class="code" data-lg="${lg}"><code>${ps.map((pt,i)=>hl(pt,lg)+(i<ps.length-1?(R.built[i]!==undefined?`<button class="slot cheio" data-act="unb" data-i="${i}" ${fb?'disabled':''}>${esc(R.bank[R.built[i]])}</button>`:`<span class="slot">___</span>`):'')).join('')}</code></pre><p class="hint">${t('gapTap')}</p><div class="bank">${R.bank.map((tk,i)=>{const used=R.built.includes(i);return `<button class="chip${used?' used':''}" data-act="bank" data-i="${i}" ${used||fb?'disabled':''}>${esc(tk)}</button>`}).join('')}</div>`}
    if(q.k==='mc')body+=`<div class="opts">${R.ord.map((oi,n)=>{let cls='';if(fb){if(oi===q.a)cls=' right';else if(oi===R.sel)cls=' wrong'}else if(oi===R.sel)cls=' sel';return `<button class="opt${cls}" data-act="opt" data-i="${oi}" ${fb?'disabled':''}><span class="k">${n+1}</span>${optHtml(q.opts[oi])}</button>`}).join('')}</div>`;
    if(q.k==='tx')body+=`<input class="field" id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${String(q.ans).includes('\n')?t('typeLinhas'):t('typeHere')}" value="${esc(R.txt)}" ${fb?'disabled':''}>${String(q.ans).includes('\n')?`<p class="small">${t('typeLinhasTx')}</p>`:''}`;
    if(q.k==='bd')body+=`<p class="hint">${t('tap')}</p><div class="line">${R.built.map((bi,n)=>`<button class="chip" data-act="unb" data-i="${n}" ${fb?'disabled':''}>${esc(R.bank[bi])}</button>`).join('')}</div><div class="bank">${R.bank.map((tk,i)=>{const used=R.built.includes(i);return `<button class="chip${used?' used':''}" data-act="bank" data-i="${i}" ${used||fb?'disabled':''}>${esc(tk)}</button>`}).join('')}</div>`;
    if(fb){bar=R.ok?' ok':' bad';main=`<div class="fb fbrow">${snake(R.ok?'':'sad',R.ok?'hop':'shake')}<div><h3>${R.ok?I.check+R.praise:t('wrong')}</h3>${R.ok?'':`<p>${t('ans')} <code>${esc(answerText(q))}</code></p>`}<p>${esc(tr(q.ex))}</p></div></div><button class="btn${R.ok?' ok':' bad'}" data-act="main">${t('cont')}</button>`}
    else main=`<button class="btn" data-act="main" id="go" ${canCheck()?'':'disabled'}>${t('check')}</button>`}
  app.innerHTML=`<div class="lesson">${head}<div class="wrap lbody">${body}</div><div class="bar${bar}"><div class="wrap">${main}</div></div>${R.help&&R.q[0].q?ajuda():''}</div>`;
  const f=document.getElementById('ans');if(f&&!f.disabled)f.focus();const hb=document.querySelector('.pop .btn,.mbox .btn');if(hb)hb.focus();
}
function renderBoasVindas(){
  const pt=S.lang==='pt',lang=`<div class="lang" role="group" aria-label="Idioma / Language"><button data-act="lang" data-v="pt" aria-pressed="${pt}">PT</button><button data-act="lang" data-v="en" aria-pressed="${!pt}">EN</button></div>`;
  const head=`<header class="top"><div class="wrap"><a class="brand" href="./">${logo()}<span>${esc(JOGO.nome)}</span></a>${lang}</div></header>`;
  if(auth==='carregando'){app.innerHTML=head+`<main class="wrap center">${snake()}<p>${t('loading')}</p></main>`;return}
  app.innerHTML=head+`<section class="hero">${scene()}<div class="wrap center">${snake()}<h1>${esc(JOGO.nome)}</h1><p>HTML · CSS · JavaScript</p></div></section><main class="wrap center"><h2>${t('welT')}</h2><p>${t('welTx')}</p>${TRILHAS.map(id=>`<div class="pills"><b>${esc(tr(TR[id].t))}</b>${TR[id].units.map(u=>`<span style="background:${u.c};color:${u.f}">${esc(tr(u.t))}</span>`).join('')}</div><p class="small">${TR[id].units.length} ${t('units')} · ${TR[id].all.length} ${t('lessons2')}</p>`).join('')}<div class="btns"><button class="btn" data-act="comecar" data-v="html" autofocus>${I.play}${t('comecarH')}</button><button class="btn alt" data-act="comecar" data-v="js">${I.play}${t('comecarJ')}</button></div><p class="small">${t('semConta')}: ${t('saved')}</p>${sb?`<p class="small">${t('ouConta')}</p><div class="btns">${botoesLogin()}</div><p class="small">${t('priv')} ${t('legal')}</p>`:''}</main>`;
}
// Desafios. JavaScript roda num worker (um laço infinito é parado em 3 s, sem travar a página).
// Páginas (HTML e CSS) aparecem numa prévia ao vivo e são conferidas por metas.
let JW=null,jwSeq=0;const jwEsp={};
function jsWorker(){if(!JW){JW=new Worker('js/js-worker.js');JW.onmessage=e=>{const f=jwEsp[e.data.id];if(f)f(e.data)}}return JW}
function rodarJs(code){return new Promise(fim=>{const id=++jwSeq;
  const tm=setTimeout(()=>{delete jwEsp[id];if(JW){JW.terminate();JW=null}fim({ok:false,out:t('tempo')})},3000);
  jwEsp[id]=d=>{clearTimeout(tm);delete jwEsp[id];fim(d)};jsWorker().postMessage({id,code})})}
const normSaida=s=>String(s).replace(/\r/g,'').replace(/[  ]/g,' ').trim().split('\n').map(l=>l.trimEnd()).join('\n');
// Metas de uma página: cada uma olha um seletor (existe, quantos, texto, atributo ou estilo calculado).
const normCss=v=>String(v==null?'':v).toLowerCase().replace(/\s+/g,' ').trim();
function corRgb(v){const el=document.createElement('i');el.style.color='';el.style.color=v;if(!el.style.color)return normCss(v);document.body.appendChild(el);const c=getComputedStyle(el).color;el.remove();return c}
function conferirMeta(raiz,m,src){const r=conferir1(raiz,m,src);return m.nao?!r:r}
function conferir1(raiz,m,src){
  if(m.comentario!==undefined){const cs=(src||'').match(/<!--[\s\S]*?-->/g)||[];return cs.some(c=>normCss(c).includes(normCss(m.comentario)))}
  const els=[...raiz.querySelectorAll(m.sel)];
  if(m.conta!==undefined)return els.length>=m.conta;if(!els.length)return false;const el=els[0];
  if(m.cheio){const pai=el.parentElement,cp=getComputedStyle(pai),w=pai.clientWidth-parseFloat(cp.paddingLeft)-parseFloat(cp.paddingRight);return el.getBoundingClientRect().width>=w-1}
  if(m.colunas)return getComputedStyle(el).gridTemplateColumns.trim().split(/\s+/).length===m.colunas;
  if(m.base!==undefined)return els.every(e=>Math.abs((+e.getAttribute('y')||0)+(+e.getAttribute('height')||0)-m.base)<0.5);
  if(m.rotulado)return els.every(e=>(e.id&&raiz.querySelector('label[for="'+CSS.escape(e.id)+'"]'))||e.closest('label'));
  if(m.texto!==undefined)return els.some(e=>normCss(e.textContent).includes(normCss(m.texto)));
  if(m.attr)return Object.entries(m.attr).every(([k,v])=>els.some(e=>e.hasAttribute(k)&&(v===true||normCss(e.getAttribute(k)).includes(normCss(v)))));
  if(m.css){const cs=getComputedStyle(el);return Object.entries(m.css).every(([k,v])=>{const real=cs.getPropertyValue(k);
    if(/color/.test(k))return normCss(real)===normCss(corRgb(v));if(Array.isArray(v))return v.map(normCss).includes(normCss(real));return normCss(real)===normCss(v)})}
  return true}
const KR='coral-web-rascunho-';
function abrirDesafio(ui){const d=UNITS[ui].desafio;DZ={u:ui,d,code:lsGet(KR+d.id)||d.inicial,out:'',msg:'',status:'',tries:0,sol:false,running:false,metas:null};render();window.scrollTo(0,0)}
function metasPagina(){const el=document.querySelector('.pv[data-desafio]');if(!el||!el.shadowRoot)return [];return DZ.d.checagens.map(m=>conferirMeta(el.shadowRoot,m,DZ.code))}
function ganhouDesafio(){ev('desafio_ok',{licao:DZ.d.id});if(!S.desafios[DZ.d.id]){S.desafios[DZ.d.id]=true;S.xp+=10;marcarDia();save()}confetti();sfx('win')}
async function acaoRodar(conferir){if(DZ.running)return;const el=document.getElementById('cod');if(el)DZ.code=el.value;
  if(DZ.d.tipo==='pagina'){DZ.metas=metasPagina();const falta=DZ.metas.filter(x=>!x).length;DZ.status=falta?'quase':'ok';DZ.msg=falta?t('paginaQuase').replace('{n}',falta):'';
    if(falta){DZ.tries++;sfx('bad')}else ganhouDesafio();render();const b=document.querySelector('[data-act=conferir]');if(b)b.focus();return}
  DZ.running=true;DZ.status='';DZ.msg=t('rodando');DZ.out='';render();
  const r=await rodarJs(DZ.code);if(!DZ)return;DZ.running=false;DZ.msg='';DZ.out=r.out.replace(/\n$/,'');
  if(conferir){const ok=r.ok&&normSaida(r.out)===normSaida(DZ.d.saida);DZ.status=ok?'ok':'quase';
    if(ok)ganhouDesafio();else{DZ.tries++;DZ.msg=t('desafioQuase');sfx('bad')}}
  render();const b=document.querySelector(conferir?'[data-act=conferir]':'[data-act=rodar]');if(b)b.focus()}
let pvT=null;
function atualizarPrevia(){const el=document.querySelector('.pv[data-desafio]');if(el)pintarPrevia(el,DZ.code)}
function renderDesafio(){const d=DZ.d,u=UNITS[DZ.u],pag=d.tipo==='pagina';
  const metas=pag?`<h3 class="ch">${t('metas')}</h3><ul class="metas">${d.checagens.map((m,i)=>{const ok=DZ.metas&&DZ.metas[i];return `<li class="${DZ.metas?(ok?'ok':'nao'):''}"><span class="mk">${DZ.metas?(ok?'■':'□'):'□'}</span>${esc(tr(m.descricao))}${DZ.metas?`<span class="sr">: ${ok?t('metaOk'):t('metaNao')}</span>`:''}</li>`}).join('')}</ul>`:'';
  app.innerHTML=`<div class="lesson"><div class="wrap lhead"><button class="xbtn" data-act="fecha-desafio" aria-label="${t('quit')}">${I.x}</button><span class="kicker">${I.trofeu}${t('desafio')} · ${esc(tr(u.t))}</span></div><div class="wrap lbody desafio${pag?' pag':''}"><h2>${esc(tr(d.titulo))}</h2><div class="intro">${snake()}<div class="say">${esc(tr(d.enunciado))}</div></div>
  <div class="dz"><div class="dz-ed"><label class="hint" for="cod">${pag?t('paginaDica'):t('editorDica')}</label><textarea id="cod" class="editor" spellcheck="false" autocapitalize="off" autocomplete="off" rows="${Math.max(10,DZ.code.split('\n').length+2)}">${esc(DZ.code)}</textarea>
  <div class="btns esq">${pag?'':`<button class="btn" data-act="rodar" ${DZ.running?'disabled':''}>${t('rodar')}</button>`}<button class="btn ok" data-act="conferir" ${DZ.running?'disabled':''}>${t('conferir')}</button><button class="btn alt" data-act="recomecar">${t('recomecar')}</button>${DZ.tries>=2&&!DZ.sol?`<button class="btn alt" data-act="ver-sol">${t('verSol')}</button>`:''}</div></div>
  <div class="dz-out">${pag?`<figure class="previa"><figcaption>${t('previa')}</figcaption><div class="pv" data-desafio="1"></div></figure>${metas}`:`<h3 class="ch">${t('saidaT')}</h3><pre class="code saida" aria-live="polite">${esc(DZ.out)}</pre>${DZ.status==='quase'?`<h3 class="ch">${t('esperado')}</h3><pre class="code saida">${esc(d.saida)}</pre>`:''}`}</div></div>
  ${DZ.msg?`<p class="aviso" role="status">${esc(DZ.msg)}</p>`:''}${DZ.status==='ok'?`<div class="fb fbrow" role="status">${snake('','hop')}<h3>${I.check}${t('desafioOk')}</h3></div>`:''}${DZ.sol?`<h3 class="ch">${t('verSol')}</h3>${codeBlock(d.solucao)}`:''}</div></div>`;
  if(pag)atualizarPrevia()}
function render(){PREVIAS.length=0;if(DZ)renderDesafio();else if(R)renderLesson();else if(!U&&!jaJoga()&&(auth==='carregando'||auth==='fora'))renderBoasVindas();else{renderMap();if(convite&&podeEntrar())app.insertAdjacentHTML('beforeend',caixaConvite(true));if(certAberto){app.insertAdjacentHTML('beforeend',caixaCert());const f=document.getElementById('certNome');if(f)f.focus()}if(apagando&&U){app.insertAdjacentHTML('beforeend',caixaApagar());const b=document.querySelector('[data-act=apagar-nao]');if(b)b.focus()}}montarPrevias();document.documentElement.lang=S.lang==='pt'?'pt-BR':'en'}
let toastT;function toast(m){let el=document.querySelector('.toast');if(!el){el=document.createElement('div');el.className='toast';document.body.appendChild(el)}el.textContent=m;clearTimeout(toastT);toastT=setTimeout(()=>el.remove(),2200)}
function main(){if(!R||R.end||R.fail)return;if(R.q[0].intro||R.phase==='fb')next();else if(canCheck())check()}

document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b||b.disabled)return;const a=b.dataset.act,i=+b.dataset.i;if(a!=='main'||R&&(R.q[0].intro||R.phase==='fb'))sfx(a==='open'?'go':'tap');
  if(a==='lang'){S.lang=b.dataset.v;save();render()}
  else if(a==='open'){const g=+b.dataset.g,c=cur();if(c!==-1&&g>c&&!S.done[ALL[g].id])toast(t('lock'));else startLesson(g)}
  else if(a==='reset'){if(resetArm){S=novoS();save();resetArm=false}else{resetArm=true;setTimeout(()=>{if(resetArm){resetArm=false;if(!R)render()}},4000)}render()}
  else if(a==='quit'||a==='home'){R=null;render();window.scrollTo(0,0)}
  else if(a==='retry')repetir();
  else if(a==='main')main();
  else if(a==='ajuda-sim'){R.help='open';render()}
  else if(a==='ajuda-nao'){R.help=null;render()}
  else if(a==='entrar')entrar(b.dataset.v);
  else if(a==='treinar')startTreino();
  else if(a==='trilha'){usarTrilha(b.dataset.v);save();render();window.scrollTo(0,0);const x=document.querySelector(`[data-act=trilha][data-v="${S.trilha}"]`);if(x)x.focus()}
  else if(a==='comecar'){lsSet(KV,'1');usarTrilha(b.dataset.v);save();render();window.scrollTo(0,0)}
  else if(a==='baixar')baixarDados();
  else if(a==='fonte'){lsSet(KF,lsGet(KF)==='1'?'0':'1');aplicarFonte();render();const f=document.querySelector('[data-act=fonte]');if(f)f.focus()}
  else if(a==='cert'){certAberto=true;render()}
  else if(a==='cert-fechar'){certAberto=false;render()}
  else if(a==='cert-baixar')baixarCert();
  else if(a==='apagar'){apagando=true;render()}
  else if(a==='apagar-nao'){apagando=false;render()}
  else if(a==='apagar-sim'){b.disabled=true;apagarConta()}
  else if(a==='metricas'){lsSet(KM,lsGet(KM)==='0'?'1':'0');if(lsGet(KM)==='0')filaEv=[];render()}
  else if(a==='nivel'){lsSet(KV,'1');startNivel()}
  else if(a==='desafio'){const ui=+b.dataset.u;if(UNITS[ui].ls.every(l=>S.done[l.id]))abrirDesafio(ui);else toast(t('desafioLock'))}
  else if(a==='fecha-desafio'){DZ=null;render();window.scrollTo(0,0)}
  else if(a==='rodar')acaoRodar(false);
  else if(a==='conferir')acaoRodar(true);
  else if(a==='recomecar'){DZ.code=DZ.d.inicial;lsSet(KR+DZ.d.id,DZ.code);DZ.out='';DZ.status='';DZ.metas=null;DZ.msg='';render()}
  else if(a==='ver-sol'){DZ.sol=true;render()}
  else if(a==='visitante'){lsSet(KV,'1');render();window.scrollTo(0,0)}
  else if(a==='convite'){convite=true;render()}
  else if(a==='conv-nao'){lsSet(KC,String(feitas()));convite=false;if(R&&R.end)R.end.conv=false;render()}
  else if(a==='sair')sair();
  else if(a==='opt'){R.sel=i;render()}
  else if(a==='bank'){const q=R.q[0].q;if(!(q.k==='gap'&&R.built.length>=q.gaps.length))R.built.push(i);render()}
  else if(a==='som'){SOM=!SOM;try{localStorage.setItem('coral-web-som',SOM?'1':'0')}catch(e){}render()}
  else if(a==='unb'){R.built.splice(i,1);render()}
});
document.addEventListener('input',e=>{if(e.target.id==='cod'&&DZ){DZ.code=e.target.value;lsSet(KR+DZ.d.id,DZ.code);if(DZ.d.tipo==='pagina'){clearTimeout(pvT);pvT=setTimeout(atualizarPrevia,150)}return}if(e.target.id==='ans'&&R){R.txt=e.target.value;const g=document.getElementById('go');if(g)g.disabled=!canCheck()}});
let escEditor=false;
document.addEventListener('keydown',e=>{if(certAberto&&e.key==='Escape'){certAberto=false;render();return}if(certAberto&&e.key==='Enter'&&e.target.id==='certNome'){baixarCert();return}if(apagando&&e.key==='Escape'){apagando=false;render();return}if(convite&&e.key==='Escape'){convite=false;render();return}
  if(DZ){const ed=e.target.id==='cod';
    if(ed&&e.key==='Tab'&&!e.shiftKey&&!escEditor){e.preventDefault();e.target.setRangeText('    ',e.target.selectionStart,e.target.selectionEnd,'end');DZ.code=e.target.value;return}
    escEditor=ed&&e.key==='Escape';if(ed&&(e.ctrlKey||e.metaKey)&&e.key==='Enter'){e.preventDefault();acaoRodar(DZ.d.tipo==='pagina')}
    else if(!ed&&e.key==='Escape'){DZ=null;render()}return}
  if(!R)return;if(R.help){if(e.key==='Escape'){R.help=null;render()}return}if(e.key==='Enter'){e.preventDefault();if(R.end||R.fail){R.end?(R=null,render()):repetir();return}main()}
  else if(e.key==='Escape'){R=null;render()}
  else if(/^[1-4]$/.test(e.key)&&R.phase==='ask'&&R.q[0].q&&R.q[0].q.k==='mc'&&document.activeElement.id!=='ans'){R.sel=R.ord[+e.key-1];render()}});

async function start(d){try{await carregarConteudo()}catch(e){app.innerHTML=`<p class="wrap" style="padding-top:40px">${S.lang==='en'?'Could not load the lessons. Check your connection and reload the page.':'Não deu para carregar as lições. Confira a conexão e recarregue a página.'}</p>`;return}let x=d&&d.S;if(!x){try{x=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){}}if(x&&typeof x==='object')S=Object.assign(S,x);S.rev=S.rev||{};S.desafios=S.desafios||{};usarTrilha(S.trilha);render();ev('inicio');if(usaNuvem)conectar()}
start({});
}
