// Silk.web: o motor do jogo. A cidade de Loom, 10 mundos, um bairro por tema. O conteúdo fica em conteudo/.
{
const L=(pt,en)=>[pt,en];
const P={gap:L('Complete as lacunas','Fill in the blanks'),out:L('O que aparece no console?','What gets logged to the console?'),tp:L('Qual é o tipo deste valor?','What is the type of this value?'),pick:L('Qual opção está correta?','Which option is correct?'),typ:L('Digite o que aparece no console','Type what gets logged'),tela:L('O que aparece na página?','What shows up on the page?'),tag:L('Qual tag faz isso?','Which tag does this?'),prop:L('Qual propriedade de CSS faz isso?','Which CSS property does this?')};
let UNITS=[],ALL=[],MUNDOS=[];
const UI={
pt:{
mundo:'Mundo',bairro:'Bairro',missao:'Missão',de:'de',licoes:'lições',mundos:'mundos',xp:'XP',nivel:'Nível',
dias:'Dias de estudo',diasTx:'{n} de 7 dias nesta semana',diasCurto:'{n}/7 dias',
continuar:'Continuar',comecarMissao:'Começar: {l}',proxima:'Próxima missão',tudoFeito:'Loom inteira reconstruída! Revise quando quiser ou crie na oficina livre.',
revisar:'Revisar',revisarTx:'{n} para revisar',reforcar:'Reforçar este mundo',diagnostico:'Já sei um pouco: diagnóstico',diagTx:'Opcional: 2 perguntas de cada um dos 9 primeiros mundos. Cada mundo que você acertar por inteiro fica concluído, e você começa de onde fizer sentido.',
caderno:'Caderno de conceitos',cadernoTx:'Tudo o que você já viu, mundo por mundo. As ideias aparecem aqui quando você conclui a lição.',cadernoVazio:'O caderno se enche conforme você conclui lições.',
oficina:'Oficina livre',oficinaCurta:'Oficina',oficinaTx:'Um espaço para testar qualquer HTML, CSS e JavaScript, sem metas. Os scripts rodam na prévia, isolados do jogo.',
colecao:'Coleção',colecaoTx:'Cada selo de mundo libera um enfeite para a praça de Loom. Eles não mudam nada no aprendizado: escolha os que quiser ver.',colecaoLock:'Selo do mundo {n}',mostrar:'Mostrar na praça',
cidade:'Loom',cidadeTx:'{n} de 10 mundos reconstruídos',cidadeAlt:'A cidade de Loom em blocos isométricos: cada prédio é um mundo, que ganha cor e acende as janelas conforme as lições e desafios são concluídos.',ruaT:'{m}: a rua de agora',ruaTx:'{b}. Cada lição acorda uma casa.',ruaAgora:'Comece aqui',ruaDepois:'Acorda depois',ruaFeita:'Acordada',todosMundos:'Todos os mundos',
selo:'Selo de competência',seloTx:'Para ganhar o selo, resolva a transferência do mundo: o mesmo conceito numa situação nova, sem solução pronta. Pistas valem.',seloOk:'Selo conquistado',dzSozinho:'feito sem ver a solução',seloNovo:'Novo selo: {m}!',seloFalta:'falta a transferência',seloApoio:'Refaça sem abrir a solução para ganhar o selo.',voltarCf:'Voltar para a Code Fauna',transf:'Transferência',transfLock:'Conclua o que vem antes neste mundo (lições, desafios e missão) para liberar a transferência.',missao:'Missão',missaoLock:'Termine as lições deste mundo para liberar a missão.',missaoInicio:'Antes de testar, escreva o que você espera que aconteça. Depois compare com o resultado.',missaoPrev:'Sua previsão (opcional): o que vai mudar quando você testar?',porqueFunciona:'Por que funciona:',transfInicio:'Aqui não há solução pronta: é você aplicando o que aprendeu numa situação nova. Pistas valem, e errar não custa nada.',interativoDica:'Escreva HTML, CSS em &lt;style&gt; e JavaScript em &lt;script&gt;. Testar clica nos controles da sua página e confere o que muda. Tab indenta; Esc e depois Tab sai do editor.',testando:'Testando a sua página…',
travado:'Conclua o mundo anterior (ou faça o diagnóstico) para abrir este.',lockLicao:'Termine a lição anterior deste mundo para liberar esta.',desafioLock:'Termine as lições deste bairro para liberar o desafio.',projetoLock:'Termine as lições do mundo Criação para liberar o projeto final.',
competencia:'Competência',resultado:'Na cidade',abrir:'abrir',
novaIdeia:'Nova ideia',entendi:'Entendi',verificar:'Verificar',certo:['Isso!','Muito bem!','Perfeito!','Boa!'],quase:'Ainda não',respCerta:'Resposta certa:',porque:'Por que:',voltaDepois:'Essa pergunta volta no fim da lição, para você tentar de novo.',
digite:'Digite aqui',digiteLinhas:'Uma linha depois da outra, separadas por espaço',digiteLinhasTx:'Aparece mais de uma linha: escreva todas, na ordem, separadas por um espaço (ex.: 1 2 3).',
toque:'Toque nos blocos na ordem certa',toqueLacuna:'Toque nos blocos para preencher as lacunas, na ordem.',
prever:'Antes de ver: o que você acha que vai aparecer? Pense um pouco e então revele.',revelar:'Ver o resultado',
pista:'Ver pista',pistaN:'Pista {n} de 3',pistaObj:'Lembre o objetivo',pistaConc:'O conceito',pistaEx:'Um empurrãozinho',comeca:'A resposta começa com:',
p1mc:'Leia o código com calma e descarte primeiro as opções que com certeza não batem.',p1tx:'Siga o código linha a linha, como o navegador faria, e anote o valor de cada coisa.',p1tx2:'A resposta é curta: uma palavra, um número ou um trecho de código.',p1gap:'Leia o que vem antes e depois de cada lacuna: o que falta para a linha fazer sentido?',p1bd:'Comece pelo bloco que abre a estrutura e termine pelo que fecha.',
eliminei:'Tirei algumas opções erradas.',coloquei:'Coloquei o primeiro bloco para você.',
recomecar:'Recomeçar',revisarConceito:'Revisar conceito',sair:'Sair',
fim:'Missão concluída!',fimTx:'A cidade cresceu um pouco. Cada missão deixa a próxima liberada.',fimTreino:'Revisão feita!',fimTreinoTx:'Voltar ao que você já viu é o que faz ficar na memória.',acertos:'De primeira',reforcoTx:'Algumas perguntas deram trabalho. Uma revisão curta deste mundo ajuda a firmar.',
diagFim:'{n} mundo(s) já concluído(s)!',diagZero:'Melhor começar do começo: o primeiro mundo é rapidinho e explica o que vem depois.',
nivelUp:'Novo nível',
desafio:'Desafio',projeto:'Projeto final',escolhaTema:'Escolha o lugar',metas:'Metas',metaOk:'feito',metaNao:'falta',previa:'Prévia ao vivo',previaJs:'Prévia ao vivo (com scripts)',console:'Console',esperado:'Console esperado',
testar:'Testar',rodar:'▶ Rodar',verSol:'Ver uma solução comentada',outraSol:'Ver outra solução possível',solTx:'Uma solução possível. A sua não precisa ser igual: o que vale são as metas.',
silkDiz:'{g} diz',
paginaDica:'Escreva HTML (e CSS dentro de &lt;style&gt;). A prévia muda enquanto você digita. Tab indenta; para sair do editor pelo teclado, aperte Esc e depois Tab.',
projetoDica:'Escreva a página inteira: HTML, CSS em &lt;style&gt; e JavaScript em &lt;script&gt;. Tab indenta; Esc e depois Tab sai do editor.',
editorDica:'Escreva e rode JavaScript de verdade. Tab indenta; Ctrl+Enter roda; para sair do editor pelo teclado, aperte Esc e depois Tab.',
previsao:'Sua previsão (opcional): o que vai aparecer no console?',voceprevia:'Você previu:',
dzInicio:'Leia o objetivo, edite na oficina e aperte Testar. A cena reage a cada meta cumprida.',dzInicioJs:'Leia o objetivo, rode o código e compare o console com o esperado. Quando bater, aperte Testar.',
dzQuase:'Quase: falta {n} meta(s). As que já passaram estão marcadas.',dzQuaseJs:'Ainda não: compare o seu console com o esperado, linha por linha.',dzOk:'Desafio concluído!',dzOkTx:'Pare um instante: o que fez funcionar? Dá para resolver de outro jeito?',
rodando:'Rodando…',tempo:'O código demorou mais de 3 segundos e foi parado. Tem algum laço que nunca termina?',
baixarPagina:'Baixar minha página (.html)',
pt1dz:'Objetivo:',pt2dz:'O conceito, do bairro {b}:',pt3dz:'Um exemplo parecido:',faltaMeta:'Comece por esta meta:',
cert:'Certificado',certHtml:'Certificado de HTML & CSS',certT:'Seu certificado',certTx:'Escreva o nome que vai aparecer no certificado. Ele é criado aqui no seu aparelho e não é enviado para lugar nenhum.',certNome:'Nome',certBaixar:'Baixar certificado',certFechar:'Fechar',certL1:'Certificado de conclusão',certL2:'reconstruiu Loom no Silk.web:',certLinhaH:'5 mundos e {l} lições de HTML & CSS.',certLinhaC:'10 mundos e {l} lições de HTML, CSS e JavaScript.',certData:'Em',certCarga:'Carga horária: {h} horas',certCarga1:'Carga horária: 1 hora',certTxConta:'Seu certificado é emitido pela sua conta, com um código e um QR code que qualquer pessoa pode conferir no validador da Code Fauna. Escreva o nome como você quer que apareça.',certEmitir:'Emitir e baixar certificado',certEmitindo:'Emitindo o certificado…',certCodigo:'Código de validação',certValidar:'Conferir no validador',certValide:'Valide em',certSemConta:'Para o certificado ter código de validação e QR code, entre com a sua conta. Sem conta, ele é criado só aqui no aparelho e não pode ser conferido.',certSoLocal:'Este certificado é criado só aqui no aparelho, sem código de validação. O certificado completo, emitido pela conta, tem código e QR code.',certLocal:'Baixar sem código de validação',certErroEntrar:'Sua sessão terminou. Entre de novo para emitir o certificado.',certErroFalta:'Sua conta registra {f} de {m} lições. Termine as que faltam e tente de novo.',certErroNome:'O nome precisa ter entre 2 e 80 letras.',certErroRede:'Não deu para emitir agora. Tente de novo em instantes.',
legal:'Ao entrar, você concorda com os <a href="termos.html">termos de uso</a> e a <a href="privacidade.html">política de privacidade</a>.',
privacidade:'Privacidade',termos:'Termos',creditos:'Créditos',numeros:'Números abertos',baixar:'Baixar meus dados',apagar:'Apagar minha conta',apagarT:'Apagar sua conta?',apagarTx:'Isso apaga sua conta e todo o progresso salvo na nuvem, na hora e de vez, no Silk.web e no Coral.py (a conta é a mesma). Não dá para desfazer. O progresso guardado neste navegador também é apagado.',apagarSim:'Apagar de vez',apagarNao:'Cancelar',apagado:'Conta apagada. Obrigado por ter jogado!',apagarErro:'Não deu para apagar agora. Tente de novo em instantes.',
metricas:'Métricas anônimas',ligadas:'ligadas',desligadas:'desligadas',ligar:'ligar',desligar:'desligar',
texto:'Texto',normal:'normal',maior:'maior',movimento:'Movimento',movNormal:'normal',movCalmo:'reduzido',som:'Som',
reset:'Apagar progresso',resetQ:'Toque de novo para apagar tudo',salvo:'O progresso fica salvo neste navegador.',
pyLink:'Aprender Python no Coral.py',
welT:'Learn to weave the web.',welSub:'Aprenda HTML, CSS e JavaScript reconstruindo uma cidade.',welSilk:'Oi, eu sou a Silk, a tecelã de Loom. A rede de fios que ligava a cidade parou: placas sumiram, praças se desorganizaram, faróis apagaram. Cada linha de código que você escrever tece um fio de volta. Sem vidas, sem pressa: errar faz parte.',
welTx:'Comece agora: a primeira lição é livre, sem conta. Para continuar, entre com uma conta grátis. O que você já fez vai junto, e o progresso fica salvo em qualquer aparelho.',
comecar:'Começar a jornada',semConta:'Primeira lição sem conta',ouConta:'ou entre para salvar na nuvem:',entrarCurto:'Entrar',
convT:'Quer guardar seu progresso?',convTx:'Entre com um clique e o seu progresso fica salvo na sua conta, em qualquer aparelho. É grátis, e o que você já fez aqui vai junto.',convNao:'Agora não',salvarNuvem:'Entrar para salvar na nuvem',withGh:'Entrar com GitHub',withGo:'Entrar com Google',withMs:'Entrar com Microsoft',priv:'Guardamos o seu nome, e-mail, foto do perfil e progresso, só para salvar o seu jogo. Não mandamos e-mails. Dá para baixar ou apagar tudo quando quiser.',pedeT:'Entre para continuar',pedeTx:'A primeira lição é livre. Para continuar, entre com a sua conta: é grátis, e o que você já fez neste aparelho vai junto.',mesmaConta:'Entre sempre com a mesma conta. Com outro e-mail, o jogo abre uma conta separada, sem o seu progresso.',entrarNaoDeu:'Não deu para entrar',contaDenovo:'Tentar de novo',
carregando:'Carregando a cidade…',nuvem:'Progresso salvo na sua conta',logout:'Sair',sairManter:'Sair e manter o progresso aqui',sairFalha:'A conta não respondeu, então o último progresso ainda não subiu. Se sair agora, ele continua neste aparelho e sobe quando você entrar de novo',resetConta:'Apagar progresso neste aparelho e na conta',offline:'Sem conexão com a conta agora: o progresso fica neste aparelho e sobe quando voltar.',voltar:'Voltar ao mapa',fechar:'Fechar',
narrativa:'Abertura',
voltaT:'Que bom te ver de volta!',voltaTx:'Faz {n} dias desde a última visita. Que tal 3 perguntas rápidas de onde você parou, para esquentar antes de seguir?',aquecer:'Aquecer (3 perguntas)',pularAquece:'Seguir direto',aqueceT:'Aquecimento',fimAquece:'Aquecido!',fimAqueceTx:'A memória voltou. Agora é seguir de onde você parou.',continuarL:'Continuar: {l}',
metaT:'Qual é a sua meta?',metaTx:'Quantos dias por semana você quer estudar? Uma meta pequena que você cumpre vale mais que uma grande. Dá para mudar quando quiser.',metaN:'{n} dias',metaAgoraNao:'Agora não',metaCombinada:'Combinado: {n} dias por semana.',lembrete:'Pôr lembrete no calendário',lembreteTx:'Baixa um arquivo de calendário com um lembrete às 19h nos seus dias de estudo. Abra no celular ou no computador para adicionar.',lembreteNome:'Silk.web: uma lição (uns 5 min)',metaLinha:'Meta: {n} dias/semana',definirMeta:'Definir uma meta semanal',mudar:'mudar',diasMeta:'{n} de {m} dias da sua meta nesta semana',diasMetaCurto:'{n}/{m} dias',diasSemana:'{n} dias de estudo nesta semana',diasSemana1:'1 dia de estudo nesta semana',diasSemanaCurto:'{n} na semana',metaCumprida:'Meta da semana cumprida!',
minutos:'uns {n} min',faltamDz:'Faltam {n} lições para o desafio do bairro.',faltaDz1:'Falta só 1 lição para o desafio do bairro.',faltamMundo:'Faltam {n} lições para concluir {m}.',faltaMundo1:'Falta só 1 lição para concluir {m}.',bairroOk:'Bairro {b} concluído!',bairroOkTx:'O desafio do bairro está liberado. Ele não trava o caminho: dá para fazer agora ou depois.',
travou:'Travou? Acontece com todo mundo. Peça uma pista, reveja o conceito ou siga para a próxima lição e volte depois: este desafio não trava o caminho.',seguirDepois:'Seguir e voltar depois',erroNormal:'Duas seguidas? Faz parte: é errando que a gente ajusta. Na próxima, se quiser, abra uma pista.'
},
en:{
mundo:'World',bairro:'District',missao:'Mission',de:'of',licoes:'lessons',mundos:'worlds',xp:'XP',nivel:'Level',
dias:'Study days',diasTx:'{n} of 7 days this week',diasCurto:'{n}/7 days',
continuar:'Continue',comecarMissao:'Start: {l}',proxima:'Next mission',tudoFeito:'All of Loom rebuilt! Review any time or create in the free workshop.',
revisar:'Review',revisarTx:'{n} to review',reforcar:'Reinforce this world',diagnostico:'I know a bit already: placement',diagTx:'Optional: 2 questions from each of the first 9 worlds. Every world you get fully right is marked as done, and you start wherever makes sense.',
caderno:'Concept notebook',cadernoTx:'Everything you have seen, world by world. Ideas show up here once you finish the lesson.',cadernoVazio:'The notebook fills up as you finish lessons.',
oficina:'Free workshop',oficinaCurta:'Workshop',oficinaTx:'A place to try any HTML, CSS and JavaScript, with no goals. Scripts run in the preview, isolated from the game.',
colecao:'Collection',colecaoTx:'Each world seal unlocks a decoration for Loom’s square. They change nothing about learning: pick the ones you want to see.',colecaoLock:'World {n} seal',mostrar:'Show in the square',
cidade:'Loom',cidadeTx:'{n} of 10 worlds rebuilt',cidadeAlt:'The city of Loom in isometric blocks: each building is a world that gains color and lights its windows as lessons and challenges are completed.',ruaT:'{m}: the street right now',ruaTx:'{b}. Each lesson wakes up a house.',ruaAgora:'Start here',ruaDepois:'Wakes up later',ruaFeita:'Awake',todosMundos:'All worlds',
selo:'Skill seal',seloTx:'To earn the seal, solve the world’s transfer: the same concept in a new situation, with no ready-made solution. Hints are fine.',seloOk:'Seal earned',dzSozinho:'done without the solution',seloNovo:'New seal: {m}!',seloFalta:'the transfer is left',seloApoio:'Redo it without opening the solution to earn the seal.',voltarCf:'Back to Code Fauna',transf:'Transfer',transfLock:'Finish what comes before in this world (lessons, challenges and mission) to unlock the transfer.',missao:'Mission',missaoLock:'Finish this world’s lessons to unlock the mission.',missaoInicio:'Before testing, write what you expect to happen. Then compare it with the result.',missaoPrev:'Your prediction (optional): what will change when you test?',porqueFunciona:'Why it works:',transfInicio:'There is no ready-made solution here: it is you applying what you learned to a new situation. Hints are fine, and mistakes cost nothing.',interativoDica:'Write HTML, CSS in &lt;style&gt; and JavaScript in &lt;script&gt;. Test clicks your page’s controls and checks what changes. Tab indents; Esc then Tab leaves the editor.',testando:'Testing your page…',
travado:'Finish the previous world (or take the placement) to open this one.',lockLicao:'Finish this world’s previous lesson to unlock this one.',desafioLock:'Finish this district’s lessons to unlock the challenge.',projetoLock:'Finish the Creator world’s lessons to unlock the final project.',
competencia:'Skill',resultado:'In the city',abrir:'open',
novaIdeia:'New idea',entendi:'Got it',verificar:'Check',certo:['Yes!','Well done!','Perfect!','Nice!'],quase:'Not yet',respCerta:'Correct answer:',porque:'Why:',voltaDepois:'This question comes back at the end of the lesson, so you can try again.',
digite:'Type here',digiteLinhas:'One line after another, separated by spaces',digiteLinhasTx:'More than one line is logged: type them all, in order, separated by a space (e.g. 1 2 3).',
toque:'Tap the blocks in the right order',toqueLacuna:'Tap the blocks to fill the blanks, in order.',
prever:'Before you look: what do you think will show up? Think for a moment, then reveal it.',revelar:'Show the result',
pista:'Show a hint',pistaN:'Hint {n} of 3',pistaObj:'Remember the goal',pistaConc:'The concept',pistaEx:'A little push',comeca:'The answer starts with:',
p1mc:'Read the code calmly and first rule out the options that clearly do not fit.',p1tx:'Follow the code line by line, as the browser would, and note the value of each thing.',p1tx2:'The answer is short: a word, a number or a bit of code.',p1gap:'Read what comes before and after each blank: what is missing for the line to make sense?',p1bd:'Start with the block that opens the structure and finish with the one that closes it.',
eliminei:'I removed some wrong options.',coloquei:'I placed the first block for you.',
recomecar:'Start over',revisarConceito:'Review the concept',sair:'Leave',
fim:'Mission complete!',fimTx:'The city grew a little. Every mission unlocks the next one.',fimTreino:'Review done!',fimTreinoTx:'Going back to what you have seen is what makes it stick.',acertos:'First try',reforcoTx:'Some questions took effort. A short review of this world helps it stick.',
diagFim:'{n} world(s) already done!',diagZero:'Better start from the beginning: the first world is quick and explains what comes next.',
nivelUp:'Level up',
desafio:'Challenge',projeto:'Final project',escolhaTema:'Pick the place',metas:'Goals',metaOk:'done',metaNao:'to do',previa:'Live preview',previaJs:'Live preview (with scripts)',console:'Console',esperado:'Expected console',
testar:'Test',rodar:'▶ Run',verSol:'Show a commented solution',outraSol:'Show another possible solution',solTx:'One possible solution. Yours does not have to match: the goals are what count.',
silkDiz:'{g} says',
paginaDica:'Write HTML (and CSS inside &lt;style&gt;). The preview updates as you type. Tab indents; to leave the editor with the keyboard, press Esc, then Tab.',
projetoDica:'Write the whole page: HTML, CSS in &lt;style&gt; and JavaScript in &lt;script&gt;. Tab indents; Esc then Tab leaves the editor.',
editorDica:'Write and run real JavaScript. Tab indents; Ctrl+Enter runs; to leave the editor with the keyboard, press Esc, then Tab.',
previsao:'Your prediction (optional): what will the console show?',voceprevia:'You predicted:',
dzInicio:'Read the goal, edit in the workshop and press Test. The scene reacts to each goal you meet.',dzInicioJs:'Read the goal, run the code and compare the console with the expected one. When it matches, press Test.',
dzQuase:'Almost: {n} goal(s) left. The ones already met are marked.',dzQuaseJs:'Not yet: compare your console with the expected one, line by line.',dzOk:'Challenge complete!',dzOkTx:'Pause for a moment: what made it work? Could you solve it another way?',
rodando:'Running…',tempo:'The code took more than 3 seconds and was stopped. Is there a loop that never ends?',
baixarPagina:'Download my page (.html)',
pt1dz:'Goal:',pt2dz:'The concept, from the {b} district:',pt3dz:'A similar example:',faltaMeta:'Start with this goal:',
cert:'Certificate',certHtml:'HTML & CSS certificate',certT:'Your certificate',certTx:'Type the name to show on the certificate. It is made here on your device and not sent anywhere.',certNome:'Name',certBaixar:'Download certificate',certFechar:'Close',certL1:'Certificate of completion',certL2:'rebuilt Loom on Silk.web:',certLinhaH:'5 worlds and {l} lessons of HTML & CSS.',certLinhaC:'10 worlds and {l} lessons of HTML, CSS and JavaScript.',certData:'On',certCarga:'Workload: {h} hours',certCarga1:'Workload: 1 hour',certTxConta:'Your certificate is issued by your account, with a code and a QR code that anyone can check on the Code Fauna validator. Type the name as you want it to appear.',certEmitir:'Issue and download certificate',certEmitindo:'Issuing the certificate…',certCodigo:'Validation code',certValidar:'Check on the validator',certValide:'Validate at',certSemConta:'To give your certificate a validation code and a QR code, sign in to your account. Without an account it is made only here on your device and cannot be checked.',certSoLocal:'This certificate is made only here on your device, with no validation code. The full certificate, issued by your account, has a code and a QR code.',certLocal:'Download without a validation code',certErroEntrar:'Your session ended. Sign in again to issue the certificate.',certErroFalta:'Your account shows {f} of {m} lessons. Finish the rest and try again.',certErroNome:'The name must have 2 to 80 letters.',certErroRede:'Could not issue it right now. Try again in a moment.',
legal:'By signing in, you agree to the <a href="termos.html#en">terms of use</a> and the <a href="privacidade.html#en">privacy policy</a>.',
privacidade:'Privacy',termos:'Terms',creditos:'Credits',numeros:'Open numbers',baixar:'Download my data',apagar:'Delete my account',apagarT:'Delete your account?',apagarTx:'This deletes your account and all progress saved in the cloud, immediately and permanently, on both Silk.web and Coral.py (it is the same account). It cannot be undone. Progress stored in this browser is deleted too.',apagarSim:'Delete permanently',apagarNao:'Cancel',apagado:'Account deleted. Thanks for playing!',apagarErro:'Could not delete right now. Try again in a moment.',
metricas:'Anonymous metrics',ligadas:'on',desligadas:'off',ligar:'turn on',desligar:'turn off',
texto:'Text',normal:'normal',maior:'larger',movimento:'Motion',movNormal:'normal',movCalmo:'reduced',som:'Sound',
reset:'Reset progress',resetQ:'Tap again to erase everything',salvo:'Progress is saved in this browser.',
pyLink:'Learn Python on Coral.py',
welT:'Learn to weave the web.',welSub:'Learn HTML, CSS and JavaScript by rebuilding a city.',welSilk:'Hi, I am Silk, the weaver of Loom. The web of threads that tied the city together has stopped: signs vanished, squares fell apart, lighthouses went dark. Every line of code you write weaves a thread back. No lives, no rush: mistakes are part of it.',
welTx:'Start now: the first lesson is open, no account needed. To continue, sign in with a free account. What you have done comes along, and your progress is saved on any device.',
comecar:'Start the journey',semConta:'First lesson without an account',ouConta:'or sign in to save to the cloud:',entrarCurto:'Sign in',
convT:'Want to keep your progress?',convTx:'Sign in with one click and your progress is saved to your account, on any device. It is free, and what you have done here comes along.',convNao:'Not now',salvarNuvem:'Sign in to save to the cloud',withGh:'Sign in with GitHub',withGo:'Sign in with Google',withMs:'Sign in with Microsoft',priv:'We keep your name, e-mail, profile picture and progress, only to save your game. We send no e-mails. You can download or delete everything whenever you like.',pedeT:'Sign in to continue',pedeTx:'The first lesson is open to everyone. To continue, sign in with your account: it is free, and what you have done on this device comes along.',mesmaConta:'Always sign in with the same account. With another e-mail, the game opens a separate account, without your progress.',entrarNaoDeu:'Could not sign in',contaDenovo:'Try again',
carregando:'Loading the city…',nuvem:'Progress saved to your account',logout:'Sign out',sairManter:'Sign out and keep progress here',sairFalha:'The account did not respond, so your latest progress has not been uploaded yet. If you sign out now, it stays on this device and uploads when you sign in again',resetConta:'Reset progress on this device and in the account',offline:'Cannot reach your account right now: progress stays on this device and syncs when it is back.',voltar:'Back to the map',fechar:'Close',
narrativa:'Opening',
voltaT:'Good to see you back!',voltaTx:'It has been {n} days since your last visit. How about 3 quick questions from where you stopped, to warm up before moving on?',aquecer:'Warm up (3 questions)',pularAquece:'Skip ahead',aqueceT:'Warm-up',fimAquece:'Warmed up!',fimAqueceTx:'It is coming back. Now pick up where you left off.',continuarL:'Continue: {l}',
metaT:'What is your goal?',metaTx:'How many days a week do you want to study? A small goal you keep beats a big one you miss. You can change it any time.',metaN:'{n} days',metaAgoraNao:'Not now',metaCombinada:'Deal: {n} days a week.',lembrete:'Add a calendar reminder',lembreteTx:'Downloads a calendar file with a reminder at 7 pm on your study days. Open it on your phone or computer to add it.',lembreteNome:'Silk.web: one lesson (about 5 min)',metaLinha:'Goal: {n} days/week',definirMeta:'Set a weekly goal',mudar:'change',diasMeta:'{n} of {m} days of your goal this week',diasMetaCurto:'{n}/{m} days',diasSemana:'{n} study days this week',diasSemana1:'1 study day this week',diasSemanaCurto:'{n} this week',metaCumprida:'Weekly goal reached!',
minutos:'about {n} min',faltamDz:'{n} lessons left until the district challenge.',faltaDz1:'Just 1 lesson left until the district challenge.',faltamMundo:'{n} lessons left to finish {m}.',faltaMundo1:'Just 1 lesson left to finish {m}.',bairroOk:'{b} district complete!',bairroOkTx:'The district challenge is unlocked. It does not block your path: do it now or later.',
travou:'Stuck? It happens to everyone. Ask for a hint, review the concept, or move on to the next lesson and come back later: this challenge does not block your path.',seguirDepois:'Move on, come back later',erroNormal:'Two in a row? That is part of it: mistakes are how we adjust. Next time, open a hint if you like.'
}};
const SV=(vb,body,cls='ic')=>`<svg class="${cls}" viewBox="${vb}" aria-hidden="true">${body}</svg>`;
const I={
fio:SV('0 0 24 24','<path d="M3 17c4-8 6 4 9-4s5 4 9-4" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>'),
dia:SV('0 0 24 24','<rect x="3.5" y="5" width="17" height="15" rx="3" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M3.5 10h17M8 3v4M16 3v4" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>'),
check:SV('0 0 24 24','<path d="M4 12.5 9.5 18 20 6" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'),
lock:SV('0 0 24 24','<rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="currentColor"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" fill="none" stroke="currentColor" stroke-width="2.4"/>'),
play:SV('0 0 24 24','<path d="M8 5.5v13l10.5-6.5Z" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>'),
bloco:SV('0 0 24 24','<path d="M12 3 20 7.5v9L12 21l-8-4.5v-9Z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M4 7.5 12 12l8-4.5M12 12v9" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>'),
selo:SV('0 0 24 24','<circle cx="12" cy="10" r="6.5" fill="currentColor"/><path d="M8.5 15.5 7 22l5-2.5 5 2.5-1.5-6.5" fill="currentColor"/><path d="m9.3 10 1.9 1.9 3.6-3.6" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'),
x:SV('0 0 24 24','<path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>'),
som:SV('0 0 24 24','<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4Z" fill="currentColor"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>'),
mudo:SV('0 0 24 24','<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4Z" fill="currentColor"/><path d="m16 9.5 5 5m0-5-5 5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>'),
livro:SV('0 0 24 24','<path d="M4 5.5C7 4 9.5 4.5 12 6c2.5-1.5 5-2 8-.5v13c-3-1.5-5.5-1-8 .5-2.5-1.5-5-2-8-.5Z" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"/><path d="M12 6v13" stroke="currentColor" stroke-width="2.1"/>'),
pincel:SV('0 0 24 24','<path d="m14 4 6 6-8.5 8.5-6-6Z" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"/><path d="M5.5 12.5 3 21l8.5-2.5" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"/>'),
estrela:SV('0 0 24 24','<path d="m12 3 2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6l-5.4 2.9 1.2-6-4.5-4.2 6.1-.7Z" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"/>'),
lampada:SV('0 0 24 24','<path d="M9 17.5h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.3 1 2.1v.5h5V16c0-.8.4-1.6 1-2.1A6 6 0 0 0 12 3Z" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"/>'),
seta:SV('0 0 24 24','<path d="M5 12h13m-5-5 5 5-5 5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>'),
baixar:SV('0 0 24 24','<path d="M12 4v11m-4.5-4.5L12 15l4.5-4.5M5 19.5h14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>'),
ms:'<svg viewBox="0 0 23 23" aria-hidden="true"><path fill="#f35325" d="M1 1h10v10H1z"/><path fill="#81bc06" d="M12 1h10v10H12z"/><path fill="#05a6f0" d="M1 12h10v10H1z"/><path fill="#ffba08" d="M12 12h10v10H12z"/></svg>',
google:'<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>',
gh:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .5C5.7.5.5 5.7.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.2.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A11.5 11.5 0 0 0 23.5 12C23.5 5.7 18.3.5 12 .5z"/></svg>'
};
// Os guias de Loom: Silk (a tecelã, mascote principal), Milo (layout), Luma (lógica e eventos) e Nia (telas e dados).
const GUIAS={silk:'Silk',milo:'Milo',luma:'Luma',nia:'Nia'};
const guiaCorpo=(g,mood)=>g==='silk'?SilkCidade.guiaSilk(mood):SilkCidade.guiaAmigo(g,mood);
const guiaSvg=(g,mood)=>`<svg viewBox="0 0 64 64" aria-hidden="true">${guiaCorpo(g,mood)}</svg>`;
const guia=(g,mood,cls)=>`<span class="guia${cls?' '+cls:''}" aria-hidden="true">${guiaSvg(g,mood)}</span>`;
// Desenho isométrico: cada mundo é um prédio que cresce com o progresso.
const mix=(hex,a)=>{const n=parseInt(hex.slice(1),16),f=v=>Math.round(a<0?v*(1+a):v+(255-v)*a);return '#'+[n>>16,n>>8&255,n&255].map(v=>f(v).toString(16).padStart(2,'0')).join('')};
const r1=v=>Math.round(v*10)/10;
function isoCaixa(cx,cy,hw,hh,H,cor,o){o=o||{};
  const p=a=>a.map(([x,y])=>r1(x)+','+r1(y)).join(' ');
  const top=p([[cx,cy-hh-H],[cx+hw,cy-H],[cx,cy+hh-H],[cx-hw,cy-H]]),esq=p([[cx-hw,cy-H],[cx,cy+hh-H],[cx,cy+hh],[cx-hw,cy]]),dir=p([[cx,cy+hh-H],[cx+hw,cy-H],[cx+hw,cy],[cx,cy+hh]]);
  if(o.fantasma)return `<g fill="#F2EDE6" fill-opacity=".55" stroke="#8E80B3" stroke-width="1.3" stroke-dasharray="4 3" stroke-linejoin="round"><polygon points="${esq}"/><polygon points="${dir}"/><polygon points="${top}"/></g>`;
  let jan='';if(H>16){const yT=x=>cy-H+(x-(cx-hw))/hw*hh,x1=cx-hw*.78,x2=cx-hw*.24,a=H*.2,b=H-Math.max(5,H*.18);jan=`<polygon points="${p([[x1,yT(x1)+a],[x2,yT(x2)+a],[x2,yT(x2)+b],[x1,yT(x1)+b]])}" fill="${o.luz?'#FFF8EC':mix(cor,.5)}"/>`}
  return `<polygon points="${esq}" fill="${cor}"/><polygon points="${dir}" fill="${mix(cor,-.24)}"/><polygon points="${top}" fill="${mix(cor,.32)}"/>${jan}`}
const DECO=[{id:'arvore',t:L('Árvore','Tree')},{id:'canteiro',t:L('Canteiro','Flower bed')},{id:'banco',t:L('Banco','Bench')},{id:'lampiao',t:L('Lampião','Street lamp')},{id:'chafariz',t:L('Chafariz','Fountain')},{id:'farol',t:L('Farolete','Little lighthouse')},{id:'quiosque',t:L('Quiosque','Kiosk')},{id:'correio',t:L('Caixa de correio','Mailbox')},{id:'pipa',t:L('Pipa','Kite')},{id:'bandeira',t:L('Bandeira','Flag')}];
function decoSvg(id,x,y){x=r1(x);y=r1(y);
  if(id==='arvore')return `<rect x="${x-1.6}" y="${y-11}" width="3.2" height="11" fill="#7A4E33"/><circle cx="${x}" cy="${y-16}" r="8" fill="#7E9B71"/><circle cx="${x-3}" cy="${y-18}" r="3" fill="#A3B899"/>`;
  if(id==='canteiro')return `<ellipse cx="${x}" cy="${y}" rx="9" ry="4.5" fill="#7E9B71"/><circle cx="${x-4}" cy="${y-2}" r="2" fill="#E6AC83"/><circle cx="${x+1}" cy="${y-3}" r="2" fill="#F2EDE6"/><circle cx="${x+5}" cy="${y-1}" r="2" fill="#B9ADD7"/>`;
  if(id==='banco')return isoCaixa(x,y,9,4.5,4,'#B87A50')+`<path d="M${x-9} ${y-4}v-6l9 4.5" fill="none" stroke="#7A4E33" stroke-width="1.8"/>`;
  if(id==='lampiao')return `<path d="M${x} ${y}v-22" stroke="#2B2238" stroke-width="2"/><circle cx="${x}" cy="${y-24}" r="3.6" fill="#FFF2C9" stroke="#E6AC83" stroke-width="1.4"/>`;
  if(id==='chafariz')return `<ellipse cx="${x}" cy="${y}" rx="10" ry="5" fill="#B9ADD7"/><ellipse cx="${x}" cy="${y-.5}" rx="7" ry="3.4" fill="#83B6BA"/><path d="M${x} ${y-1}v-10m0 0q-4 1-6 6m6-6q4 1 6 6" fill="none" stroke="#83B6BA" stroke-width="1.6" stroke-linecap="round"/>`;
  if(id==='farol')return `<path d="M${x-4} ${y}h8l-2-20h-4Z" fill="#F2EDE6" stroke="#63508D" stroke-width="1.3"/><path d="M${x-3.4} ${y-6}h6.8M${x-2.8} ${y-12}h5.6" stroke="#E6AC83" stroke-width="2"/><circle cx="${x}" cy="${y-22}" r="2.8" fill="#FFF2C9" stroke="#63508D" stroke-width="1.2"/>`;
  if(id==='quiosque')return isoCaixa(x,y,7,3.5,9,'#83B6BA')+`<path d="M${x-9} ${y-9}l9-9 9 9Z" fill="#E6AC83"/>`;
  if(id==='correio')return `<path d="M${x} ${y}v-10" stroke="#2B2238" stroke-width="1.8"/><rect x="${x-4.5}" y="${y-16}" width="9" height="7" rx="3" fill="#63508D"/>`;
  if(id==='pipa')return `<path d="M${x} ${y-8}l7 8-7 9-7-9Z" fill="#B9ADD7" stroke="#63508D" stroke-width="1.2"/><path d="M${x} ${y+9}q4 6-1 10t2 10" fill="none" stroke="#63508D" stroke-width="1.2"/>`;
  return `<path d="M${x} ${y}v-24" stroke="#2B2238" stroke-width="1.8"/><path d="M${x} ${y-24}h11l-3 4 3 4h-11" fill="#63508D"/>`}
// Lotes de Loom numa grade 4×3; o miolo (1,1)-(2,1) é a praça, com a Silk e os enfeites.
const LOTES=[[0,0],[1,0],[2,0],[3,0],[3,1],[3,2],[2,2],[1,2],[0,2],[0,1]];
const PRACA=[[1.25,1.3],[1.7,1.2],[2.55,1.25],[2.85,1.55],[1.3,1.8],[2.5,1.85],[1.85,1.85],[2.15,1.2],[3.6,-1.1],[1.1,1.55]];
function cidadeSvg(prog,selos,fantasma){const A=48,ox=164,oy=92,iso=(i,j)=>[ox+(i-j)*A,oy+(i+j)*A/2],pt=a=>a.map(q=>q.map(r1).join(',')).join(' ');
  let s=`<polygon points="${pt([iso(0,0),iso(4,0),iso(4,3),iso(0,3)])}" fill="#DCE5D6"/><polygon points="${pt([iso(1,1),iso(3,1),iso(3,2),iso(1,2)])}" fill="#E9E3F1"/><g stroke="#C4D1BD" stroke-width="1">`;
  for(let i=0;i<=4;i++)s+=`<path d="M${pt([iso(i,0)])}L${pt([iso(i,3)])}"/>`;for(let j=0;j<=3;j++)s+=`<path d="M${pt([iso(0,j)])}L${pt([iso(4,j)])}"/>`;s+='</g>';
  const obj=[];
  LOTES.forEach(([i,j],w)=>{const [cx,cy]=iso(i+.5,j+.5),p=prog[w]||0,m=MUNDOS[w],H=fantasma||!p?24:18+p*60;
    let g=isoCaixa(cx,cy,A*.6,A*.3,H,m.c,{fantasma:fantasma||!p,luz:p>=1});
    if(!fantasma&&selos[w])g+=`<path d="M${r1(cx)} ${r1(cy-H-A*.3)}v-16" stroke="#2B2238" stroke-width="1.6"/><path d="M${r1(cx)} ${r1(cy-H-A*.3-16)}h11l-3 3.5 3 3.5h-11" fill="#63508D"/>`;
    obj.push({d:i+j+1,h:fantasma?g:`<a href="#m${w}" tabindex="-1" aria-label="${esc(tr(m.t))}: ${Math.round(p*100)}%"><title>${esc(tr(m.t))}: ${Math.round(p*100)}%</title>${g}</a>`})});
  const [sx,sy]=iso(2,1.5);obj.push({d:3.5,h:`<g transform="translate(${r1(sx-17)} ${r1(sy-48)}) scale(.53)">${guiaCorpo('silk')}</g>`});
  if(!fantasma)DECO.forEach((d,k)=>{if(!selos[k]||(S.decoOff&&S.decoOff[d.id]))return;const [i,j]=PRACA[k],[x,y]=iso(i,j);obj.push({d:i+j,h:decoSvg(d.id,x,y)})});
  obj.sort((a,b)=>a.d-b.d).forEach(o=>{s+=o.h});
  return `<svg class="cidade" viewBox="0 0 376 278" role="group" aria-label="${t('cidadeAlt')}">${s}</svg>`}
// O mapa: a cidade colorida (js/cidade.js) com o progresso, os selos e os enfeites da coleção.
function loomSvg(prog,selos,atual,links){return SilkCidade.cidade({links,alt:t('cidadeAlt'),
  mundos:MUNDOS.map((m,w)=>({nome:esc(tr(m.t)),rotulo:`${esc(tr(m.t))}: ${Math.round((prog[w]||0)*100)}%`,p:prog[w]||0,atual:w===atual,selo:!!selos[w]})),
  enfeites:DECO.map((d,k)=>({d,k})).filter(({d,k})=>selos[k]&&!(S.decoOff&&S.decoOff[d.id])).map(({d,k})=>({i:PRACA[k][0],j:PRACA[k][1],svg:(x,y)=>decoSvg(d.id,x,y)}))})}
// Que casa representa cada lição; os desafios ficam na torre, as missões na cúpula e os projetos no centro de criação.
const CASAS=[0,3,2,7,1,8,4],casaDe=l=>CASAS[l.g%CASAS.length];
// Cena pequena dos desafios: um bloco por meta, que sobe quando a meta é cumprida.
function cenaSvg(oks,cor){const n=oks.length,A=Math.min(40,300/(n+1)),ox=A*.9,oy=74,iso=(i,j)=>[ox+(i-j)*A,oy+(i+j)*A/2];
  let s=`<polygon points="${[iso(0,0),iso(n,0),iso(n,1),iso(0,1)].map(q=>q.map(r1).join(',')).join(' ')}" fill="#DCE5D6"/>`;
  oks.forEach((ok,k)=>{const [cx,cy]=iso(k+.5,.5);s+=isoCaixa(cx,cy,A*.42,A*.21,ok?34+(k%3)*6:12,cor,{fantasma:!ok,luz:ok})});
  const [x,y]=iso(n,.2),w=ox+n*A+A*1.1,h=oy+(n+1)*A/2+10;
  return `<svg class="cena" viewBox="0 0 ${r1(w)} ${r1(h)}" aria-hidden="true">${s}<g transform="translate(${r1(x-6)} ${r1(y-56)}) scale(.5)">${guiaCorpo('silk',oks.every(Boolean)?'':'hmm')}</g></svg>`}
// Progressão: XP para cada nível e o nome de cada um.
const LV=[0,25,60,110,180,270,380,520,700,950,1250,1500];
const LVN={pt:['Primeiro fio','Novelo','Laçada','Trama','Urdidura','Tear','Teia','Tapeçaria','Mestre da teia','Tear da cidade','Fio de ouro','Alma da cidade'],en:['First thread','Spool','Loop','Weft','Warp','Loom','Web','Tapestry','Web weaver','City loom','Golden thread','Soul of the city']};
const nivel=xp=>{let i=0;while(i+1<LV.length&&xp>=LV[i+1])i++;return i};
let ATIVOS=null;
const KP='silk-web-';
const lsGet=k=>{try{return localStorage.getItem(k)}catch(e){return null}},lsSet=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
let SOM=lsGet(KP+'som')!=='0';
let AC=null;
// Sons do Silk.web: fios dedilhados, como cordas de uma harpa pequena (escala pentatônica, ataque curto e cauda suave). Nada de bipe.
// A voz do bicho (js/voz.js) tem controle próprio; quem já jogava sem som continua sem som. O botão do topo cala tudo.
const VOZ=window.VozDoBicho;VOZ.ligar(lsGet(KP+'bicho')===null?SOM:lsGet(KP+'bicho')!=='0');
const algumSom=()=>SOM||VOZ.ligada(),LIG=()=>tr(L('ligado','on')),DESL=()=>tr(L('desligado','off'));
function guardarSons(jogo,bicho){SOM=jogo;VOZ.ligar(bicho);lsSet(KP+'som',jogo?'1':'0');lsSet(KP+'bicho',bicho?'1':'0')}
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('.guia'))VOZ.falar()});
function sfx(k){if(!SOM)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();
  const N={C4:261.6,D4:293.7,E4:329.6,G4:392,A4:440,C5:523.3,D5:587.3,E5:659.3,G5:784,A5:880,C6:1046.5,A3:220,E3:164.8,G3:196};
  const seq={tap:[['G5',0,.25,.5]],ok:[['E5',0,.5],['A5',.09,.7]],bad:[['E4',0,.45,.8],['C4',.13,.6,.8]],go:[['C5',0,.4],['E5',.07,.4],['G5',.14,.6]],
    win:[['C5',0,.5],['E5',.08,.5],['G5',.16,.5],['A5',.24,.5],['C6',.34,1.1]],up:[['C5',0,.4],['D5',.06,.4],['E5',.12,.4],['G5',.18,.4],['A5',.24,.4],['C6',.3,.5],['E5',.42,.9],['C6',.5,1.3]]}[k];
  const t0=AC.currentTime+.01,out=AC.createGain(),lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=k==='bad'?1400:3200;out.gain.value=.11;lp.connect(out).connect(AC.destination);
  seq.forEach(([n,dt,dur,vol=1])=>{const f=N[n],t=t0+dt;[[f,'triangle',1],[f*2,'sine',.35],[f*1.003,'sine',.4]].forEach(([fq,tipo,g])=>{const o=AC.createOscillator(),e=AC.createGain();o.type=tipo;o.frequency.value=fq;e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(g*vol,t+.006);e.gain.exponentialRampToValueAtTime(.0008,t+dur);o.connect(e).connect(lp);o.start(t);o.stop(t+dur+.05)})})}catch(e){}}
// Conteúdo: conteudo/cidade.json lista os mundos; cada bairro é um arquivo com lições e um desafio.
// Os textos vêm como {pt, en}; aqui viram [pt, en], o formato que o resto do jogo usa.
const conv=x=>x&&typeof x==='object'&&!Array.isArray(x)&&'pt' in x?[x.pt,x.en]:x;
function deJson(m){return {c:m.cor,f:m.corTexto,t:conv(m.titulo),d:conv(m.descricao),desafio:m.desafio&&Object.assign({},m.desafio,{titulo:conv(m.desafio.titulo),enunciado:conv(m.desafio.enunciado),checagens:m.desafio.checagens&&m.desafio.checagens.map(c=>Object.assign({},c,{descricao:conv(c.descricao)}))}),
  ls:m.licoes.map(l=>({id:l.id,t:conv(l.titulo),
  cards:l.cartoes.map(c=>({h:conv(c.titulo),tx:conv(c.texto),code:c.codigo,previa:c.previa})),
  qs:l.exercicios.map(e=>{const b={id:e.id,p:conv(e.pergunta),code:e.codigo,ex:conv(e.explicacao)};
    if(e.tipo==='escolha')return Object.assign(b,{k:'mc',opts:e.opcoes.map(conv),a:e.certa});
    if(e.tipo==='digitar')return Object.assign(b,{k:'tx',ans:e.resposta});
    if(e.tipo==='lacuna')return Object.assign(b,{k:'gap',gaps:e.lacunas,extra:e.extras||[]});
    return Object.assign(b,{k:'bd',ans:e.blocos,extra:e.extras||[]})})}))}}
const QL={},QM={};
async function carregarConteudo(){
  const pega=u=>fetch(u).then(r=>{if(!r.ok)throw new Error(u+' '+r.status);return r.json()});
  const cid=await pega('conteudo/cidade.json');
  MUNDOS=await Promise.all(cid.mundos.map(async(m,w)=>{const bs=(await Promise.all(m.bairros.map(n=>pega('conteudo/'+n)))).map(deJson);
    const cv=x=>x&&Object.assign({},x,{titulo:conv(x.titulo),enunciado:conv(x.enunciado),checagens:x.checagens&&x.checagens.map(c=>Object.assign({},c,{descricao:conv(c.descricao)})),interacoes:x.interacoes&&x.interacoes.map(c=>Object.assign({},c,{descricao:conv(c.descricao)})),pistas:x.pistas&&x.pistas.map(p=>({tx:conv(p.texto),code:p.codigo})),explicacao:conv(x.explicacao)});
    const pj=m.projeto&&Object.assign({},m.projeto,{titulo:conv(m.projeto.titulo),enunciado:conv(m.projeto.enunciado),temas:m.projeto.temas.map(x=>({id:x.id,t:conv(x.nome),inicial:conv(x.inicial)})),checagens:m.projeto.checagens.map(c=>Object.assign({},c,{descricao:conv(c.descricao)}))});
    return {id:m.id,w,t:conv(m.nome),comp:conv(m.competencia),res:conv(m.resultado),c:m.cor,guia:m.guia,ab:conv(m.abertura),us:bs,projeto:pj,tr:m.transferencia&&Object.assign(cv(m.transferencia),{transf:true}),ms:(m.missoes||[]).map(x=>Object.assign(cv(x),{missao:true}))}}));
  MUNDOS.forEach(m=>m.us.forEach(u=>{u.w=m.w;u.ui=UNITS.length;UNITS.push(u);u.ls.forEach(l=>{Object.assign(l,{u,ui:u.ui,w:m.w,g:ALL.length});ALL.push(l)})}));
  MUNDOS.forEach(m=>{m.ls=ALL.filter(l=>l.w===m.w);m.dz=m.us.filter(u=>u.desafio).map(u=>u.desafio).concat(m.projeto?[m.projeto]:[]);if(!m.tr&&m.projeto)m.tr=m.projeto;m.dz.push(...m.ms);if(m.tr&&m.tr!==m.projeto)m.dz.push(m.tr)});
  ALL.forEach(l=>l.qs.forEach(q=>{QL[q.id]=l;QM[q.id]=l.w}))}
function limparHtml(src){const doc=new DOMParser().parseFromString('<body>'+String(src)+'</body>','text/html');
  doc.querySelectorAll('script,iframe,frame,frameset,object,embed,link,meta,base,noscript,template,portal').forEach(n=>n.remove());
  doc.querySelectorAll('*').forEach(n=>[...n.attributes].forEach(a=>{const k=a.name.toLowerCase(),v=a.value.replace(/[\s\u0000-\u001f]/g,'').toLowerCase();
    if(k.startsWith('on')||k==='srcdoc'||k==='formaction'||((k==='href'||k==='src'||k==='action'||k==='xlink:href')&&/^(javascript|data:text|vbscript)/.test(v)))n.removeAttribute(a.name)}));
  return doc.body.innerHTML}
const BASE_PREVIA=':host{all:initial;display:block;font:16px/1.4 system-ui,sans-serif;color:#111;background:#fff}img{max-width:100%}';
const PREVIAS=[];
const previaHtml=(src,prever)=>{PREVIAS.push(src);const k=PREVIAS.length-1;return `<figure class="previa${prever?' esconde':''}" aria-label="${t('previa')}"><figcaption>${t('previa')}</figcaption>${prever?`<div class="prever"><p>${t('prever')}</p><button class="btn alt mini" data-act="revelar" data-i="${k}">${I.lampada}${t('revelar')}</button></div>`:''}<div class="pv" data-pv="${k}"></div></figure>`};
function pintarPrevia(el,src){const r=el.shadowRoot||el.attachShadow({mode:'open'});r.innerHTML=`<style>${BASE_PREVIA}</style>`+limparHtml(src);
  if(!r.__ok){r.addEventListener('submit',e=>e.preventDefault(),true);r.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a');if(a)e.preventDefault()},true);r.__ok=true}return r}
function montarPrevias(){document.querySelectorAll('.pv[data-pv]').forEach(el=>{const src=PREVIAS[+el.dataset.pv];if(src!==undefined)pintarPrevia(el,src)});PREVIAS.length=0}
const cardsOf=l=>l.cards||[l.intro];
// Qual pergunta já dá para responder com os dois primeiros cartões: a que tem mais palavras em comum com eles do que com os seguintes.
function perguntaCedo(l){const pal=s=>new Set((String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').match(/[a-z_][a-z0-9_-]{2,}|<\/?[a-z]\w*|\d+/g)||[])),
  cs=cardsOf(l).map(c=>pal([tr(c.h),tr(c.tx),c.code].join(' '))),ve=new Set([...cs[0],...cs[1]]),falta=new Set(cs.slice(2).flatMap(c=>[...c]).filter(w=>!ve.has(w)));
  let k=-1,melhor=0;l.qs.forEach((q,i)=>{if(q.id==='h16a.2')return; /* depende do terceiro cartão: o y de ponta-cabeça */const res=pal(answerText(q)),w=new Set([...res,...pal((q.code||'')+' '+tr(q.p)+' '+tr(q.x||''))]);let n=0;
    w.forEach(x=>{const p=res.has(x)?3:1;if(ve.has(x))n+=p;else if(falta.has(x))n-=4*p});if(n>melhor){melhor=n;k=i}});return k}
function cardAjuda(l,q){const cs=cardsOf(l),pal=s=>new Set(String(s||'').match(/[A-Za-z_][\w.]+/g)||[]),w=pal((q.code||'')+' '+answerText(q)+' '+tr(q.p));let best=cs[0],bs=-1;
  cs.forEach(c=>{if(!c.code)return;const cw=pal(c.code);let n=0;w.forEach(x=>{if(cw.has(x))n++});if(n>bs){bs=n;best=c}});return best}
// Cadastro e progresso na nuvem (Supabase). Vazio = o jogo funciona só com o progresso local.
// A chave aqui é a "anon"/"publishable", feita para ficar no navegador. Nunca use a service_role.
const JOGO={nome:'Silk.web',mascote:'Silk'};
const NUVEM={url:'https://mssudkzjvzbbdnlwnxso.supabase.co',chave:'sb_publishable_PSiSjHw3-xnuczAaKUvrOg_B0oe5wuR',provedores:['google','azure','github']};
const usaNuvem=!!(NUVEM.url&&NUVEM.chave);
// A primeira lição é livre, sem conta; o progresso fica no navegador até a pessoa entrar.
const KV=KP+'visitante',KC=KP+'convite',KEY=KP+'v1',KM=KP+'metricas',KF=KP+'fonte',KMOV=KP+'movimento',KR=KP+'rascunho-',KVOLTA=KP+'volta',KMETA=KP+'meta-nao';
// Quem jogou o Coral Web (o nome anterior deste jogo) continua de onde parou: o progresso é trazido uma vez.
try{if(!localStorage.getItem(KEY)&&localStorage.getItem('coral-web-v1')){Object.keys(localStorage).filter(k=>k.startsWith('coral-web-')).forEach(k=>{const n=KP+k.slice(10);if(localStorage.getItem(n)===null)localStorage.setItem(n,localStorage.getItem(k))})}}catch(e){}
let convite=false;
const feitas=()=>ALL.filter(l=>S.done[l.id]).length;
const jaJoga=()=>lsGet(KV)==='1'||feitas()>0;
const podeEntrar=()=>usaNuvem&&!!sb&&!U;
// Convida depois da 2ª lição; se a pessoa disser "agora não", só volta a convidar 5 lições depois.
const hojeConvida=()=>{if(!podeEntrar())return false;const n=feitas(),x=+(lsGet(KC)||0);return n>=2&&(!x||n>=x+5)};
const botoesLogin=()=>(ATIVOS&&ATIVOS.length?ATIVOS:NUVEM.provedores.filter(p=>p==='github')).map(p=>p==='github'?`<button class="btn escuro" data-act="entrar" data-v="github">${I.gh}${t('withGh')}</button>`:`<button class="btn alt" data-act="entrar" data-v="${esc(p)}">${p==='google'?I.google+t('withGo'):p==='azure'?I.ms+t('withMs'):esc(p)}</button>`).join('');
const caixaConvite=modal=>{const erro=modal&&(erroDaVolta?textoDoErro(erroDaVolta):foraDoAr||auth==='off'?contaFora():''),tit=erro&&!pedir?t('entrarNaoDeu'):modal&&pedir?t('pedeT'):t('convT');
  const botoes=sb?botoesLogin():auth==='off'?`<button class="btn" data-act="conta-denovo">${t('contaDenovo')}</button>`:`<span class="hint" role="status">${t('carregando')}</span>`;
  return `<div class="${modal?'modal':'conv'}" role="dialog"${modal?' aria-modal="true"':''} aria-label="${tit}"><div class="${modal?'mbox':'cbox'}"><div class="fala">${guia('silk')}<h3>${tit}</h3></div>${erro?`<p role="alert">${esc(erro)}</p>`:''}${erro&&!pedir?'':`<p>${t(modal&&pedir?'pedeTx':'convTx')}</p>`}<div class="btns">${botoes}<button class="btn alt" data-act="conv-nao">${t('convNao')}</button></div><p class="small">${t('mesmaConta')}</p><p class="small">${t('priv')} ${t('legal')}</p></div></div>`};
// Se o login volta com erro, o Supabase põe error=... na busca e no # do endereço. Lê e limpa já ao carregar, antes de o
// jogo usar o # como tela. Do endereço só aproveita o código curto, nunca o texto: um link qualquer poderia trazer texto falso.
let erroDaVolta = (() => {
  const busca = new URLSearchParams(location.search), hash = new URLSearchParams(location.hash.slice(1)), le = k => hash.get(k) || busca.get(k);
  if (!le('error') && !le('error_code')) return null;
  history.replaceState(history.state, '', location.pathname + (hash.has('error') || hash.has('error_code') ? '' : location.hash));
  const codigo = [le('error_code'), le('error')].find(c => /^[a-z0-9_]{1,40}$/.test(c || '')) || '';
  return { cancelou: le('error') === 'access_denied' && !/expired|disabled|banned/.test(codigo), codigo };
})();
const voltouComCodigo = /[?&]code=/.test(location.search);
const textoDoErro = e => e.cancelou
  ? tr(L('A entrada foi cancelada antes do fim. Se quiser, tente de novo. O seu progresso continua neste aparelho.', 'Sign-in was cancelled before it finished. You can try again. Your progress is still on this device.'))
  : tr(L('A entrada não foi concluída: o serviço de contas devolveu um erro. Tente de novo ou escolha outra opção. O seu progresso continua neste aparelho.', 'Sign-in did not finish: the account service returned an error. Try again or choose another option. Your progress is still on this device.')) + (e.codigo ? tr(L(` (código: ${e.codigo})`, ` (code: ${e.codigo})`)) : '');
const contaFora = () => tr(L('O serviço de contas não respondeu. Confira a internet e tente de novo em alguns minutos. O seu progresso continua guardado neste aparelho.', 'The account service did not respond. Check your connection and try again in a few minutes. Your progress is still saved on this device.'));
// A primeira lição é livre; o resto pede para entrar. O que foi feito sem conta fica no aparelho e vai junto para a conta.
// No computador de quem desenvolve (localhost) a porta fica aberta, porque o login só funciona no endereço publicado.
const KPED='silk-web-pedida';
let pedir=false,foraDoAr=false;
const portaAberta=()=>!usaNuvem||!!U||(/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&!window.PORTA_FECHADA)||(()=>{try{return Object.keys(localStorage).some(k=>/^sb-.*-auth-token$/.test(k))}catch(e){return false}})();
// Devolve true quando a ação pede conta: guarda o que a pessoa queria fazer e abre a janela de entrar.
function porta(acao){if(portaAberta())return false;try{sessionStorage.setItem(KPED,JSON.stringify(acao))}catch(e){}lsSet(KV,'1');R=null;DZ=null;CAD=false;CONC=null;COL=false;META=false;pedir=convite=true;render();focoConvite();return true}
function abrirPedida(){let x=null;try{x=JSON.parse(sessionStorage.getItem(KPED)||'null');sessionStorage.removeItem(KPED)}catch(e){}
  if(!x||R||DZ)return;const b=document.createElement('button');Object.assign(b.dataset,x);b.hidden=true;document.body.appendChild(b);b.click();b.remove()}
const focoConvite=()=>{const b=document.querySelector('.modal .btns .btn');if(b)b.focus({preventScroll:true})};
// Métricas anônimas: nenhum nome, conta, IP guardado ou identificador; nada de cookies.
// Respeitam Do Not Track, Global Privacy Control e o botão no rodapé do mapa.
const aplicarPrefs=()=>{const h=document.documentElement;h.classList.toggle('legivel',lsGet(KF)==='1');h.classList.toggle('calmo',lsGet(KMOV)==='1')};aplicarPrefs();
const calmo=()=>lsGet(KMOV)==='1'||matchMedia('(prefers-reduced-motion: reduce)').matches;
// Certificados: HTML & CSS (mundos 1 a 5) e Loom completa (os 10). Desenhados num canvas, no próprio aparelho.
let certAberto=null;
const certTipo=()=>MUNDOS.every(m=>mundoFeito(m.w))?'completo':MUNDOS.slice(0,5).every(m=>mundoFeito(m.w))?'html':null;
// Certificado completo com conta: emitido pelo banco da Code Fauna (código + QR, conferido no validador do hub).
// Sem conta, ou o de HTML & CSS: criado só no aparelho, sem código.
let CE=null;const CERT_JOGO='web';
const certValidavel=()=>certAberto==='completo'&&!!U&&!!sb;
const caixaCert=()=>{const val=certValidavel(),C=window.CodeFaunaCertificado,cod=CE&&CE.cert?CE.cert.codigo:'';
  const tx=val?t('certTxConta'):certAberto==='completo'?t('certTx'):t('certTx')+' '+t('certSoLocal');
  return `<div class="modal" role="dialog" aria-modal="true" aria-labelledby="ceT"><div class="mbox"><div class="fala">${guia('silk','','pula')}<h3 id="ceT">${t('certT')}</h3></div><p>${tx}</p><label class="hint" for="certNome">${t('certNome')}</label><input id="certNome" class="field" maxlength="60" autocomplete="name" value="${esc(lsGet(KP+'cert-nome')||nomeU()||'')}"${CE&&CE.st==='emitindo'?' disabled':''}>${cod?`<div class="cert-ok"><div class="cert-qr">${C?C.qrSvg(cod,{alt:t('certValidar')+' '+cod}):''}</div><div><small>${t('certCodigo')}</small><b class="cert-cod">${esc(cod)}</b><a href="${esc(CE.cert.url||C.urlValidacao(cod))}" target="_blank" rel="noopener">${t('certValidar')}</a></div></div>`:''}<p class="cert-msg" role="status" aria-live="polite">${CE&&CE.st==='emitindo'?t('certEmitindo'):CE&&CE.msg?esc(CE.msg):''}</p><div class="btns"><button class="btn" data-act="cert-baixar"${CE&&CE.st==='emitindo'?' disabled':''}>${I.baixar}${val&&!cod?t('certEmitir'):t('certBaixar')}</button>${val&&CE&&CE.msg?`<button class="btn alt" data-act="cert-local">${t('certLocal')}</button>`:''}<button class="btn alt" data-act="cert-fechar">${t('certFechar')}</button></div>${certAberto==='completo'&&podeEntrar()?`<p class="small">${t('certSemConta')}</p><div class="btns">${botoesLogin()}</div>`:''}</div></div>`};
async function emitirCert(nome){const C=window.CodeFaunaCertificado;if(!C){CE={st:'erro',msg:t('certErroRede')};return null}
  CE={st:'emitindo'};render();
  // O banco confere o progresso salvo na conta: primeiro termina o envio.
  clearTimeout(nuvemT);try{await enviar()}catch(e){}
  try{const cert=await C.emitir(sb,CERT_JOGO,nome);CE={st:'ok',cert};lsSet(KP+'cert-validado',JSON.stringify({u:U&&U.id,cert}));return cert}
  catch(e){const m=e&&e.motivo;CE={st:'erro',msg:e&&e.texto?e.texto:m==='precisa_entrar'?t('certErroEntrar'):m==='curso_incompleto'?t('certErroFalta').replace('{f}',e.feitos!=null?e.feitos:'?').replace('{m}',e.minimo!=null?e.minimo:ALL.length):m==='nome_invalido'?t('certErroNome'):t('certErroRede')};return null}}
const certGuardado=()=>{try{const g=JSON.parse(lsGet(KP+'cert-validado')||'null');return g&&U&&g.u===U.id?g.cert:null}catch(e){return null}};
async function baixarCert(local){const campo=document.getElementById('certNome');let nome=(campo.value||'').trim().replace(/\s+/g,' ').slice(0,60);if(!nome){campo.focus();return}lsSet(KP+'cert-nome',nome);const tipo=certAberto;let cert=null;
  if(!local&&certValidavel()){cert=await emitirCert(nome);render();if(!cert)return;nome=cert.nome}
  else if(CE&&CE.msg){CE=null;render()}
  const W=1600,H=1130,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
  x.fillStyle='#F2EDE6';x.fillRect(0,0,W,H);x.strokeStyle='#63508D';x.lineWidth=10;x.beginPath();x.roundRect(50,50,W-100,H-100,40);x.stroke();x.strokeStyle='#B9ADD7';x.lineWidth=3;x.beginPath();x.roundRect(72,72,W-144,H-144,28);x.stroke();
  const img=new Image();img.onload=()=>{x.drawImage(img,0,0,W,H);fimCert()};
  const prog=MUNDOS.map(m=>tipo==='completo'||m.w<5?1:0),sel=MUNDOS.map(m=>tipo==='completo'||m.w<5);
  const cid=cidadeSvg(prog,sel,false).replace(/<a [^>]*>|<\/a>|<title>[^<]*<\/title>/g,'').replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" x="1090" y="752" width="390" height="288" ');
  const silk=`<svg xmlns="http://www.w3.org/2000/svg" x="${W/2-90}" y="96" width="180" height="180" viewBox="0 0 64 64">${guiaCorpo('silk')}</svg>`;
  // QR de 230 px numa folha de 1600 px: cerca de 4 cm impresso em A4 deitado.
  const qr=cert&&window.CodeFaunaCertificado?window.CodeFaunaCertificado.qrSvg(cert.codigo).replace(/<description[^>]*>[^<]*<\/description>/,'').replace('<svg ',`<svg x="${W/2-90}" y="790" width="215" height="215" `):'';
  img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">${silk}${cid}${qr}</svg>`);
  function fimCert(){
  x.textAlign='center';const F=(w,sz,f)=>`${w} ${sz}px ${f}`,SANS='Nunito,Segoe UI,Roboto,Arial,sans-serif';
  x.fillStyle='#63508D';x.font=F('800',46,SANS);x.fillText('Silk.web'+(tipo==='html'?' · HTML & CSS':''),W/2,340);
  x.fillStyle='#5A5168';x.font=F('700',30,SANS);x.fillText(t('certL1').toUpperCase(),W/2,410);
  let sz=84;x.font=F('700',sz,'Georgia,serif');while(x.measureText(nome).width>W-300&&sz>36){sz-=4;x.font=F('700',sz,'Georgia,serif')}
  x.fillStyle='#2B2238';x.fillText(nome,W/2,540);x.fillStyle='#83B6BA';x.fillRect(W/2-300,572,600,6);
  x.fillStyle='#2B2238';x.font=F('400',36,SANS);x.fillText(t('certL2'),W/2,650);
  const nl=tipo==='html'?ALL.filter(l=>l.w<5).length:ALL.length;x.fillText(t(tipo==='html'?'certLinhaH':'certLinhaC').replace('{l}',nl),W/2,702);
  // Carga horária do curso completo: número fixo do ajudante da Code Fauna (o mesmo que o validador mostra).
  const ch=tipo==='completo'&&window.CodeFaunaCertificado&&window.CodeFaunaCertificado.cargaHoraria?window.CodeFaunaCertificado.cargaHoraria(CERT_JOGO):null;
  if(ch){x.fillStyle='#5A5168';x.font=F('400',30,SANS);x.fillText(t(ch===1?'certCarga1':'certCarga').replace('{h}',ch),W/2,752)}
  const dt=new Date(cert?cert.emitido_em:Date.now()).toLocaleDateString(S.lang==='en'?'en-GB':'pt-BR',{day:'numeric',month:'long',year:'numeric'});
  x.textAlign='left';x.fillStyle='#5A5168';x.font=F('400',30,SANS);
  if(cert){x.fillText(`${t('certData')} ${dt}`,140,850);x.fillText('yucavalcante.com/silk-web',140,895);x.fillStyle='#2B2238';x.font=F('700',32,'ui-monospace,Menlo,Consolas,monospace');x.fillText(cert.codigo,140,960);x.fillStyle='#5A5168';x.font=F('400',24,SANS);x.fillText(`${t('certValide')} yucavalcante.com/code-fauna/validar`,140,1002)}
  else{x.fillText(`${t('certData')} ${dt} · ${S.xp} XP`,140,900);x.fillText('yucavalcante.com/silk-web',140,950)}
  c.toBlob(b=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='certificado-silk-web-'+(cert?cert.codigo:tipo)+'.png';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)},'image/png')}}
const metricasOk=()=>usaNuvem&&!/^(localhost|127.0.0.1)$/.test(location.hostname)&&lsGet(KM)!=='0'&&navigator.doNotTrack!=='1'&&!navigator.globalPrivacyControl;
let filaEv=[],evT=null;
function ev(tipo,o){if(!metricasOk())return;if(/^(licao_inicio|licao_fim|desafio_ok)$/.test(tipo)&&window.CodeFaunaMedicao)window.CodeFaunaMedicao.evento('silk-web',tipo,o&&o.licao);/* contagem de visitas da Code Fauna */filaEv.push(Object.assign({tipo,jogo:'web',idioma:S.lang==='en'?'en':'pt'},o||{}));clearTimeout(evT);evT=setTimeout(enviarEv,4000)}
function enviarEv(){if(!filaEv.length)return;const corpo=JSON.stringify(filaEv.splice(0,50));try{fetch(NUVEM.url+'/rest/v1/eventos',{method:'POST',keepalive:true,headers:{apikey:NUVEM.chave,Authorization:'Bearer '+NUVEM.chave,'Content-Type':'application/json',Prefer:'return=minimal'},body:corpo}).catch(()=>{})}catch(e){}}
addEventListener('pagehide',enviarEv);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')enviarEv()});
addEventListener('error',e=>ev('erro',{detalhe:(String(e.message||'erro')+' @'+String(e.filename||'').split('/').pop()+':'+(e.lineno||0)).slice(0,300)}));
addEventListener('unhandledrejection',e=>ev('erro',{detalhe:String(e.reason&&e.reason.message||e.reason).slice(0,300)}));
const novoS=()=>({lang:S?S.lang:'pt',done:{},xp:0,dias:[],rev:{},desafios:{},selos:{},decoOff:{},nivelFeito:false});
// Só espera o login carregar se houver uma sessão guardada ou se a pessoa está voltando do Google/GitHub.
const temSessao=()=>{try{return /access_token|[?&]code=|error_description/.test(location.href)||Object.keys(localStorage).some(k=>/^sb-.*-auth-token/.test(k))}catch(e){return true}};
let S=null;S=novoS();let META=false,DZ=null,R=null,CAD=false,CONC=null,COL=false,resetArm=false,sb=null,U=null,auth=usaNuvem?(temSessao()?'carregando':'fora'):'off',nuvemT;
const ABERTO={};
const app=document.getElementById('app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const t=k=>UI[S.lang][k];
const tr=x=>Array.isArray(x)?x[S.lang==='pt'?0:1]:(P[x]?tr(P[x]):x);
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const diaN=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);
// Ritmo de estudo sem punição: conta os dias estudados nos últimos 7, sem "sequência" que se perde.
const semana=()=>{const h=diaN();return (S.dias||[]).filter(d=>h-d<7).length};
// Meta semanal escolhida pela pessoa (2, 3 ou 5 dias): a contagem é contra a meta dela, não contra 7.
const diasTx=()=>S.meta?t('diasMeta').replace('{n}',semana()).replace('{m}',S.meta):semana()===1?t('diasSemana1'):t('diasSemana').replace('{n}',semana());
const diasCurto=()=>S.meta?t('diasMetaCurto').replace('{n}',semana()).replace('{m}',S.meta):t('diasSemanaCurto').replace('{n}',semana());
// Dias desde a última visita com estudo (0 se estudou hoje ou nunca estudou).
const diasFora=()=>{const d=S.dias||[];return d.length?diaN()-Math.max(...d):0};
const mostraVolta=()=>feitas()>0&&diasFora()>=3&&lsGet(KVOLTA)!==String(diaN())&&!!proxima();
// Tempo estimado de uma lição: cartões e perguntas, arredondado e nunca menos de 3 minutos.
const minutos=l=>Math.max(3,Math.round(cardsOf(l).length*.8+l.qs.length*.7));
// Lembrete: um arquivo .ics com evento semanal às 19h (hora local) nos dias da meta.
const DIAS_META={2:['TU','TH'],3:['MO','WE','FR'],5:['MO','TU','WE','TH','FR']};
function baixarLembrete(){const ds=DIAS_META[S.meta]||DIAS_META[3],cod=['SU','MO','TU','WE','TH','FR','SA'],h=new Date();let d=new Date(h.getFullYear(),h.getMonth(),h.getDate());
  while(!ds.includes(cod[d.getDay()]))d.setDate(d.getDate()+1);
  const p2=n=>String(n).padStart(2,'0'),dt=`${d.getFullYear()}${p2(d.getMonth()+1)}${p2(d.getDate())}T190000`,agora=h.toISOString().replace(/[-:]/g,'').slice(0,15)+'Z',url=location.origin+location.pathname;
  const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Code Fauna//Silk.web//PT','BEGIN:VEVENT','UID:silk-web-lembrete-'+Date.now()+'@code-fauna','DTSTAMP:'+agora,'DTSTART:'+dt,'DURATION:PT15M','RRULE:FREQ=WEEKLY;BYDAY='+ds.join(','),'SUMMARY:'+t('lembreteNome'),'DESCRIPTION:'+url,'URL:'+url,'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+t('lembreteNome'),'TRIGGER:PT0M','END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n');
  baixarArquivo('silk-web-lembrete.ics',ics,'text/calendar')}
const metaBotoes=()=>[2,3,5].map(n=>`<button class="btn alt mini" data-act="meta" data-v="${n}" aria-pressed="${S.meta===n}">${t('metaN').replace('{n}',n)}</button>`).join('');
const blocoMeta=(fechar)=>S.meta?`<p><b>${t('metaCombinada').replace('{n}',S.meta)}</b></p><p class="small">${t('lembreteTx')}</p><div class="btns"><button class="btn" data-act="lembrete">${I.dia}${t('lembrete')}</button>${fechar?`<button class="btn alt" data-act="${fechar}">${t('fechar')}</button>`:''}</div>${fechar?`<p class="small">${t('metaTx')}</p><div class="btns">${metaBotoes()}</div>`:''}`
  :`<p>${t('metaTx')}</p><div class="btns">${metaBotoes()}<button class="btn alt mini" data-act="${fechar||'meta-nao'}">${t('metaAgoraNao')}</button></div>`;
const caixaMeta=()=>`<div class="modal" role="dialog" aria-modal="true" aria-labelledby="mtT"><div class="mbox"><div class="fala">${guia('silk')}<h3 id="mtT">${t('metaT')}</h3></div>${blocoMeta('fecha-meta')}</div></div>`;
// Aquecimento de volta: 3 perguntas das últimas lições concluídas, antes de seguir.
function startAquece(){lsSet(KVOLTA,String(diaN()));const ls=ALL.filter(l=>S.done[l.id]).slice(-2),qs=shuffle(ls.flatMap(l=>l.qs)).slice(0,3);
  if(!qs.length)return render();iniciar({id:'__aquece',t:L('Aquecimento','Warm-up'),cards:[],qs},'treino');R.aquece=true}
function marcarDia(){const h=diaN();S.dias=S.dias||[];if(!S.dias.includes(h))S.dias.push(h);S.dias=S.dias.filter(d=>h-d<60)}
// ---------- o progresso não se perde por causa de outra aba, de outro aparelho ou de outra pessoa ----------
// S.quando: a hora de cada lição e desafio feito. S.zero: quando a pessoa apagou o progresso da conta. S.limpo: quando este
// aparelho foi esvaziado. S.dono: de quem é o progresso guardado aqui.
let gravado=null,falhasEnvio=0,fila=Promise.resolve(false),sairAssim=false;
const obj=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:{};
const gavetas=x=>({d:x.done,z:x.desafios});
// O que vem do aparelho ou da conta pode estar estragado por dentro: cada campo volta ao tipo certo em vez de travar o jogo.
function arrumar(x){const n=novoS(),r=Object.assign({},n,x);Object.entries(n).forEach(([k,p])=>{if(Array.isArray(p))r[k]=Array.isArray(r[k])?r[k]:[];else if(typeof p==='object')r[k]=obj(r[k]);else if(typeof p==='number')r[k]=Number(r[k])||0});
  r.rev=Object.fromEntries(Object.entries(r.rev).filter(([,v])=>v&&typeof v==='object'));if(!UI[r.lang])r.lang=n.lang;return carimbar(r,1)}
function carimbar(x,hora){x.quando=obj(x.quando);Object.entries(gavetas(x)).forEach(([g,o])=>Object.keys(o).forEach(k=>{if(o[k]&&!x.quando[g+k])x.quando[g+k]=hora}));return x}
// O progresso foi apagado em outro aparelho: o que é de antes some junto, o que foi feito depois fica.
function feitasDepois(x,hora){const r=novoS(),de=gavetas(x),para=gavetas(r);r.quando={};Object.keys(de).forEach(g=>Object.keys(de[g]).forEach(k=>{if((x.quando[g+k]||0)>hora){para[g][k]=de[g][k];r.quando[g+k]=x.quando[g+k]}}));return r}
function doAparelho(){const b=localStorage.getItem(KEY);if(!b||b===gravado)return null;gravado=b;try{const x=JSON.parse(b);return x&&typeof x==='object'&&!Array.isArray(x)?arrumar(x):null}catch(e){return null}}
// Duas abas gravam no mesmo lugar: antes de gravar, o que a outra aba escreveu é lido e juntado.
function juntarAparelho(){const d=doAparelho();if(!d)return false;if((d.limpo||0)>(S.limpo||0)){d.lang=S.lang;S=d;return true}if((d.limpo||0)<(S.limpo||0))return false;
  const zero=Math.max(S.zero||0,d.zero||0),dono=S.dono||d.dono;S=juntar(S,d);S.zero=zero;S.dono=dono;return true}
function gravar(){try{juntarAparelho();const x=JSON.stringify(S);localStorage.setItem(KEY,x);gravado=x}catch(e){dispatchEvent(new Event('sem-guardar'))}}
const agendar=ms=>{clearTimeout(nuvemT);nuvemT=setTimeout(enviar,ms)};
const save=()=>{carimbar(S,Date.now());gravar();if(sb&&U)agendar(600)};
// Esvazia o aparelho. Com dono (quem está na conta), marca também a conta, e o vazio vale por cima do que está lá.
function esvaziar(dono){const hora=Math.max(Date.now(),(S.limpo||0)+1);S=novoS();S.limpo=hora;if(dono){S.zero=hora;S.dono=dono}save()}
// Junta o progresso da conta. Só um "apagar" pedido na própria conta, mais novo que o outro lado, vale por cima.
function juntarNuvem(n,dono){
  if(S.dono&&S.dono!==dono)trocarDeDono();
  if(n&&typeof n==='object'){n=arrumar(n);const mesma=S.dono===dono,zn=n.zero||0,zl=S.zero||0,{lang,limpo}=S;
    if(mesma&&zn>zl){S=juntar(n,feitasDepois(S,zn));S.lang=lang;S.limpo=limpo}else S=juntar(S,mesma&&zl>zn?feitasDepois(n,zl):n);
    S.zero=mesma?Math.max(zn,zl):zn}
  S.dono=dono;retomarGuardado(dono);gravar()}
// Aparelho dividido: o progresso de quem saiu sem conseguir subir fica guardado à parte e volta quando essa pessoa entrar de novo.
const lugarDe=dono=>`${KEY}:guardado:${dono}`;
function trocarDeDono(){lsSet(lugarDe(S.dono),JSON.stringify(S));const hora=Math.max(Date.now(),(S.limpo||0)+1);S=novoS();S.limpo=hora}
function retomarGuardado(dono){try{const g=JSON.parse(localStorage.getItem(lugarDe(dono))||'null');if(!g)return;const n=arrumar(g),z=S.zero||0;S=juntar(S,z>(n.zero||0)?feitasDepois(n,z):n);localStorage.removeItem(lugarDe(dono))}catch(e){}}
// Lê a linha da pessoa e junta com o que está no aparelho. Se falhar, nada é gravado.
async function ler(){const quem=U.id;const {data,error}=await sb.from('progresso_web').select('dados').eq('user_id',quem).maybeSingle();
  if(error||!U||U.id!==quem)return false;juntarNuvem(data&&data.dados,quem);return true}
// Antes de cada gravação a conta é lida de novo: outro aparelho pode ter gravado enquanto este estava aberto. Um envio espera o
// outro terminar. Devolve true só quando a conta confirmou; se falhar, tenta de novo sozinho algumas vezes.
const ate=(ms,tarefa)=>Promise.race([tarefa,new Promise(ok=>setTimeout(ok,ms,false))]);
function enviar(){return fila=fila.then(enviarJa,enviarJa)}
async function lerEGravar(){if(!await ler())return false;const {dono,limpo,...dados}=S;const {error}=await sb.from('progresso_web').upsert({user_id:U.id,dados,atualizado:new Date().toISOString()});return !error}
async function enviarJa(){nuvemT=null;if(!sb||!U)return false;const ok=await ate(20000,lerEGravar().catch(()=>false));if(!U)return false;
  if(ok){falhasEnvio=0;sairAssim=false}else{if(!falhasEnvio)toast(t('offline'));if(!nuvemT&&falhasEnvio<4)agendar([5,15,45,120][falhasEnvio++]*1000)}return ok}
// Ao trocar de aba ou fechar, o que falta subir sobe logo. Quando a internet volta, também.
const jaVai=()=>{if(nuvemT&&U){clearTimeout(nuvemT);enviar()}};
addEventListener('pagehide',jaVai);document.addEventListener('visibilitychange',()=>{if(document.hidden)jaVai()});addEventListener('online',()=>{if(sb&&U){clearTimeout(nuvemT);falhasEnvio=0;enviar()}});
// Outra aba gravou: o mapa se atualiza, mas uma lição, um desafio ou uma janela aberta não são refeitos.
addEventListener('storage',e=>{if(e.key!==KEY||!e.newValue||!ALL.length)return;try{if(juntarAparelho()&&!R&&!DZ&&!CAD&&!COL&&!document.querySelector('.modal')){const y=scrollY;render();scrollTo(0,y)}}catch(er){}});
// Junta o progresso do navegador com o da conta: nada que foi feito em um dos dois se perde.
function juntar(a,b){if(!b||typeof b!=='object')return a;const quando=Object.assign({},b.quando);Object.entries(a.quando||{}).forEach(([k,v])=>{quando[k]=Math.min(v,quando[k]||v)});const done=Object.assign({},b.done||{},a.done||{});
  const rev=Object.assign({},b.rev||{});Object.entries(a.rev||{}).forEach(([k,v])=>{if(!rev[k]||v.t>=rev[k].t)rev[k]=v});
  const dz=Object.assign({},b.desafios||{});Object.entries(a.desafios||{}).forEach(([k,v])=>{if(dz[k]!==true)dz[k]=v});
  return {lang:a.lang,done,xp:Math.max(a.xp||0,b.xp||0),dias:[...new Set([...(a.dias||[]),...(b.dias||[])])],rev,desafios:dz,selos:Object.assign({},b.selos||{},a.selos||{}),decoOff:Object.assign({},b.decoOff||{},a.decoOff||{}),nivelFeito:!!(a.nivelFeito||b.nivelFeito),meta:a.meta||b.meta||0,quando,zero:a.zero,limpo:a.limpo,dono:a.dono}}
const carregarLib=()=>new Promise((ok,no)=>{if(window.supabase)return ok();const el=document.createElement('script');el.src='js/vendor/supabase.js';el.onload=ok;el.onerror=no;document.head.appendChild(el)});
async function conectar(){
  try{await carregarLib();sb=window.supabase.createClient(NUVEM.url,NUVEM.chave);
    try{const r=await fetch(NUVEM.url+'/auth/v1/settings',{headers:{apikey:NUVEM.chave}});const j=await r.json();ATIVOS=NUVEM.provedores.filter(p=>j.external&&j.external[p])}catch(e){ATIVOS=null}
    const {data}=await sb.auth.getSession();if(!data.session&&voltouComCodigo&&!erroDaVolta)erroDaVolta={cancelou:false,codigo:''};if(erroDaVolta&&!data.session){convite=true;lsSet(KV,'1');history.replaceState(null,'',location.pathname+(/access_token|error|code=/.test(location.hash)?'':location.hash))}await entrou(data.session);if(erroDaVolta&&!U)focoConvite();
    sb.auth.onAuthStateChange((ev,ses)=>{if(ev==='SIGNED_OUT'){U=null;auth='fora';render()}else if(ses&&(!U||U.id!==ses.user.id))entrou(ses)});
  }catch(e){sb=null;auth='off';render();toast(t('offline'))}
}
async function entrou(ses){
  if(!ses){U=null;auth='fora';render();return}
  U=ses.user;auth='dentro';
  carimbar(S,Date.now());await enviar();
  convite=pedir=false;foraDoAr=false;erroDaVolta=null;render();abrirPedida();
}
// Antes de sair da página, confere se o serviço de contas responde: se não, a pessoa fica no jogo e lê o motivo.
async function entrar(p){if(!sb)return;const falha=()=>{foraDoAr=true;convite=true;lsSet(KV,'1');render();focoConvite()};
  try{const r=await fetch(NUVEM.url+'/auth/v1/settings',{headers:{apikey:NUVEM.chave},signal:AbortSignal.timeout(8000)});if(!r.ok)throw 0}catch(e){falha();return}
  foraDoAr=false;const {error}=await sb.auth.signInWithOAuth({provider:p,options:Object.assign({redirectTo:location.origin+location.pathname},p==='azure'?{scopes:'email profile'}:{})})||{};if(error)falha()}
// Sair só esvazia o aparelho depois que a conta confirmou a gravação. Sem confirmação em 6 segundos, o jogo explica e oferece
// sair mantendo o progresso aqui.
async function sair(){clearTimeout(nuvemT);const subiu=!sairAssim&&await ate(6000,enviar());
  if(!subiu&&!sairAssim){sairAssim=true;render();toast(t('sairFalha'));const b=document.querySelector('[data-act=sair]');if(b)b.focus();return}
  clearTimeout(nuvemT);sairAssim=false;U=null;auth='fora';if(subiu)esvaziar();
  const r=sb&&await sb.auth.signOut().catch(e=>({error:e}));if(r&&r.error)try{Object.keys(localStorage).filter(k=>/^sb-.*-auth-token/.test(k)).forEach(k=>localStorage.removeItem(k))}catch(e){} // sem internet, a biblioteca guardaria a sessão
  render()}
const baixarArquivo=(nome,conteudo,tipo)=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([conteudo],{type:tipo}));a.download=nome;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)};
function baixarDados(){const prov=U&&U.app_metadata&&U.app_metadata.provider;
  const dados={jogo:'Silk.web',exportado:new Date().toISOString(),conta:U?{id:U.id,email:U.email||null,nome:nomeU()||null,provedor:prov||null,criada:U.created_at||null}:null,progresso:S};
  baixarArquivo('silk-web-meus-dados.json',JSON.stringify(dados,null,2),'application/json')}
let apagando=false;
// Ação sem volta pede dois cliques separados: duplo clique, toque duplo e tecla segurada contam como um clique só.
let ultimoClique=-1e9;
const separado=e=>{const colado=e.detail>1||e.timeStamp-ultimoClique<600;ultimoClique=e.timeStamp;return !colado};
async function apagarConta(){if(!sb||!U)return;const {error}=await sb.rpc('apagar_minha_conta');if(error){apagando=false;render();toast(t('apagarErro'));return}
  try{Object.keys(localStorage).filter(k=>k.startsWith(KP)||k.startsWith('coral-web-')).forEach(k=>localStorage.removeItem(k))}catch(e){}
  clearTimeout(nuvemT);await sb.auth.signOut().catch(()=>{});U=null;auth='fora';apagando=false;esvaziar();render();toast(t('apagado'))}
const caixaApagar=()=>`<div class="modal" role="alertdialog" aria-modal="true" aria-labelledby="apT" aria-describedby="apTx"><div class="mbox"><div class="fala">${guia('silk','hmm')}<h3 id="apT">${t('apagarT')}</h3></div><p id="apTx">${t('apagarTx')}</p><div class="btns"><button class="btn perigo" data-act="apagar-sim">${t('apagarSim')}</button><button class="btn alt" data-act="apagar-nao" autofocus>${t('apagarNao')}</button></div></div></div>`;
const nomeU=()=>U?(U.user_metadata&&(U.user_metadata.user_name||U.user_metadata.name))||U.email||'':'';
const norm=s=>String(s).trim().replace(/\s+/g,' ').replace(/^['"](.*)['"]$/,'$1');
// Liberação por objetivos: um mundo abre quando o anterior está concluído (ou quando já tem lição feita, ex. pelo diagnóstico).
const mundoFeito=w=>MUNDOS[w].ls.every(l=>S.done[l.id]);
const mundoAberto=w=>w===0||mundoFeito(w-1)||MUNDOS[w].ls.some(l=>S.done[l.id]);
function licaoAberta(l){if(S.done[l.id])return true;if(!mundoAberto(l.w))return false;const ls=MUNDOS[l.w].ls,i=ls.indexOf(l);return i===0||!!S.done[ls[i-1].id]}
const proxima=()=>ALL.find(l=>!S.done[l.id]&&licaoAberta(l));
const dzStatus=d=>S.desafios[d.id];
const progMundo=m=>{const tot=m.ls.length+m.dz.length,f=m.ls.filter(l=>S.done[l.id]).length+m.dz.filter(d=>dzStatus(d)).length;return tot?f/tot:0};
const temSelo=m=>!!m.tr&&dzStatus(m.tr)===true;
const seloOk=m=>temSelo(m)||!!S.selos[m.id];
const transfAberta=m=>mundoFeito(m.w)&&m.us.every(u=>!u.desafio||dzStatus(u.desafio))&&m.ms.every(d=>dzStatus(d));
const optHtml=o=>Array.isArray(o)?`<span>${esc(tr(o))}</span>`:`<code>${esc(o)}</code>`;
const lingua=src=>/^\s*</.test(src)||/<\/?[a-z][a-z0-9]*[\s>\/]/i.test(src)&&!/\b(const|let|function|=>|console)\b/.test(src)?'html':/^[^\n]*\{[^}]*:[^}]*;?\s*\}?/m.test(src)&&!/\b(const|let|var|function|return|if|console|=>)\b/.test(src)&&/[a-z-]+\s*:\s*[^;]+;/.test(src)?'css':'js';
function hlRe(src,re,cls){let out='',i=0;src.replace(re,(...m)=>{const off=m[m.length-2],g=m.slice(1,m.length-2);const k=g.findIndex(x=>x!==undefined);out+=esc(src.slice(i,off))+`<span class="${cls[k]}">${esc(m[0])}</span>`;i=off+m[0].length;return m[0]});return out+esc(src.slice(i))}
function hl(src,lg){lg=lg||lingua(src);
  if(lg==='html')return hlRe(src,/(<!--[\s\S]*?-->)|(<\/?[a-zA-Z][a-zA-Z0-9-]*|\/?>)|("[^"\n]*"|'[^'\n]*')|(\b[a-z-]+(?==))/g,['cm','kw','st','bi']);
  if(lg==='css')return hlRe(src,/(\/\*[\s\S]*?\*\/)|("[^"\n]*"|'[^'\n]*')|(#[0-9a-fA-F]{3,8}\b|-?\d*\.?\d+(?:px|rem|em|%|vh|vw|fr|s|ms|deg)?\b)|([a-z-]+(?=\s*:))|(@[a-z-]+|[.#]?[a-zA-Z][\w-]*(?=[^{};]*\{))/g,['cm','st','nu','bi','kw']);
  return hlRe(src,/(\/\/.*$|\/\*[\s\S]*?\*\/)|(`(?:[^`\\]|\\.)*`|"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')|\b(const|let|var|if|else|for|of|in|while|do|function|return|new|class|this|true|false|null|undefined|typeof|async|await|try|catch|finally|throw|switch|case|break|continue|default|import|export)\b|\b(console|document|window|Math|JSON|Array|Object|String|Number|Promise|setTimeout|fetch|parseInt|parseFloat)\b|\b(\d+(?:\.\d+)?)\b/gm,['cm','st','kw','bi','nu'])}
const codeBlock=c=>c?`<pre class="code" data-lg="${lingua(c)}"><code>${hl(c)}</code></pre>`:'';

// Barra do topo: marca, XP, dias de estudo, som, idioma e conta.
const logo=()=>`<span class="logo" aria-hidden="true">${guiaSvg('silk')}</span>`;
const langSel=()=>{const pt=S.lang==='pt';return `<div class="lang" role="group" aria-label="Idioma / Language"><button data-act="lang" data-v="pt" aria-pressed="${pt}">PT</button><button data-act="lang" data-v="en" aria-pressed="${!pt}">EN</button></div>`};
function topBar(){return `<header class="top"><div class="wrap larga"><a class="voltar-cf" href="/code-fauna/" aria-label="${t('voltarCf')}" title="${t('voltarCf')}"><span aria-hidden="true">‹</span><span class="voltar-tx" aria-hidden="true">Code Fauna</span></a><a class="brand" href="./" aria-label="Silk.web">${logo()}<span>Silk<b>.web</b></span></a><span class="stat" title="${t('xp')}">${I.fio}${S.xp} XP</span>${S.meta||semana()?`<span class="stat" title="${diasTx()}">${I.dia}${diasCurto()}</span>`:''}<button class="icbtn" data-act="som" aria-label="${t('som')}" aria-pressed="${algumSom()}">${algumSom()?I.som:I.mudo}</button>${langSel()}${podeEntrar()?`<button class="link entrar" data-act="convite">${t('entrarCurto')}</button>`:''}${U&&U.user_metadata&&U.user_metadata.avatar_url?`<img class="ava" src="${esc(U.user_metadata.avatar_url)}" alt="${esc(nomeU())}" title="${esc(nomeU())}">`:''}</div></header>`}
const nodeDz=(d,lib,u,proj,i)=>{const st=dzStatus(d),tf=proj==='transf',ms=proj==='missao';return `<li class="item dz${st===true?' feito':st?' apoio':''}${lib?'':' trava'}"><button class="node" data-act="${ms?'missao':tf?'transferencia':proj?'projeto':'desafio'}" data-u="${u}"${ms?` data-i="${i}"`:''} aria-label="${ms?t('missao')+': ':tf?t('transf')+': ':proj?'':t('desafio')+': '}${esc(tr(d.titulo))}${st===true?' · '+t('dzSozinho'):st?' · '+t('seloApoio'):''}">${SilkCidade.casa(ms?6:tf||proj?9:5,!!st)}<span class="marca">${st?I.check:lib?I.bloco:I.lock}</span></button><span class="lbl"><small>${ms?t('missao'):tf?t('transf'):proj?t('projeto'):t('desafio')}</small>${esc(tr(d.titulo))}</span></li>`};
const nodeLicao=(l,prox,rua)=>{const done=S.done[l.id],aberta=licaoAberta(l),cur=!!prox&&prox.g===l.g;return `<li class="item${done?' feito':''}${aberta?'':' trava'}${cur?' atual':''}"${rua?` data-rua="${l.g}"`:''}>${rua&&cur?`<span class="marco-anda"><span class="anda-corpo">${guia('silk')}</span></span>`:''}<button class="node" data-act="open" data-g="${l.g}" aria-label="${esc(tr(l.t))}${done?' · '+t('metaOk'):''}">${SilkCidade.casa(casaDe(l),!!(done||cur))}<span class="marca">${done?I.check:aberta?I.play:I.lock}</span></button><span class="lbl">${esc(tr(l.t))}${rua?`<small>${done?t('ruaFeita'):cur?t('ruaAgora'):t('ruaDepois')}</small>`:''}</span></li>`};
// A rua de agora: o bairro da próxima lição, logo abaixo da cidade.
function ruaDeAgora(prox){if(!prox)return '';const u=prox.u,m=MUNDOS[prox.w];return `<section class="agora" aria-labelledby="agoraT"><h2 id="agoraT">${t('ruaT').replace('{m}',esc(tr(m.t)))}</h2><p class="small">${t('bairro')} ${m.us.indexOf(u)+1} ${t('de')} ${m.us.length} · ${t('ruaTx').replace('{b}',esc(tr(u.t)))}</p><ol class="itens">${u.ls.map(l=>nodeLicao(l,prox,true)).join('')}${u.desafio?nodeDz(u.desafio,u.ls.every(l=>S.done[l.id]),u.ui,false):''}</ol></section>`}
function faltaPouco(l){const u=l.u,fu=u.ls.filter(x=>!S.done[x.id]).length,m=MUNDOS[l.w],fm=m.ls.filter(x=>!S.done[x.id]).length;
  return u.desafio&&fu<fm?(fu===1?t('faltaDz1'):t('faltamDz').replace('{n}',fu)):(fm===1?t('faltaMundo1'):t('faltamMundo').replace('{n}',fm)).replace('{m}',esc(tr(m.t)))}
function renderMap(){
  const prox=proxima(),n=feitas(),nm=MUNDOS.filter(m=>mundoFeito(m.w)).length,prog=MUNDOS.map(progMundo),selos=MUNDOS.map(seloOk),wAtual=prox?prox.w:-1;
  const lv=nivel(S.xp),lo=LV[lv],hi=LV[lv+1],pct=hi?(S.xp-lo)/(hi-lo)*100:100,dv=n?devidas().length:0,ct=certTipo(),gAtual=prox?MUNDOS[prox.w].guia:'silk';
  let h=topBar()+`<main class="mapa">${SilkCidade.simbolos()}<h1 class="sr">Silk.web · ${t('cidade')}</h1><section class="palco"><div class="palco-dentro"><figure class="loom-fig">${loomSvg(prog,selos,wAtual,true)}<figcaption><b>${t('cidade')}</b> · ${t('cidadeTx').replace('{n}',nm)}</figcaption></figure>
  <div class="card painel">${mostraVolta()?`<div class="fala volta">${guia(gAtual,'','pula')}<div class="balao"><h2 class="volta-t">${t('voltaT')}</h2><p>${t('voltaTx').replace('{n}',diasFora())}</p><div class="btns esq"><button class="btn" data-act="aquecer">${I.estrela}${t('aquecer')}</button><button class="btn alt" data-act="pular-aquece">${t('pularAquece')}</button></div></div></div>`:`<div class="fala">${guia(gAtual)}<div class="balao"><small>${prox?esc(tr(MUNDOS[prox.w].t))+' · '+esc(tr(prox.u.t))+' · '+t('minutos').replace('{n}',minutos(prox)):t('cidade')}</small><p>${prox?esc(tr(prox.t)):t('tudoFeito')}</p>${prox?`<p class="small falta">${faltaPouco(prox)}</p>`:''}</div></div>
  ${prox?`<button class="btn grande" data-act="open" data-g="${prox.g}">${I.play}${n?t('continuar'):t('comecar')}</button>`:''}`}
  <div class="lvl"><b>${t('nivel')} ${lv+1}</b><span>${esc(LVN[S.lang][lv])}</span></div><div class="meter" role="progressbar" aria-label="XP" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(pct)}"><i style="width:${pct}%"></i></div><p class="small">${hi?`${S.xp}/${hi} XP`:`${S.xp} XP`} · ${n}/${ALL.length} ${t('licoes')} · ${S.meta||semana()?diasTx()+' · ':''}<button class="link" data-act="abre-meta">${S.meta?`${t('metaLinha').replace('{n}',S.meta)} (${t('mudar')})`:t('definirMeta')}</button></p>
  <div class="acoes">${n?`<button class="btn alt mini" data-act="treinar">${I.estrela}${t('revisar')}${dv?` · ${t('revisarTx').replace('{n}',dv)}`:''}</button>`:''}${!S.nivelFeito&&n<ALL.length?`<button class="btn alt mini" data-act="nivel" title="${t('diagTx')}">${t('diagnostico')}</button>`:''}<button class="btn alt mini" data-act="caderno">${I.livro}${t('caderno')}</button><button class="btn alt mini" data-act="oficina">${I.pincel}${t('oficina')}</button><button class="btn alt mini" data-act="colecao">${t('colecao')} · ${selos.filter(Boolean).length}/10</button>${ct?`<button class="btn mini" data-act="cert" data-v="${ct}">${ct==='html'?t('certHtml'):t('cert')}</button>`:''}</div></div></div></section><div class="wrap larga mapa-corpo">${ruaDeAgora(prox)}
  <section class="mundos" aria-labelledby="mundosT"><h2 id="mundosT">${t('todosMundos')}</h2>`;
  MUNDOS.forEach(m=>{const w=m.w,ab=mundoAberto(w),feito=mundoFeito(w),open=!!ABERTO[w],nf=m.ls.filter(l=>S.done[l.id]).length,sl=temSelo(m);
    h+=`<details class="mundo${ab?'':' trava'}${feito?' feito':''}" id="m${w}" data-w="${w}" style="--m:${m.c}"${open?' open':''}><summary><span class="num">${String(w+1).padStart(2,'0')}</span><span class="tit"><b>${esc(tr(m.t))}</b><small>${esc(tr(m.comp))} · ${nf}/${m.ls.length} ${t('licoes')}</small><span class="barra"><i style="width:${Math.round(progMundo(m)*100)}%"></i></span></span>${sl?`<span class="selo" title="${t('seloOk')}">${I.selo}<span class="sr">${t('seloOk')}</span></span>`:''}${ab?'':`<span class="cad" title="${t('travado')}">${I.lock}<span class="sr">${t('travado')}</span></span>`}</summary>
    <div class="mcorpo"><div class="fala">${guia(m.guia)}<div class="balao"><small>${GUIAS[m.guia]} · ${t('narrativa')}</small><p>${esc(tr(m.ab))}</p></div></div>${ab?'':`<p class="aviso">${I.lock}${t('travado')}</p>`}
    <p class="small"><b>${t('resultado')}:</b> ${esc(tr(m.res))} · <b>${t('selo')}:</b> ${sl?t('seloOk'):t('seloFalta')} <span class="dica" title="${t('seloTx')}">(?)</span></p>`;
    m.us.forEach(u=>{const lib=u.ls.every(l=>S.done[l.id]);h+=`<div class="bairro"><h3><small>${t('bairro')}</small>${esc(tr(u.t))}</h3><ol class="itens">`;
      u.ls.forEach(l=>{h+=nodeLicao(l,prox)});
      if(u.desafio)h+=nodeDz(u.desafio,lib,u.ui,false);h+='</ol></div>'});
    m.ms.forEach((d,i)=>{h+=`<div class="bairro"><h3><small>${t('missao')}</small>${esc(tr(d.titulo))}</h3><ol class="itens">${nodeDz(d,mundoFeito(w),w,'missao',i)}</ol></div>`});
    if(m.tr&&m.tr!==m.projeto)h+=`<div class="bairro"><h3><small>${t('transf')}</small>${esc(tr(m.tr.titulo))}</h3><ol class="itens">${nodeDz(m.tr,transfAberta(m),w,'transf')}</ol></div>`;
    if(m.projeto)h+=`<div class="bairro"><h3><small>${t('projeto')}</small>${esc(tr(m.projeto.titulo))}</h3><ol class="itens">${nodeDz(m.projeto,mundoFeito(w),w,true)}</ol></div>`;
    if(nf)h+=`<button class="btn alt mini" data-act="reforcar" data-w="${w}">${I.estrela}${t('reforcar')}</button>`;
    h+='</div></details>'});
  h+=`</section><div class="foot"><span>${U?`${sairAssim?t('sairFalha'):t('nuvem')} (${esc(nomeU())}) · <button class="link" data-act="sair">${sairAssim?t('sairManter'):t('logout')}</button>`:t('salvo')+(podeEntrar()?` · <button class="link" data-act="convite">${t('salvarNuvem')}</button>`:'')}</span><button class="link" data-act="reset">${resetArm?t('resetQ'):U?t('resetConta'):t('reset')}</button></div>
  <nav class="foot2" aria-label="${t('creditos')}">${U?`<button class="link" data-act="baixar">${t('baixar')}</button><button class="link" data-act="apagar">${t('apagar')}</button>`:''}${usaNuvem?`<span>${t('metricas')}: ${lsGet(KM)==='0'?t('desligadas'):t('ligadas')} · <button class="link" data-act="metricas">${lsGet(KM)==='0'?t('ligar'):t('desligar')}</button></span>`:''}<span>${tr(L('Sons do jogo','Game sounds'))}: <button class="link" data-act="sons" aria-pressed="${SOM}">${SOM?LIG():DESL()}</button></span><span>${tr(L('Som do bicho','Animal sounds'))}: <button class="link" data-act="som-bicho" aria-pressed="${VOZ.ligada()}">${VOZ.ligada()?LIG():DESL()}</button></span><span>${t('texto')}: <button class="link" data-act="fonte" aria-pressed="${lsGet(KF)==='1'}">${lsGet(KF)==='1'?t('maior'):t('normal')}</button></span><span>${t('movimento')}: <button class="link" data-act="movimento" aria-pressed="${lsGet(KMOV)==='1'}">${lsGet(KMOV)==='1'?t('movCalmo'):t('movNormal')}</button></span><a href="privacidade.html${S.lang==='en'?'#en':''}">${t('privacidade')}</a><a href="termos.html${S.lang==='en'?'#en':''}">${t('termos')}</a><a href="creditos.html${S.lang==='en'?'#en':''}">${t('creditos')}</a><a href="numeros.html">${t('numeros')}</a><a href="/code-fauna/">Code Fauna</a><a href="/coral-py/">${t('pyLink')} ↗</a><a href="https://github.com/YUCAVALCANTE/silk-web">GitHub</a></nav></div></main>`;
  app.innerHTML=h;
  // a Silk vai pela rua, da casa em que a pessoa estava até a de agora
  if(prox)andarNoMapa(app.querySelector('.marco-anda'),[...app.querySelectorAll('[data-rua]')].map(el=>({id:el.dataset.rua,el})),String(prox.g))}
// Caderno de conceitos: os cartões das lições já concluídas, mundo por mundo.
function renderCaderno(){let h=topBar()+`<main class="wrap"><div class="cabeca"><button class="btn alt mini" data-act="fecha-caderno">${I.x}${t('voltar')}</button></div><h1>${t('caderno')}</h1><p>${t('cadernoTx')}</p>`;let algum=false;
  MUNDOS.forEach(m=>{const ls=m.ls.filter(l=>S.done[l.id]);if(!ls.length)return;algum=true;h+=`<section class="card cad-mundo" style="--m:${m.c}"><h2><span class="num">${String(m.w+1).padStart(2,'0')}</span>${esc(tr(m.t))}</h2>`;
    ls.forEach(l=>{h+=`<details class="cad-licao"><summary>${esc(tr(l.u.t))} · ${esc(tr(l.t))}</summary>${cardsOf(l).map(c=>`${c.h?`<h3>${esc(tr(c.h))}</h3>`:''}<p>${esc(tr(c.tx))}</p>${codeBlock(c.code)}`).join('')}</details>`});h+='</section>'});
  if(!algum)h+=`<div class="fala">${guia('silk','hmm')}<div class="balao"><p>${t('cadernoVazio')}</p></div></div>`;
  app.innerHTML=h+'</main>'}
const caixaConceito=()=>{const u=UNITS[CONC];return `<div class="modal" role="dialog" aria-modal="true" aria-labelledby="coT"><div class="mbox larga"><div class="fala">${guia(MUNDOS[u.w].guia)}<h3 id="coT">${t('bairro')}: ${esc(tr(u.t))}</h3></div>${u.ls.map(l=>cardsOf(l).map(c=>`${c.h?`<h4>${esc(tr(c.h))}</h4>`:''}<p>${esc(tr(c.tx))}</p>${codeBlock(c.code)}`).join('')).join('')}<button class="btn" data-act="fecha-conceito">${t('entendi')}</button></div></div>`};
const caixaColecao=()=>`<div class="modal" role="dialog" aria-modal="true" aria-labelledby="clT"><div class="mbox"><div class="fala">${guia('silk')}<h3 id="clT">${t('colecao')}</h3></div><p>${t('colecaoTx')}</p><ul class="colecao">${DECO.map((d,k)=>{const tem=seloOk(MUNDOS[k]),on=tem&&!(S.decoOff||{})[d.id];return `<li class="${tem?'':'trava'}"><svg viewBox="-16 -32 32 40" aria-hidden="true">${decoSvg(d.id,0,d.id==='pipa'?-8:0)}</svg><span><b>${esc(tr(d.t))}</b><small>${tem?esc(tr(MUNDOS[k].t)):t('colecaoLock').replace('{n}',k+1)}</small></span>${tem?`<button class="link" data-act="deco" data-v="${d.id}" aria-pressed="${on}">${t('mostrar')}: ${on?t('ligadas'):t('desligadas')}</button>`:I.lock}</li>`}).join('')}</ul><button class="btn" data-act="fecha-colecao">${t('fechar')}</button></div></div>`;

// Revisão espaçada (caixas de Leitner): cada acerto empurra a pergunta para mais longe; um erro a traz de volta.
const INTERV=[0,1,3,7,16,35],NIVEL_MUNDOS=9;
function registrar(q,ok){if(!q||!q.id)return;const r=S.rev[q.id]||{b:0,t:0,e:0};if(ok)r.b=Math.min(r.b+1,INTERV.length-1);else{r.b=0;r.e=(r.e||0)+1}r.t=diaN();S.rev[q.id]=r}
const vistas=w=>ALL.filter(l=>S.done[l.id]&&(w===undefined||l.w===w)).flatMap(l=>l.qs);
const devidas=()=>{const h=diaN();return vistas().filter(q=>S.rev[q.id]&&h-S.rev[q.id].t>=INTERV[S.rev[q.id].b])};
function iniciar(l,modo,w){R={l,modo,w,q:l.qs.map(q=>({q})),total:l.qs.length,n:0,wrong:0,res:{},primeira:{}};prep();render();window.scrollTo(0,0)}
function startTreino(w){let qs;
  if(w!==undefined){const vs=vistas(w);qs=vs.filter(q=>S.rev[q.id]&&S.rev[q.id].e).sort((a,b)=>(S.rev[b.id].e||0)-(S.rev[a.id].e||0)).slice(0,6);qs=qs.concat(shuffle(vs.filter(q=>!qs.includes(q))).slice(0,8-qs.length))}
  else{const dv=devidas().sort((a,b)=>S.rev[a.id].b-S.rev[b.id].b||S.rev[a.id].t-S.rev[b.id].t);qs=dv.slice(0,10);if(qs.length<6)qs=qs.concat(shuffle(vistas().filter(q=>!qs.includes(q))).slice(0,6-qs.length))}
  if(qs.length)iniciar({id:'__treino',t:w!==undefined?MUNDOS[w].t:L('Revisão','Review'),cards:[],qs:shuffle(qs)},'treino',w)}
function startNivel(){const qs=[];MUNDOS.slice(0,NIVEL_MUNDOS).forEach(m=>qs.push(...shuffle(m.ls.flatMap(l=>l.qs).filter(q=>q.k==='mc'||q.k==='tx')).slice(0,2)));
  iniciar({id:'__nivel',t:L('Diagnóstico','Placement'),cards:[],qs},'nivel')}
const repetir=()=>R.modo==='treino'?startTreino(R.w):R.modo==='nivel'?startNivel():startLesson(R.l.g);
// Uma lição: a abertura do mundo (na primeira vez), os cartões de ideia e as perguntas. Sem vidas: um erro só faz a pergunta voltar no fim.
function startLesson(g){const l=ALL[g],m=MUNDOS[l.w],abre=m.ls[0]===l&&!S.done[l.id];ev('licao_inicio',{licao:l.id});
  // A história do mundo abre o primeiro cartão, em vez de ocupar uma tela só dela.
  const intro=cardsOf(l).map((_,c)=>({intro:1,c,abre:abre&&!c})),qs=l.qs.map(q=>({q}));
  // A primeira pergunta chega em até dois cliques: a que os dois primeiros cartões respondem melhor.
  const k=intro.length>2?perguntaCedo(l):-1,fila=k<0?intro.concat(qs):intro.slice(0,2).concat(qs.splice(k,1),intro.slice(2),qs);
  R={modo:'licao',l,q:fila,total:fila.length,n:0,wrong:0,primeira:{}};prep();render();window.scrollTo(0,0)}
function prep(){const it=R.q[0];Object.assign(R,{sel:null,txt:'',built:[],phase:'ask',ok:null,pista:0,elim:[],visto:false});if(it&&it.q){if(it.q.k==='mc')R.ord=shuffle(it.q.opts.map((_,i)=>i));if(it.q.k==='bd')R.bank=shuffle(it.q.ans.concat(it.q.extra));if(it.q.k==='gap')R.bank=shuffle(it.q.gaps.concat(it.q.extra))}}
function canCheck(){const q=R.q[0].q;if(!q)return true;return q.k==='mc'?R.sel!==null:q.k==='tx'?R.txt.trim()!=='':q.k==='gap'?R.built.length===q.gaps.length:R.built.length>0}
function answerText(q){return q.k==='mc'?(Array.isArray(q.opts[q.a])?tr(q.opts[q.a]):q.opts[q.a]):q.k==='tx'?q.ans:q.k==='gap'?q.gaps.join(' · '):q.ans.join(' ')}
function check(){const q=R.q[0].q;let ok;if(q.k==='mc')ok=R.sel===q.a;else if(q.k==='tx')ok=norm(R.txt)===norm(q.ans);else if(q.k==='gap')ok=R.built.map(i=>R.bank[i]).join('\u0001')===q.gaps.join('\u0001');else ok=R.built.map(i=>R.bank[i]).join(' ')===q.ans.join(' ');R.phase='fb';R.ok=ok;R.praise=t('certo')[Math.floor(Math.random()*4)];
  if(R.primeira[q.id]===undefined)R.primeira[q.id]=ok;
  registrar(q,ok);ev('resposta',{exercicio:q.id,acertou:ok});if(R.modo==='nivel')(R.res[QM[q.id]]=R.res[QM[q.id]]||[]).push(ok);
  if(!ok){R.wrong++;R.seguidos=(R.seguidos||0)+1}else R.seguidos=0;R.avisa=!ok&&R.seguidos>=2&&!R.avisou&&R.modo!=='nivel';if(R.avisa)R.avisou=true;sfx(ok?'ok':'bad');render()}
// Pistas graduais: 1 lembra o objetivo, 2 mostra o conceito, 3 dá um empurrão concreto (tira opções, mostra o começo ou põe o primeiro bloco).
function darPista(){const q=R.q[0].q;if(!q||R.pista>=3)return;R.pista++;
  if(R.pista===3){if(q.k==='mc'){const errs=shuffle(R.ord.filter(i=>i!==q.a));R.elim=errs.slice(0,Math.max(1,Math.floor(errs.length/2)));if(R.elim.includes(R.sel))R.sel=null}
    else if(q.k==='gap'){const i=R.bank.findIndex((b,k)=>b===q.gaps[0]&&!R.built.includes(k));R.built=[i]}
    else if(q.k==='bd'){const i=R.bank.findIndex(b=>b===q.ans[0]);R.built=[i]}}
  render();const p=document.getElementById('pista');if(p)p.focus()}
function pistaHtml(q){if(!R.pista)return '';let h=`<div class="pista" id="pista" tabindex="-1" role="status"><b>${t('pistaN').replace('{n}',R.pista)}</b>`;
  const p1=q.k==='mc'?t('p1mc'):q.k==='tx'?(q.code?t('p1tx'):t('p1tx2')):q.k==='gap'?t('p1gap'):t('p1bd');
  h+=`<p><small>${t('pistaObj')}</small>${esc(tr(q.p))} ${p1}</p>`;
  if(R.pista>=2){const x=cardAjuda(QL[q.id]||R.l,q);h+=`<p><small>${t('pistaConc')}</small>${esc(tr(x.tx))}</p>${codeBlock(x.code)}`}
  if(R.pista>=3){const a=String(answerText(q));h+=`<p><small>${t('pistaEx')}</small>${q.k==='mc'?t('eliminei'):q.k==='tx'?`${t('comeca')} <code>${esc(a.slice(0,Math.max(1,Math.ceil(a.length/3))))}…</code>`:t('coloquei')}</p>`}
  return h+'</div>'}
function next(){const it=R.q[0];
  if(!it.q||R.ok||R.modo==='nivel'){R.q.shift();R.n++}else R.q.push(R.q.shift());
  if(!R.q.length){finish();return}prep();render();window.scrollTo(0,0)}
function finish(){const lv0=nivel(S.xp),nq=R.l.qs.length,prim=Object.values(R.primeira).filter(Boolean).length;let gain,pulou=null,bairro=null;
  if(R.modo==='nivel'){let k=0;MUNDOS.slice(0,NIVEL_MUNDOS).forEach(m=>{const r=R.res[m.w]||[];if(r.length&&r.every(Boolean)){k++;m.ls.forEach(l=>{S.done[l.id]=true})}});S.nivelFeito=true;pulou=k;gain=0;ev('nivel',{detalhe:String(k)})}
  else if(R.modo==='treino'){gain=5;ev('treino',{acertou:!R.wrong})}
  else{const first=!S.done[R.l.id];gain=first?10:5;S.done[R.l.id]=true;ev('licao_fim',{licao:R.l.id,acertou:!R.wrong});if(first&&R.l.u.ls.every(x=>S.done[x.id]))bairro=R.l.u}
  const sem0=semana();S.xp+=gain;marcarDia();save();const metaOk=!!S.meta&&sem0<S.meta&&semana()>=S.meta;
  const lv1=nivel(S.xp);R.end={gain,pulou,acc:nq?Math.round(100*prim/nq):100,up:lv1>lv0?lv1:null,conv:hojeConvida(),reforco:R.modo==='licao'&&R.wrong>=3,bairro,metaOk,pedeMeta:R.modo==='licao'&&!S.meta&&lsGet(KMETA)!=='1'};render();festa();sfx(R.end.up!==null?'up':'win');const fim=R.end;setTimeout(()=>{if(R&&R.end===fim)VOZ.falar()},2200)}
// Comemoração com fios coloridos caindo; some com "movimento reduzido".
function festa(){if(calmo())return;const c=document.createElement('div');c.className='festa';const cols=['#63508D','#83B6BA','#E6AC83','#A3B899','#B9ADD7'];
  c.innerHTML=Array.from({length:30},(_,i)=>`<i style="left:${Math.random()*100}%;background:${cols[i%5]};animation-delay:${Math.random()*.6}s;animation-duration:${1.8+Math.random()}s"></i>`).join('');document.body.appendChild(c);setTimeout(()=>c.remove(),3400)}
const cabeca=(meio,dir,acao)=>`<header class="mbar"><div class="wrap larga"><button class="xbtn" data-act="${acao}" aria-label="${t('sair')}">${I.x}</button><h1 class="trilha">Silk.web <span aria-hidden="true">/</span> ${meio}</h1><span class="pos">${dir}</span></div></header>`;
// A rua no pé das lições: a casa de agora vai sendo pintada a cada acerto; as vizinhas mostram as lições de antes e de depois.
function ruaSvg(g,mood){const nq=R.l.qs.length,falta=R.q.filter(x=>x.q).length-(R.phase==='fb'&&R.ok?1:0),tinta=R.end?1:nq?1-falta/nq:0,c=R.l.g===undefined?-1:R.l.g;
  const viz=[-4,-3,-2,-1,1,2,3,4].map(d=>{const l=ALL[(Math.max(c,0)+d+ALL.length)%ALL.length];return {w:casaDe(l),on:!!S.done[l.id]}});
  return `<div class="rua" aria-hidden="true">${SilkCidade.rua(tinta,viz)}${mood===null?'':`<div class="rua-guia${g==='silk'?' no-fio':''}">${guia(g,mood)}</div>`}</div>`}
// A barra de baixo é fixa: reserva o espaço dela para a rua e o texto nunca ficarem escondidos.
function ajustarBarra(){const b=document.querySelector('.licao .bar'),r=document.querySelector('.licao .rua');if(!b||!r)return;const h=b.offsetHeight;if(R&&R.phase==='ask')R.barra=h;b.parentElement.style.paddingBottom=Math.max((R&&R.barra)||h,h-r.offsetHeight)+'px'}
addEventListener('resize',ajustarBarra);
// A história do mundo: a primeira frase à vista, o resto para quem quiser abrir.
function historia(m){const ab=tr(m.ab),um=(/^.+?[.!?](?=\s)/.exec(ab)||[ab])[0],resto=ab.slice(um.length).trim();
  return `<div class="historia"><p><b>${t('mundo')} ${m.w+1} · ${esc(tr(m.t))}.</b> ${esc(um)}</p>${resto?`<details><summary>${tr(L('Ler a história','Read the story'))}</summary><p>${esc(resto)}</p><p class="small"><b>${t('competencia')}:</b> ${esc(tr(m.comp))} · <b>${t('resultado')}:</b> ${esc(tr(m.res))}</p></details>`:''}</div>`}
function renderLesson(){
  const m=R.l.w!==undefined?MUNDOS[R.l.w]:R.w!==undefined?MUNDOS[R.w]:null,g=m?m.guia:'silk',nome=R.modo==='licao'?esc(tr(m.t)):esc(tr(R.l.t));
  const head=cabeca(nome,`${t('missao')} ${Math.min(R.n+1,R.total)}/${R.total}`,'quit')+`<div class="track" aria-hidden="true"><i style="width:${R.n/R.total*100}%"></i></div>`;
  if(R.end){app.innerHTML=`<div class="tela licao">${cabeca(nome,'','home')}<main class="wrap center">${guia(g,'','pula grande')}<h2>${R.aquece?t('fimAquece'):R.modo==='treino'?t('fimTreino'):R.modo==='nivel'?(R.end.pulou?t('diagFim').replace('{n}',R.end.pulou):t('diagZero')):R.end.bairro?t('bairroOk').replace('{b}',esc(tr(R.end.bairro.t))):t('fim')}</h2>${R.end.up!==null?`<div class="lvup"><small>${t('nivelUp')}</small><b>${t('nivel')} ${R.end.up+1} · ${esc(LVN[S.lang][R.end.up])}</b></div>`:''}<p>${R.aquece?t('fimAqueceTx'):R.modo==='treino'?t('fimTreinoTx'):R.modo==='nivel'?'':R.end.bairro&&R.end.bairro.desafio?t('bairroOkTx'):t('fimTx')}</p>${R.end.metaOk?`<p class="meta-ok"><b>${I.dia}${t('metaCumprida')}</b></p>`:''}<div class="tiles"><div class="tile"><b>${I.fio}+${R.end.gain}</b><span>${t('xp')}</span></div><div class="tile"><b>${R.end.acc}%</b><span>${t('acertos')}</span></div><div class="tile"><b>${I.dia}${S.meta?`${semana()}/${S.meta}`:semana()}</b><span>${t('dias')}</span></div></div>${R.end.reforco?`<div class="fala">${guia(g,'hmm')}<div class="balao"><p>${t('reforcoTx')}</p><button class="btn alt mini" data-act="reforcar" data-w="${R.l.w}">${I.estrela}${t('reforcar')}</button></div></div>`:''}${R.end.pedeMeta?`<section class="card meta-card" aria-labelledby="mtF"><div class="fala">${guia('silk')}<h3 id="mtF">${t('metaT')}</h3></div>${blocoMeta()}</section>`:''}<div class="btns">${R.aquece&&proxima()?`<button class="btn" data-act="open" data-g="${proxima().g}" autofocus>${I.play}${t('continuarL').replace('{l}',esc(tr(proxima().t)))}</button>`:R.modo==='licao'&&proxima()?`<button class="btn" data-act="open" data-g="${proxima().g}" autofocus>${I.play}${t('proxima')}</button><button class="btn alt" data-act="home">${t('voltar')}</button>`:`<button class="btn" data-act="home" autofocus>${t('continuar')}</button>`}</div>${R.end.conv?caixaConvite(false):''}</main>${ruaSvg(g,null)}</div>`;return}
  const it=R.q[0];let body='',main='',diz='',links='';
  if(it.intro){const cs=cardsOf(R.l),x=cs[it.c];body=`${it.abre?historia(m):''}<span class="kicker">${I.lampada}${t('novaIdeia')}${cs.length>1?` · ${it.c+1}/${cs.length}`:''}</span><h2>${esc(tr(R.l.t))}</h2>${x.h?`<h3 class="ch">${esc(tr(x.h))}</h3>`:''}<div class="fala">${guia(g)}<div class="balao"><p>${esc(tr(x.tx))}</p></div></div>${codeBlock(x.code)}${x.previa?previaHtml(x.previa,!R.visto&&!S.done[R.l.id]):''}`;main=`<button class="btn" data-act="main">${t('entendi')}</button>`}
  else{const q=it.q,fb=R.phase==='fb';body=`${R.modo!=='licao'&&QL[q.id]?`<span class="kicker">${esc(tr(MUNDOS[QL[q.id].w].t))} · ${esc(tr(QL[q.id].t))}</span>`:''}<h2>${esc(tr(q.p))}</h2>${q.k==='gap'?'':codeBlock(q.code)}`;
    if(q.k==='gap'){const ps=q.code.split('___'),lg=lingua(q.code.replace(/___/g,'x'));body+=`<pre class="code" data-lg="${lg}"><code>${ps.map((pt,i)=>hl(pt,lg)+(i<ps.length-1?(R.built[i]!==undefined?`<button class="slot cheio" data-act="unb" data-i="${i}" ${fb?'disabled':''}>${esc(R.bank[R.built[i]])}</button>`:`<span class="slot">___</span>`):'')).join('')}</code></pre><p class="hint">${t('toqueLacuna')}</p><div class="bank">${R.bank.map((tk,i)=>{const used=R.built.includes(i);return `<button class="chip${used?' used':''}" data-act="bank" data-i="${i}" ${used||fb?'disabled':''}>${esc(tk)}</button>`}).join('')}</div>`}
    if(q.k==='mc')body+=`<div class="opts">${R.ord.map((oi,n)=>{let cls='';const fora=R.elim.includes(oi);if(fb){if(oi===q.a)cls=' right';else if(oi===R.sel)cls=' wrong'}else if(oi===R.sel)cls=' sel';if(fora&&!fb)cls+=' fora';return `<button class="opt${cls}" data-act="opt" data-i="${oi}" ${fb||fora?'disabled':''}><span class="k">${n+1}</span>${optHtml(q.opts[oi])}${fb&&oi===q.a?`<span class="sr"> (${t('respCerta')})</span>`:''}</button>`}).join('')}</div>`;
    if(q.k==='tx'){const ml=String(q.ans).includes('\n');body+=`<label class="sr" for="ans">${t('digite')}</label><input class="field" id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${ml?t('digiteLinhas'):t('digite')}" value="${esc(R.txt)}" ${fb?'disabled':''}>${ml?`<p class="small">${t('digiteLinhasTx')}</p>`:''}`}
    if(q.k==='bd')body+=`<p class="hint">${t('toque')}</p><div class="line">${R.built.map((bi,n)=>`<button class="chip" data-act="unb" data-i="${n}" ${fb?'disabled':''}>${esc(R.bank[bi])}</button>`).join('')}</div><div class="bank">${R.bank.map((tk,i)=>{const used=R.built.includes(i);return `<button class="chip${used?' used':''}" data-act="bank" data-i="${i}" ${used||fb?'disabled':''}>${esc(tk)}</button>`}).join('')}</div>`;
    if(!fb)body+=pistaHtml(q);
    if(fb){diz=`<div class="fala fb ${R.ok?'ok':'nao'}" role="status">${guia(g,R.ok?'':'hmm',R.ok?'pula':'')}<div class="balao"><h3>${R.ok?I.check+R.praise:t('quase')}</h3>${R.ok?'':`<p>${t('respCerta')} <code>${esc(answerText(q))}</code></p>`}<p>${R.ok?'':`<b>${t('porque')}</b> `}${esc(tr(q.ex))}</p>${!R.ok&&R.modo!=='nivel'?`<p class="small">${t('voltaDepois')}</p>`:''}${R.avisa?`<p class="small"><b>${t('erroNormal')}</b></p>`:''}</div></div>`;main=`<button class="btn" data-act="main">${t('continuar')}</button>`}
    else{main=`<button class="btn" data-act="main" id="go" ${canCheck()?'':'disabled'}>${t('verificar')}</button>`;if(R.modo!=='nivel')links=`<button class="link" data-act="pista" ${R.pista>=3?'disabled':''}>${I.lampada}${t('pista')} (${R.pista}/3)</button>${R.modo==='licao'?`<button class="link" data-act="conceito" data-u="${R.l.ui}">${I.livro}${t('revisarConceito')}</button>`:''}`}}
  app.innerHTML=`<div class="tela licao">${head}<main class="wrap lbody">${body}</main>${ruaSvg(g,it.q&&R.phase!=='fb'?'':null)}<div class="bar"><div class="wrap">${diz}<div class="barra-acoes">${links?`<div class="links">${links}</div>`:''}${main}</div></div></div>${CONC!==null?caixaConceito():''}</div>`;
  // o guia dá um oi para quem fica parado na lição
  gestoDeEspera(app.querySelector('.rua-guia .guia')||app.querySelector('.lbody .guia'),tr(L('Oi!','Hi!')));
  ajustarBarra();const f=document.getElementById('ans');if(f&&!f.disabled&&CONC===null)f.focus()}
function renderBoasVindas(){
  const head=`<header class="top"><div class="wrap larga"><a class="voltar-cf" href="/code-fauna/" aria-label="${t('voltarCf')}" title="${t('voltarCf')}"><span aria-hidden="true">‹</span><span class="voltar-tx" aria-hidden="true">Code Fauna</span></a><a class="brand" href="./" aria-label="Silk.web">${logo()}<span>Silk<b>.web</b></span></a>${langSel()}</div></header>`;
  if(auth==='carregando'){app.innerHTML=head+`<main class="wrap center">${guia('silk','','grande')}<p>${t('carregando')}</p></main>`;return}
  app.innerHTML=head+`<main class="boas"><section class="palco"><div class="palco-dentro"><figure class="loom-fig">${loomSvg([],[],0,false)}</figure><div class="card painel"><h1>Silk.web</h1><p class="lema">${t('welT')}</p><p>${t('welSub')}</p><div class="fala">${guia('silk')}<div class="balao"><p>${t('welSilk')}</p></div></div><div class="btns"><button class="btn grande" data-act="comecar">${I.play}${t('comecar')}</button><button class="btn alt" data-act="nivel">${t('diagnostico')}</button></div><p class="small">${t('diagTx')}</p></div></div></section>
  <div class="wrap larga"><section class="card"><ol class="pills">${MUNDOS.map(m=>`<li style="--m:${m.c}"><span class="num">${String(m.w+1).padStart(2,'0')}</span>${esc(tr(m.t))}<small>${esc(tr(m.comp))}</small></li>`).join('')}</ol><p class="small">${MUNDOS.length} ${t('mundos')} · ${ALL.length} ${t('licoes')} · ${t('semConta')}: ${t('salvo')}</p>${sb?`<p class="small">${t('ouConta')}</p><div class="btns">${botoesLogin()}</div><p class="small">${t('priv')} ${t('legal')}</p>`:''}</section></div></main>`;
  // foca o botão sem rolar a página: no celular, a cidade aparece primeiro
  const c=app.querySelector('[data-act=comecar]');if(c)c.focus({preventScroll:true})}
// Desafios. JavaScript roda num worker (um laço infinito é parado em 3 s, sem travar a página).
// Páginas (HTML e CSS) aparecem numa prévia ao vivo e são conferidas por metas.
// O projeto final e a oficina livre rodam scripts num iframe isolado (sandbox sem allow-same-origin).
let JW=null,jwSeq=0;const jwEsp={};
function jsWorker(){if(!JW){JW=new Worker('js/js-worker.js');JW.onmessage=e=>{const f=jwEsp[e.data.id];if(f)f(e.data)}}return JW}
// Um código que ficou rodando na tela anterior para aqui, para não prender o novo.
function rodarJs(code){const velhos=Object.values(jwEsp);if(velhos.length){JW.terminate();JW=null;velhos.forEach(f=>f({ok:false,out:''}))}
  return new Promise(fim=>{const id=++jwSeq;
  const tm=setTimeout(()=>{delete jwEsp[id];if(JW){JW.terminate();JW=null}fim({ok:false,out:t('tempo')})},3000);
  jwEsp[id]=d=>{clearTimeout(tm);delete jwEsp[id];fim(d)};jsWorker().postMessage({id,code})})}
const normSaida=s=>String(s).replace(/\r/g,'').replace(/[  ]/g,' ').trim().split('\n').map(l=>l.trimEnd()).join('\n');
// Metas de uma página: cada uma olha um seletor (existe, quantos, texto, atributo ou estilo calculado) ou o próprio código.
const normCss=v=>String(v==null?'':v).toLowerCase().replace(/\s+/g,' ').trim();
function corRgb(v){const el=document.createElement('i');el.style.color='';el.style.color=v;if(!el.style.color)return normCss(v);document.body.appendChild(el);const c=getComputedStyle(el).color;el.remove();return c}
function conferirMeta(raiz,m,src){const r=conferir1(raiz,m,src);return m.nao?!r:r}
function conferir1(raiz,m,src){
  if(m.comentario!==undefined){const cs=(src||'').match(/<!--[\s\S]*?-->/g)||[];return cs.some(c=>normCss(c).includes(normCss(m.comentario)))}
  if(m.fonte!==undefined){const s=String(src||'').replace(/<!--[\s\S]*?-->/g,'').replace(/\/\*[\s\S]*?\*\//g,'');return s.toLowerCase().includes(String(m.fonte).toLowerCase())}
  const els=[...raiz.querySelectorAll(m.sel)];
  if(m.conta!==undefined)return els.length>=m.conta;if(!els.length)return !!m.vazioOk;const el=els[0];
  if(m.cheio){const pai=el.parentElement,cp=getComputedStyle(pai),w=pai.clientWidth-parseFloat(cp.paddingLeft)-parseFloat(cp.paddingRight);return el.getBoundingClientRect().width>=w-1}
  if(m.colunas)return getComputedStyle(el).gridTemplateColumns.trim().split(/\s+/).length===m.colunas;
  if(m.base!==undefined)return els.every(e=>Math.abs((+e.getAttribute('y')||0)+(+e.getAttribute('height')||0)-m.base)<0.5);
  if(m.rotulado)return els.every(e=>(e.id&&raiz.querySelector('label[for="'+CSS.escape(e.id)+'"]'))||e.closest('label'));
  if(m.texto!==undefined)return els.some(e=>normCss(e.textContent).includes(normCss(m.texto)));
  if(m.attr)return Object.entries(m.attr).every(([k,v])=>els.some(e=>e.hasAttribute(k)&&(v===true||normCss(e.getAttribute(k)).includes(normCss(v)))));
  if(m.css){const um=e=>{const cs=getComputedStyle(e);return Object.entries(m.css).every(([k,v])=>{const real=cs.getPropertyValue(k);
    if(/color/.test(k))return normCss(real)===normCss(corRgb(v));if(Array.isArray(v))return v.map(normCss).includes(normCss(real));return normCss(real)===normCss(v)})};return m.algum?els.some(um):um(el)}
  return true}
const temScript=d=>d.tipo==='projeto'||d.tipo==='livre'||d.tipo==='interativo';
const todasMetas=d=>(d.checagens||[]).concat(d.interacoes||[]);
const OFICINA={id:'oficina',tipo:'livre',titulo:L('Oficina livre','Free workshop'),enunciado:L('Teste o que quiser: HTML, CSS e JavaScript. Nada aqui é conferido.','Try anything: HTML, CSS and JavaScript. Nothing here is checked.'),inicial:L('<style>\n  body { font-family: system-ui, sans-serif; }\n  button { padding: 8px 14px; }\n</style>\n<h1>Oficina</h1>\n<button id="b">Clique</button>\n<p id="saida"></p>\n<script>\n  let n = 0;\n  document.getElementById("b").addEventListener("click", () => {\n    n++;\n    document.getElementById("saida").textContent = "Cliques: " + n;\n  });\n</script>\n','<style>\n  body { font-family: system-ui, sans-serif; }\n  button { padding: 8px 14px; }\n</style>\n<h1>Workshop</h1>\n<button id="b">Click</button>\n<p id="out"></p>\n<script>\n  let n = 0;\n  document.getElementById("b").addEventListener("click", () => {\n    n++;\n    document.getElementById("out").textContent = "Clicks: " + n;\n  });\n</script>\n')};
function abrirDz(d,u,w){const ini=d.temas?null:tr(d.inicial)||d.inicial;const tema=d.temas?(lsGet(KR+d.id+'-tema')||d.temas[0].id):null;
  DZ={d,u,w,tema,code:lsGet(KR+d.id)||(d.temas?tr(d.temas.find(x=>x.id===tema).inicial):ini),out:'',status:'',tries:0,sol:false,usouSol:false,running:false,metas:null,pista:0,prev:'',outLinhas:null,selo:null};render();window.scrollTo(0,0)}
function metasPagina(){const el=document.querySelector('.pv[data-checa]');if(!el||!el.shadowRoot||!DZ.d.checagens)return [];return DZ.d.checagens.map(m=>conferirMeta(el.shadowRoot,m,DZ.code))}
const metasTela=()=>{const ms=metasPagina();return DZ.d.interacoes?ms.concat(DZ.metasI||DZ.d.interacoes.map(()=>false)):ms};
function ganhouDesafio(){const d=DZ.d,m=MUNDOS[DZ.w],tinha=temSelo(m),antes=S.desafios[d.id];ev('desafio_ok',{licao:d.id});
  if(!antes)S.xp+=10;if(antes!==true)S.desafios[d.id]=DZ.usouSol?'apoio':true;
  if(!tinha&&temSelo(m)&&!S.selos[m.id]){S.selos[m.id]=true;S.xp+=30;DZ.selo=m.w;DZ.seloEm=performance.now();sfx('up')}else sfx('win');
  marcarDia();save();festa()}
async function acaoRodar(conferir){if(DZ.running)return;const el=document.getElementById('cod');if(el)DZ.code=el.value;
  if(DZ.d.tipo!=='js'){if(DZ.d.tipo==='livre')return;pintarChecagem();DZ.metas=metasPagina();
    if(DZ.d.interacoes){DZ.running=true;DZ.msg=t('testando');render();const eu=DZ,r=await trabalhando(testarInterativo(DZ.d,DZ.code),'.silkdiz .guia');if(DZ!==eu)return;DZ.running=false;DZ.msg='';DZ.metasI=r;pintarChecagem();DZ.metas=metasPagina().concat(r)}
    const falta=DZ.metas.filter(x=>!x).length;DZ.status=falta?'quase':'ok';
    if(falta){DZ.tries++;sfx('bad')}else ganhouDesafio();render();const b=document.querySelector('[data-act=conferir]');if(b)b.focus();return}
  DZ.running=true;DZ.status='';DZ.msg=t('rodando');DZ.out='';render();
  const eu=DZ,r=await trabalhando(rodarJs(DZ.code),'.silkdiz .guia');if(DZ!==eu)return;DZ.running=false;DZ.msg='';DZ.out=r.out.replace(/\n$/,'');
  const esp=normSaida(DZ.d.saida).split('\n'),got=normSaida(r.out).split('\n');DZ.outLinhas=esp.map((x,i)=>r.ok&&got[i]===x);
  if(conferir){const ok=r.ok&&normSaida(r.out)===normSaida(DZ.d.saida);DZ.status=ok?'ok':'quase';
    if(ok)ganhouDesafio();else{DZ.tries++;sfx('bad')}}
  render();const b=document.querySelector(conferir?'[data-act=conferir]':'[data-act=rodar]');if(b)b.focus()}
let pvT=null;
function pintarChecagem(){const el=document.querySelector('.pv[data-checa]');if(el)pintarPrevia(el,DZ.code)}
function srcIframe(code,teste){return '<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head><body>'+code+(teste?TESTE_IFRAME:'')+'</body></html>'}
// A página da pessoa aparece em previa.html, que tem regras de segurança próprias e só roda isolada. Ela avisa que abriu e recebe o código.
const PAGINAS=new WeakMap();
addEventListener('message',e=>{if(!e.data||e.data.silkPrevia!==1)return;const f=[...document.querySelectorAll('iframe[sandbox]')].find(x=>x.contentWindow===e.source);
  if(f&&PAGINAS.has(f)){const pagina=PAGINAS.get(f);PAGINAS.delete(f);e.source.postMessage({silkPagina:pagina},'*')}});
function abrirPrevia(f,pagina){PAGINAS.set(f,pagina);f.src='previa.html'}
// Metas de interação: o código de teste entra no fim da página, num iframe escondido. Cada meta pode clicar em
// seletores e depois confere um atributo ou um texto. As metas rodam em ordem, na mesma página, como uma pessoa faria.
const TESTE_IFRAME='<script>addEventListener("message",function(e){var q=e.data;if(!q||q.silkTeste!==1)return;var n=function(v){return String(v==null?"":v).toLowerCase().replace(/\\s+/g," ").trim()};var r=q.metas.map(function(m){try{(m.clicar||[]).forEach(function(s){var el=document.querySelector(s);if(el)el.click()});var els=[].slice.call(document.querySelectorAll(m.sel)),ok;if(!els.length)ok=false;else if(m.attr)ok=Object.keys(m.attr).every(function(k){var v=m.attr[k];return els.some(function(el){return el.hasAttribute(k)&&(v===true||n(el.getAttribute(k)).indexOf(n(v))>=0)})});else if(m.texto!==undefined)ok=els.some(function(el){return n(el.textContent).indexOf(n(m.texto))>=0});else ok=true;return m.nao?!ok:ok}catch(x){return false}});parent.postMessage({silkTeste:1,id:q.id,r:r},"*")});<\/script>';
let testeSeq=0;
function testarInterativo(d,code){return new Promise(fim=>{if(!d.interacoes||!d.interacoes.length)return fim([]);const f=document.createElement('iframe'),id=++testeSeq;
  f.setAttribute('sandbox','allow-scripts');f.setAttribute('aria-hidden','true');f.tabIndex=-1;f.style.cssText='position:absolute;left:-9999px;width:600px;height:400px;border:0';
  const acabar=r=>{clearTimeout(tm);removeEventListener('message',ouvir);f.remove();fim(r)};
  const ouvir=e=>{if(e.source===f.contentWindow&&e.data&&e.data.silkTeste===1&&e.data.id===id)acabar(e.data.r)};
  const tm=setTimeout(()=>acabar(d.interacoes.map(()=>false)),3000);
  addEventListener('message',ouvir);f.onload=()=>setTimeout(()=>{try{f.contentWindow.postMessage({silkTeste:1,id,metas:d.interacoes.map(m=>({clicar:m.clicar,sel:m.sel,attr:m.attr,texto:m.texto,nao:m.nao}))},'*')}catch(x){acabar(d.interacoes.map(()=>false))}},60);
  abrirPrevia(f,srcIframe(code,true));document.body.appendChild(f)})}
function atualizarPrevia(){if(!DZ)return;const d=DZ.d;
  if(temScript(d)){const f=document.getElementById('pvframe');if(f)abrirPrevia(f,srcIframe(DZ.code))}
  if(d.tipo==='pagina'){const el=document.querySelector('.pv[data-desafio]');if(el)pintarPrevia(el,DZ.code)}
  if(d.checagens){pintarChecagem();const ms=metasTela();document.querySelectorAll('.metas li').forEach((li,i)=>{li.classList.toggle('ok',!!ms[i]);const s=li.querySelector('.sr');if(s)s.textContent=': '+(ms[i]?t('metaOk'):t('metaNao'))});const c=document.querySelector('.cena-box');if(c)c.innerHTML=cenaSvg(ms,MUNDOS[DZ.w].c)}}
function dzPista(){const d=DZ.d;if(DZ.pista>=3)return;DZ.pista++;render();const p=document.getElementById('pista');if(p)p.focus()}
function dzPistaHtml(){const d=DZ.d,u=DZ.u!==null&&DZ.u!==undefined?UNITS[DZ.u]:null;if(!DZ.pista)return '';let h=`<div class="pista" id="pista" tabindex="-1" role="status"><b>${t('pistaN').replace('{n}',DZ.pista)}</b><p><small>${t('pt1dz')}</small>${esc(tr(d.enunciado))}</p>`;
  if(d.checagens){const ms=DZ.metas||metasPagina(),i=ms.findIndex(x=>!x);if(i>=0)h+=`<p><small>${t('faltaMeta')}</small>${esc(tr(d.checagens[i].descricao))}</p>`}
  if(d.pistas){d.pistas.slice(0,DZ.pista-1).forEach((p,i)=>{h+=`<p><small>${i?t('pt3dz'):t('pt2dz').replace(/,.*$/,':').replace(' {b}','')}</small>${esc(tr(p.tx))}</p>${codeBlock(p.code)}`});return h+'</div>'}
  if(DZ.pista>=2&&u){const c=cardsOf(u.ls[0])[0];h+=`<p><small>${t('pt2dz').replace('{b}',esc(tr(u.t)))}</small>${esc(tr(c.tx))}</p>${codeBlock(c.code)}`}
  if(DZ.pista>=3&&u){const pal=s=>new Set(String(s||'').match(/[A-Za-z_][\w.-]+/g)||[]),w=pal(d.solucao);let best=null,bs=-1;u.ls.forEach(l=>cardsOf(l).forEach(c=>{if(!c.code)return;let n=0;pal(c.code).forEach(x=>{if(w.has(x))n++});if(n>bs){bs=n;best=c}}));if(best)h+=`<p><small>${t('pt3dz')}</small>${esc(tr(best.tx))}</p>${codeBlock(best.code)}`}
  return h+'</div>'}
function renderDesafio(){const d=DZ.d,m=MUNDOS[DZ.w],js=d.tipo==='js',livre=d.tipo==='livre',proj=d.tipo==='projeto',g=livre?'silk':m.guia,u=DZ.u!==null&&DZ.u!==undefined&&!proj&&!livre?UNITS[DZ.u]:null;
  const ms=DZ.metas,oks=d.checagens?(ms||todasMetas(d).map(()=>false)):js?(DZ.outLinhas||normSaida(d.saida).split('\n').map(()=>false)).slice(0,8):[];
  const metas=d.checagens?`<h3 class="ch">${t('metas')}</h3><ul class="metas">${todasMetas(d).map((x,i)=>{const ok=ms&&ms[i];return `<li class="${ok?'ok':''}"><span class="mk" aria-hidden="true">${I.check}</span>${esc(tr(x.descricao))}<span class="sr">: ${ok?t('metaOk'):t('metaNao')}</span></li>`}).join('')}</ul>`:'';
  let msg=livre?tr(d.enunciado):DZ.status==='ok'?`<b>${t('dzOk')}</b> ${t('dzOkTx')}`:DZ.status==='quase'?(js?t('dzQuaseJs'):t('dzQuase').replace('{n}',(ms||[]).filter(x=>!x).length)):DZ.msg||(d.transf?t('transfInicio'):d.missao?t('missaoInicio'):js?t('dzInicioJs'):t('dzInicio'));
  if(DZ.selo!==null)msg+=` <span class="selo-fio${performance.now()-DZ.seloEm<1500?' novo':''}">${I.selo}</span> <b>${t('seloNovo').replace('{m}',esc(tr(MUNDOS[DZ.selo].t)))}</b>`;else if(DZ.status==='ok'&&S.desafios[d.id]==='apoio')msg+=' '+t('seloApoio');
  if(DZ.status==='quase'&&DZ.tries>=3&&!proj&&!livre)msg+=`</p><p>${t('travou')}`;
  if(DZ.status==='ok'&&d.explicacao)msg+=`</p><p><b>${t('porqueFunciona')}</b> ${esc(tr(d.explicacao))}`;
  if(DZ.status==='ok'&&!js&&DZ.prev)msg+=`</p><p><b>${t('voceprevia')}</b> ${esc(DZ.prev)}`;
  const titulo=livre?t('oficina'):`${d.missao?t('missao'):d.transf&&!proj?t('transf'):proj?t('projeto'):t('desafio')}${u?' · '+esc(tr(u.t)):''}`;
  const temas=d.temas?`<fieldset class="temas"><legend>${t('escolhaTema')}</legend>${d.temas.map(x=>`<button class="chip" data-act="tema" data-v="${x.id}" aria-pressed="${DZ.tema===x.id}">${esc(tr(x.t))}</button>`).join('')}</fieldset>`:'';
  const saida=temScript(d)?`<figure class="previa"><figcaption>${t('previaJs')}</figcaption><iframe id="pvframe" class="pvframe" sandbox="allow-scripts allow-modals" title="${t('previa')}"></iframe></figure>${d.checagens?'<div class="pv oculto" data-checa="1" aria-hidden="true"></div>':''}`
    :js?`<h3 class="ch">${t('console')}</h3><pre class="code saida" aria-live="polite">${esc(DZ.out)}</pre>${DZ.prev&&DZ.out?`<p class="small">${t('voceprevia')}</p><pre class="code prev">${esc(DZ.prev)}</pre>`:''}<h3 class="ch">${t('esperado')}</h3><pre class="code saida esp">${esc(d.saida)}</pre>`
    :`<figure class="previa"><figcaption>${t('previa')}</figcaption><div class="pv" data-desafio="1"></div></figure><div class="pv oculto" data-checa="1" aria-hidden="true"></div>`;
  const links=livre?'':`<button class="link" data-act="dz-pista" ${DZ.pista>=3?'disabled':''}>${I.lampada}${t('pista')} (${DZ.pista}/3)</button><button class="link" data-act="recomecar">${t('recomecar')}</button>${u?`<button class="link" data-act="conceito" data-u="${u.ui}">${I.livro}${t('revisarConceito')}</button>`:''}${(DZ.tries>=2||DZ.pista>=3)&&!DZ.sol&&DZ.status!=='ok'&&!(d.transf&&!proj)?`<button class="link" data-act="ver-sol">${t('verSol')}</button>`:''}${DZ.status==='ok'&&!DZ.sol&&d.solucao?`<button class="link" data-act="ver-sol-ok">${t('outraSol')}</button>`:''}${DZ.status==='quase'&&DZ.tries>=3&&!proj?`<button class="link" data-act="fecha-desafio">${t('seguirDepois')}</button>`:''}`;
  app.innerHTML=`<div class="tela desafio">${cabeca(esc(livre?t('oficina'):tr(m.t)),titulo,'fecha-desafio')}<main class="wrap larga dzgrid${livre?' livre':''}">
  <section class="card cena-card"><h2>${esc(tr(d.titulo))}</h2>${livre?'':`<div class="cena-box">${cenaSvg(oks.length?oks:[false],m.c)}</div>`}${metas}</section>
  <section class="card oficina"><h3>${t('oficinaCurta')}</h3><div class="balao enun"><p>${esc(tr(d.enunciado))}</p></div>${temas}<label class="hint" for="cod">${d.tipo==='interativo'?t('interativoDica'):temScript(d)?t('projetoDica'):d.tipo==='pagina'?t('paginaDica'):t('editorDica')}</label><textarea id="cod" class="editor" spellcheck="false" autocapitalize="off" autocomplete="off" rows="${Math.min(26,Math.max(10,DZ.code.split('\n').length+2))}">${esc(DZ.code)}</textarea>
  ${js||d.missao?`<label class="hint" for="prev">${js?t('previsao'):t('missaoPrev')}</label><textarea id="prev" class="field prevtx" rows="2" spellcheck="false">${esc(DZ.prev)}</textarea>`:''}
  <div class="btns esq">${js?`<button class="btn alt" data-act="rodar" ${DZ.running?'disabled':''}>${t('rodar')}</button>`:''}${livre?'':`<button class="btn" data-act="conferir" ${DZ.running?'disabled':''}>${t('testar')}</button>`}${temScript(d)?`<button class="btn alt" data-act="baixar-pagina">${I.baixar}${t('baixarPagina')}</button>`:''}</div></section>
  <section class="card saida-card">${saida}</section>
  <section class="card silkdiz${DZ.status==='ok'?' ok':''}" role="status"><div class="fala">${guia(g,DZ.status==='quase'?'hmm':'',DZ.status==='ok'?'pula':'')}<div class="balao"><small>${t('silkDiz').replace('{g}',GUIAS[g])}</small><p>${msg}</p></div></div>${links?`<div class="links">${links}</div>`:''}${dzPistaHtml()}${DZ.sol?`<h3 class="ch">${t('verSol')}</h3><p class="small">${t('solTx')}</p>${codeBlock(d.solucao)}`:''}</section>
  </main>${CONC!==null?caixaConceito():''}</div>`;
  atualizarPrevia()}
function render(){PREVIAS.length=0;
  if(DZ)renderDesafio();else if(R)renderLesson();else if(CAD)renderCaderno();else if(!U&&!jaJoga()&&(auth==='carregando'||auth==='fora'))renderBoasVindas();
  else{renderMap();if(convite&&usaNuvem&&!U)app.insertAdjacentHTML('beforeend',caixaConvite(true));if(COL)app.insertAdjacentHTML('beforeend',caixaColecao());if(META){app.insertAdjacentHTML('beforeend',caixaMeta());const b=document.querySelector('.modal [data-act=meta]');if(b)b.focus()}if(certAberto){app.insertAdjacentHTML('beforeend',caixaCert());const f=document.getElementById('certNome');if(f)f.focus()}if(apagando&&U){app.insertAdjacentHTML('beforeend',caixaApagar());const b=document.querySelector('[data-act=apagar-nao]');if(b)b.focus()}}
  montarPrevias();if(CONC!==null){const b=document.querySelector('[data-act=fecha-conceito]');if(b)b.focus()}document.documentElement.lang=S.lang==='pt'?'pt-BR':'en'}
let toastT;function toast(m){let el=document.querySelector('.toast');if(!el){el=document.createElement('div');el.className='toast';el.setAttribute('role','status');document.body.appendChild(el)}el.textContent=m;clearTimeout(toastT);toastT=setTimeout(()=>el.remove(),2600)}
function main(){if(!R||R.end)return;const it=R.q[0];if(!it.q||R.phase==='fb')next();else if(canCheck())check()}
const voltaMapa=()=>{R=null;DZ=null;CAD=false;CONC=null;render();window.scrollTo(0,0)};

document.addEventListener('click',e=>{const lk=e.target.closest&&e.target.closest('a[href^="#m"]');if(lk){const d=document.getElementById(lk.getAttribute('href').slice(1));if(d&&d.tagName==='DETAILS'){d.open=true;ABERTO[+d.dataset.w]=true}}const b=e.target.closest('[data-act]');if(!b||b.disabled)return;const a=b.dataset.act,i=+b.dataset.i;if((a==='open'&&+b.dataset.g>0&&licaoAberta(ALL[+b.dataset.g])||['treinar','aquecer','reforcar','nivel','oficina'].includes(a)||a==='desafio'&&UNITS[+b.dataset.u].ls.every(l=>S.done[l.id])||(a==='missao'||a==='projeto')&&mundoFeito(+b.dataset.u)||a==='transferencia'&&transfAberta(MUNDOS[+b.dataset.u]))&&porta(Object.assign({},b.dataset)))return;if(a!=='main'||R&&(!R.q[0].q||R.phase==='fb'))sfx(a==='open'?'go':'tap');
  if(a==='lang'){S.lang=b.dataset.v;save();render()}
  else if(a==='open'){const l=ALL[+b.dataset.g];if(!licaoAberta(l))toast(mundoAberto(l.w)?t('lockLicao'):t('travado'));else startLesson(l.g)}
  else if(a==='ir-mundo'){const d=document.getElementById('m'+b.dataset.w);if(d){d.open=true;ABERTO[+b.dataset.w]=true;d.scrollIntoView({block:'start'})}}
  else if(a==='reset'){if(!separado(e))return;if(resetArm){esvaziar(U&&U.id);resetArm=false}else{resetArm=true;setTimeout(()=>{if(resetArm){resetArm=false;if(!R&&!DZ)render()}},4000)}render()}
  else if(a==='quit'||a==='home'||a==='fecha-desafio'||a==='fecha-caderno')voltaMapa();
  else if(a==='main')main();
  else if(a==='pista')darPista();
  else if(a==='revelar'){R.visto=true;const f=b.closest('.previa');if(f){f.classList.remove('esconde');b.parentElement.remove()}}
  else if(a==='conceito'){CONC=+b.dataset.u;render()}
  else if(a==='fecha-conceito'){CONC=null;render()}
  else if(a==='entrar')entrar(b.dataset.v);
  else if(a==='treinar')startTreino();
  else if(a==='aquecer')startAquece();
  else if(a==='pular-aquece'){lsSet(KVOLTA,String(diaN()));render();const b=document.querySelector('.painel [data-act=open]');if(b)b.focus()}
  else if(a==='meta'){S.meta=+b.dataset.v;lsSet(KMETA,'1');save();render();const f=document.querySelector('[data-act=lembrete]');if(f)f.focus()}
  else if(a==='meta-nao'){lsSet(KMETA,'1');R.end.pedeMeta=false;render()}
  else if(a==='abre-meta'){META=true;render()}
  else if(a==='fecha-meta'){META=false;render();const f=document.querySelector('[data-act=abre-meta]');if(f)f.focus()}
  else if(a==='lembrete')baixarLembrete();
  else if(a==='reforcar')startTreino(+b.dataset.w);
  else if(a==='comecar'){lsSet(KV,'1');render();window.scrollTo(0,0)}
  else if(a==='caderno'){CAD=true;render();window.scrollTo(0,0)}
  else if(a==='oficina')abrirDz(OFICINA,null,0);
  else if(a==='colecao'){COL=true;render();const f=document.querySelector('[data-act=fecha-colecao]');if(f)f.focus()}
  else if(a==='fecha-colecao'){COL=false;render()}
  else if(a==='deco'){S.decoOff=S.decoOff||{};S.decoOff[b.dataset.v]=!S.decoOff[b.dataset.v];save();render();const f=document.querySelector(`[data-act=deco][data-v="${b.dataset.v}"]`);if(f)f.focus()}
  else if(a==='baixar')baixarDados();
  else if(a==='fonte'){lsSet(KF,lsGet(KF)==='1'?'0':'1');aplicarPrefs();render();const f=document.querySelector('[data-act=fonte]');if(f)f.focus()}
  else if(a==='movimento'){lsSet(KMOV,lsGet(KMOV)==='1'?'0':'1');aplicarPrefs();render();const f=document.querySelector('[data-act=movimento]');if(f)f.focus()}
  else if(a==='cert'){certAberto=b.dataset.v;const g=certGuardado();CE=g&&certAberto==='completo'?{st:'ok',cert:g}:null;render()}
  else if(a==='cert-fechar'){certAberto=null;CE=null;render()}
  else if(a==='cert-baixar')baixarCert(false);
  else if(a==='cert-local')baixarCert(true);
  else if(a==='apagar'){separado(e);apagando=true;render()}
  else if(a==='apagar-nao'){apagando=false;render()}
  else if(a==='apagar-sim'){if(!separado(e))return;b.disabled=true;apagarConta()}
  else if(a==='metricas'){lsSet(KM,lsGet(KM)==='0'?'1':'0');if(lsGet(KM)==='0')filaEv=[];render()}
  else if(a==='nivel'){lsSet(KV,'1');startNivel()}
  else if(a==='desafio'){const u=UNITS[+b.dataset.u];if(u.ls.every(l=>S.done[l.id]))abrirDz(u.desafio,u.ui,u.w);else toast(t('desafioLock'))}
  else if(a==='missao'){const m=MUNDOS[+b.dataset.u];if(mundoFeito(m.w))abrirDz(m.ms[+b.dataset.i],null,m.w);else toast(t('missaoLock'))}
  else if(a==='transferencia'){const m=MUNDOS[+b.dataset.u];if(transfAberta(m))abrirDz(m.tr,null,m.w);else toast(t('transfLock'))}
  else if(a==='projeto'){const w=+b.dataset.u;if(mundoFeito(w))abrirDz(MUNDOS[w].projeto,null,w);else toast(t('projetoLock'))}
  else if(a==='tema'){const x=DZ.d.temas.find(y=>y.id===b.dataset.v);DZ.tema=x.id;lsSet(KR+DZ.d.id+'-tema',x.id);DZ.code=tr(x.inicial);lsSet(KR+DZ.d.id,DZ.code);DZ.metas=null;DZ.status='';render()}
  else if(a==='rodar')acaoRodar(false);
  else if(a==='conferir')acaoRodar(true);
  else if(a==='dz-pista')dzPista();
  else if(a==='recomecar'){const d=DZ.d;DZ.code=d.temas?tr(d.temas.find(x=>x.id===DZ.tema).inicial):tr(d.inicial)||d.inicial;lsSet(KR+d.id,DZ.code);DZ.out='';DZ.status='';DZ.metas=null;DZ.metasI=null;DZ.msg='';DZ.outLinhas=null;render()}
  else if(a==='ver-sol'){DZ.sol=true;DZ.usouSol=true;render()}
  else if(a==='ver-sol-ok'){DZ.sol=true;render()}
  else if(a==='baixar-pagina')baixarArquivo((DZ.d.id==='oficina'?'oficina':'silk-web-'+(DZ.tema||'projeto'))+'.html',srcIframe(DZ.code),'text/html');
  else if(a==='convite'){convite=true;render()}
  else if(a==='conta-denovo'){auth='fora';foraDoAr=false;render();conectar()}
  else if(a==='conv-nao'){lsSet(KC,String(feitas()));convite=pedir=foraDoAr=false;erroDaVolta=null;try{sessionStorage.removeItem(KPED)}catch(e){}if(R&&R.end)R.end.conv=false;render()}
  else if(a==='sair')sair();
  else if(a==='opt'){R.sel=i;render()}
  else if(a==='bank'){const q=R.q[0].q;if(!(q.k==='gap'&&R.built.length>=q.gaps.length))R.built.push(i);render()}
  else if(a==='som'){const v=!algumSom();guardarSons(v,v);render()}
  else if(a==='sons'){guardarSons(!SOM,VOZ.ligada());render();const f=document.querySelector('[data-act=sons]');if(f)f.focus()}
  else if(a==='som-bicho'){guardarSons(SOM,!VOZ.ligada());render();const f=document.querySelector('[data-act=som-bicho]');if(f)f.focus();VOZ.falar()}
  else if(a==='unb'){R.built.splice(i,1);render()}
});
document.addEventListener('toggle',e=>{const d=e.target;if(d.classList&&d.classList.contains('mundo'))ABERTO[+d.dataset.w]=d.open},true);
document.addEventListener('input',e=>{if(e.target.id==='cod'&&DZ){DZ.code=e.target.value;lsSet(KR+DZ.d.id,DZ.code);clearTimeout(pvT);pvT=setTimeout(atualizarPrevia,temScript(DZ.d)?500:150);return}if(e.target.id==='prev'&&DZ){DZ.prev=e.target.value;return}if(e.target.id==='ans'&&R){R.txt=e.target.value;const g=document.getElementById('go');if(g)g.disabled=!canCheck()}});
let escEditor=false;
document.addEventListener('keydown',e=>{if(convite&&!U&&e.key==='Escape'&&document.querySelector('.modal [data-act=conv-nao]')){document.querySelector('.modal [data-act=conv-nao]').click();return}if(CONC!==null&&e.key==='Escape'){CONC=null;render();return}if(COL&&e.key==='Escape'){COL=false;render();return}if(META&&e.key==='Escape'){META=false;render();return}if(certAberto&&e.key==='Escape'){certAberto=null;CE=null;render();return}if(certAberto&&e.key==='Enter'&&e.target.id==='certNome'){baixarCert(false);return}if(apagando&&e.key==='Escape'){apagando=false;render();return}if(convite&&e.key==='Escape'){convite=false;render();return}
  if(DZ){const ed=e.target.id==='cod';
    if(ed&&e.key==='Tab'&&!e.shiftKey&&!escEditor){e.preventDefault();e.target.setRangeText('  ',e.target.selectionStart,e.target.selectionEnd,'end');DZ.code=e.target.value;return}
    escEditor=ed&&e.key==='Escape';if(ed&&(e.ctrlKey||e.metaKey)&&e.key==='Enter'){e.preventDefault();acaoRodar(DZ.d.tipo!=='js')}
    else if(!ed&&e.target.id!=='prev'&&e.key==='Escape')voltaMapa();return}
  if(CAD&&e.key==='Escape'){voltaMapa();return}
  if(!R)return;if(e.key==='Enter'&&e.target.tagName!=='BUTTON'){e.preventDefault();if(R.end){voltaMapa();return}main()}
  else if(e.key==='Escape')voltaMapa();
  else if(/^[1-4]$/.test(e.key)&&R.phase==='ask'&&R.q[0].q&&R.q[0].q.k==='mc'&&document.activeElement.id!=='ans'){const oi=R.ord[+e.key-1];if(oi!==undefined&&!R.elim.includes(oi)){R.sel=oi;render()}}});

async function start(d){try{await carregarConteudo()}catch(e){app.innerHTML=`<p class="wrap" style="padding-top:40px">${S.lang==='en'?'Could not load the city. Check your connection and reload the page.':'Não deu para carregar a cidade. Confira a conexão e recarregue a página.'}</p>`;return}
  let x=d&&d.S;if(!x){try{x=doAparelho()}catch(e){}}
  if(x&&typeof x==='object'){if(!x.dias&&x.last){x.dias=[]}S=Object.assign(S,x);delete S.trilha;delete S.streak;delete S.last}
  S.rev=S.rev||{};S.desafios=S.desafios||{};S.selos=S.selos||{};S.decoOff=S.decoOff||{};S.dias=S.dias||[];
  MUNDOS.forEach(m=>{if(temSelo(m))S.selos[m.id]=true});render();ev('inicio');if(usaNuvem)conectar()}
start({});
}
