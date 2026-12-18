import type { Muscle } from 'react-body-highlighter'

// Each family supplies common coaching cues. The setup and movement belong to
// the specific variation, including those that change the unit or laterality.
type Family = {
  muscles: Muscle[]
  target: string
  support: string
  breath: string
  avoid: string
  care: string
  bjj: string
}
const family = (
  muscles: Muscle[],
  target: string,
  support: string,
  breath: string,
  avoid: string,
  care: string,
  bjj: string,
): Family => ({ muscles, target, support, breath, avoid, care, bjj })
const squat = family(
  ['quadriceps', 'gluteal', 'adductor', 'abs'],
  'Quadríceps e glúteos',
  'Adutores e core',
  'Inspira na descida e expira ao subir.',
  'Levantar os calcanhares ou deixar os joelhos cair para dentro.',
  'Segue a direção dos pés com os joelhos. Limita a descida antes de a bacia rodar e a lombar perder a posição.',
  'Ajuda a levantar a base e a recuperar a postura nas passagens de guarda.',
)
const row = family(
  ['upper-back', 'trapezius', 'biceps', 'back-deltoids'],
  'Dorsais e romboides',
  'Trapézio, deltoides posteriores e bíceps',
  'Expira ao puxar e inspira no regresso.',
  'Encolher os ombros, rodar o tronco ou dar balanço.',
  'Usa apoio estável, mantém os joelhos confortáveis e evita compensar com a lombar.',
  'Desenvolve a tração e o controlo das pegas na manga e na gola.',
)
const hinge = family(
  ['hamstring', 'gluteal', 'lower-back'],
  'Posteriores da coxa e glúteos',
  'Eretores da coluna',
  'Inspira antes de recuar a bacia e expira ao estender a anca.',
  'Curvar as costas, afastar o peso ou inclinar o tronco para trás no fim.',
  'Mantém os joelhos ligeiramente fletidos. Para a descida assim que perderes o controlo lombar.',
  'Trabalha a extensão da anca e a estabilidade nas mudanças de nível.',
)
const pull = family(
  ['gluteal', 'hamstring', 'quadriceps', 'lower-back'],
  'Glúteos e posteriores da coxa',
  'Quadríceps e eretores da coluna',
  'Inspira e estabiliza o tronco antes da subida. Expira ao ficares de pé.',
  'Arrancar bruscamente ou subir as ancas antes do peito.',
  'Alinha os joelhos com os pés. Reduz a amplitude se não conseguires manter as costas neutras.',
  'Pode ajudar a produzir força a partir de uma base baixa.',
)
const push = family(
  ['chest', 'triceps', 'front-deltoids'],
  'Peitoral',
  'Tríceps e deltoide anterior',
  'Inspira ao aproximar o peito do apoio ou da carga. Expira ao empurrar.',
  'Abrir demasiado os cotovelos e perder o alinhamento dos pulsos.',
  'Mantém o abdómen ativo sem arquear a lombar. Apoia os pés sem forçar a flexão dos joelhos.',
  'Treina a capacidade de empurrar e manter espaço com os braços.',
)
const grip = family(
  ['forearm', 'trapezius', 'abs', 'upper-back'],
  'Antebraços e trapézio',
  'Core e estabilizadores posturais',
  'Respira continuamente em ciclos curtos e regulares.',
  'Encolher os ombros ou deixar a carga oscilar.',
  'Mantém os joelhos soltos e o tronco alto. Pousa a carga com a anca e os joelhos, sem arredondar a lombar.',
  'Trabalha a resistência da pegada e da postura em pé.',
)
const brace = family(
  ['abs', 'obliques', 'gluteal'],
  'Abdominais profundos',
  'Oblíquos e glúteos',
  'Expira devagar ao criar tensão e continua a respirar durante a posição.',
  'Deixar as costelas subir ou a bacia rodar.',
  'Reduz a amplitude ou a duração se a lombar arquear. Usa apoio acolchoado para os joelhos quando necessário.',
  'Ajuda a resistir à extensão lombar durante a retenção de guarda.',
)
const shoulder = family(
  ['front-deltoids', 'triceps', 'abs'],
  'Deltoides',
  'Tríceps e estabilizadores do tronco',
  'Expira ao empurrar, inspira ao baixar.',
  'Projetar as costelas, rodar o tronco ou dobrar o pulso.',
  'Mantém a bacia neutra sem arquear a lombar. Evita pressão direta num joelho sensível.',
  'Ajuda nos apoios de braço e na estabilidade dos ombros.',
)
const leg = family(
  ['quadriceps', 'gluteal', 'adductor', 'abductors'],
  'Quadríceps e glúteos',
  'Adutores e estabilizadores da anca',
  'Expira ao estender a perna e inspira na descida.',
  'Perder o apoio do pé, deixar o joelho entrar ou descer sem controlo.',
  'Escolhe uma amplitude tolerada pelos joelhos. Mantém a bacia nivelada e o tronco estável.',
  'Trabalha a base unilateral nas passagens e levantamentos técnicos.',
)
const side = family(
  ['obliques', 'forearm', 'lower-back', 'abs'],
  'Oblíquos e quadrado lombar',
  'Antebraços e estabilizadores do tronco',
  'Mantém a respiração regular e a tensão abdominal suave.',
  'Deixar um ombro cair ou inclinar o tronco para compensar.',
  'Mantém o tronco alinhado e os joelhos soltos. Encurta o tempo antes de perder a postura.',
  'Reforça a resistência à inclinação lateral quando o adversário puxa por um lado.',
)
const resist = family(
  ['obliques', 'abs', 'gluteal'],
  'Oblíquos e transverso abdominal',
  'Glúteos e estabilizadores do tronco',
  'Expira ao estender e inspira ao regressar. Nas pausas respira sem perder a posição.',
  'Rodar a bacia ou deixar o tronco inclinar.',
  'Evita rotação lombar. Distribui o peso pelos apoios e amortece o contacto dos joelhos com o solo.',
  'Trabalha a resistência à rotação nos desequilíbrios e nas transições.',
)
const bridge = family(
  ['gluteal', 'hamstring', 'abs'],
  'Glúteos',
  'Posteriores da coxa e core',
  'Expira ao elevar a bacia e inspira ao descer.',
  'Subir em excesso à custa da lombar ou empurrar com o pescoço.',
  'Termina com anca e tronco alinhados. Ajusta a distância dos pés para uma flexão confortável dos joelhos.',
  'Reforça a extensão da anca usada nas pontes e saídas da montada.',
)
const cardio = family(
  ['quadriceps', 'gluteal', 'calves', 'hamstring'],
  'Quadríceps e glúteos',
  'Gémeos e posteriores da coxa',
  'Respira de forma contínua. Mantém um ritmo que te permita conversar.',
  'Fazer sprints, prender a respiração ou perder a postura.',
  'Ajusta o equipamento e a amplitude aos joelhos. Mantém as costas confortáveis. Reduz o ritmo se a técnica se alterar.',
  'Desenvolve a capacidade aeróbica e a recuperação entre assaltos.',
)
const mobility = family(
  ['abs', 'upper-back', 'gluteal'],
  'Estabilizadores do tronco',
  'Musculatura postural',
  'Inspira na preparação e expira ao ganhar amplitude.',
  'Fazer movimentos bruscos ou insistir no limite articular.',
  'Mantém a lombar neutra e os joelhos confortáveis. Usa apoio e uma amplitude pequena.',
  'Prepara as articulações para transições no solo e mudanças de postura.',
)

export type Exercise = Family & {
  id: string
  name: string
  english: string
  equipment: string
  value: number
  timed: boolean
  unilateral: boolean
  level: string
  setup: string
  move: string
  image?: string
  tags: string[]
}
export const catalog: Record<string, Exercise> = {}
export const portuguese: Record<string, string> = {
  goblet: 'Agachamento com peso ao peito',
  box: 'Agachamento ao banco com halter',
  front: 'Agachamento frontal com kettlebells',
  legpress: 'Prensa de pernas',
  meadows: 'Remada unilateral com barra ancorada',
  through: 'Extensão da anca na polia',
  floor: 'Supino no chão com halteres',
  farm: 'Caminhada com dois halteres',
  farmKb: 'Caminhada com dois kettlebells',
  trapCarry: 'Caminhada com barra hexagonal',
  farmHold: 'Sustentação de halteres em pé',
  dead: 'Extensão alternada de braço e perna de costas',
  heel: 'Toques de calcanhar no chão',
  bandDead: 'Extensão alternada das pernas com elástico',
  seat: 'Press de ombros sentado',
  land: 'Press com barra ancorada',
  step: 'Subida para caixa baixa',
  split: 'Agachamento em passada com apoio',
  suit: 'Caminhada com um halter',
  suitKb: 'Caminhada com um kettlebell',
  suitHold: 'Sustentação de um halter em pé',
  pallof: 'Press anti-rotação na polia',
  bandPallof: 'Press anti-rotação com elástico',
  pallofHold: 'Sustentação anti-rotação',
  bird: 'Extensão oposta em quatro apoios',
  trx: 'Agachamento com fitas de suspensão',
  hip: 'Elevação da anca com apoio no banco',
  birdHold: 'Extensão oposta isométrica em quatro apoios',
  lightGoblet: 'Agachamento com peso leve ao peito',
  lightFloor: 'Supino leve no chão',
  lightPallof: 'Press anti-rotação leve',
  airbike: 'Bicicleta de resistência a ar',
}
// Negative targets represent seconds. A unilateral target always refers to one side.
function add(
  f: Family,
  id: string,
  name: string,
  english: string,
  equipment: string,
  target: number,
  level: number,
  setup: string,
  move: string,
  image?: string,
) {
  const tags = [
    ...(level < 0 ? ['Unilateral'] : []),
    ...([resist, brace, side].includes(f) ? ['Core'] : []),
    ...(f === grip || (f === side && id !== 'lateral') ? ['Pegada'] : []),
    ...(f === cardio ? ['Cardio'] : []),
  ]
  catalog[id] = {
    ...f,
    id,
    name,
    english,
    equipment,
    value: Math.abs(target),
    timed: target < 0,
    unilateral: level < 0,
    level: ['', 'Inicial', 'Intermédio', 'Avançado'][Math.abs(level)],
    setup,
    move,
    image,
    tags,
  }
}
add(
  squat,
  'goblet',
  'Goblet Squat',
  'Goblet Squat',
  'Kettlebell · Halteres',
  10,
  1,
  'Segura um kettlebell ou halter junto ao peito. Afasta os pés à largura dos ombros.',
  'Flete a anca e os joelhos, descendo entre as pernas. Empurra o chão com todo o pé para subir.',
  'goblet',
)
add(
  squat,
  'box',
  'Box Squat com halter',
  'Dumbbell Box Squat',
  'Halteres · Banco',
  10,
  1,
  'Coloca um banco firme atrás de ti e segura o halter ao peito.',
  'Recua a anca até tocares suavemente no banco. Mantém a tensão e volta a subir.',
)
add(
  squat,
  'front',
  'Front Squat com kettlebells',
  'Double Kettlebell Front Squat',
  'Kettlebell',
  10,
  2,
  'Apoia os kettlebells nos antebraços, junto aos ombros, com os cotovelos à frente.',
  'Desce com o tronco alto e volta a estender anca e joelhos em conjunto.',
)
add(
  squat,
  'legpress',
  'Leg Press',
  'Leg Press',
  'Máquina',
  10,
  1,
  'Regula o encosto e coloca os pés ao centro da plataforma, à largura dos ombros.',
  'Destrava segundo as instruções da máquina. Desce sem levantar a bacia e empurra sem bloquear os joelhos.',
)
add(
  row,
  'row',
  'Remada unilateral com halter',
  'One-Arm Dumbbell Row',
  'Halteres · Banco',
  10,
  -1,
  'Apoia uma mão e o joelho do mesmo lado no banco. Segura o halter com a outra mão.',
  'Puxa o cotovelo em direção à anca sem rodar. Baixa até o braço ficar estendido.',
  'a0',
)
add(
  row,
  'cableRow',
  'Remada unilateral na polia',
  'Single-Arm Cable Row',
  'Polia',
  10,
  -1,
  'Senta-te de frente para a polia baixa e segura a pega com uma mão.',
  'Puxa para as costelas, aproxima a omoplata da coluna e regressa devagar.',
)
add(
  row,
  'meadows',
  'Meadows Row',
  'Meadows Row',
  'Barra · Landmine',
  10,
  -3,
  'Fica de lado junto à extremidade livre de uma barra ancorada. Inclina-te pela anca e apoia a mão livre na coxa.',
  'Agarra a manga da barra por cima. Eleva o cotovelo para trás e baixa sem rodar.',
)
add(
  row,
  'supported',
  'Remada unilateral com peito apoiado',
  'Chest-Supported Single-Arm Row',
  'Halteres · Banco',
  10,
  -1,
  'Apoia o peito num banco inclinado com um halter numa mão.',
  'Leva o cotovelo para trás, mantendo o esterno no apoio. Volta a estender o braço.',
)
add(
  hinge,
  'rdl',
  'Peso morto romeno com halteres',
  'Dumbbell Romanian Deadlift',
  'Halteres',
  10,
  2,
  'Começa de pé com um halter diante de cada coxa e joelhos soltos.',
  'Leva a bacia para trás, deslizando os halteres junto às pernas. Ao sentir tensão na parte posterior das coxas, estende a anca.',
  'a1',
)
add(
  hinge,
  'barRdl',
  'Peso morto romeno com barra',
  'Barbell Romanian Deadlift',
  'Barra',
  10,
  2,
  'Segura a barra à frente das coxas com as mãos junto às pernas.',
  'Recua a bacia mantendo a barra perto das pernas. Pressiona os pés contra o chão e regressa à vertical.',
)
add(
  hinge,
  'through',
  'Cable Pull Through',
  'Cable Pull Through',
  'Polia',
  10,
  2,
  'Fica de costas para a polia baixa, com a corda entre as pernas. Avança até haver tensão.',
  'Leva a bacia para trás e deixa as mãos recuar. Estende a anca, sem puxar com os braços.',
)
add(
  hinge,
  'singleRdl',
  'Peso morto romeno unilateral com apoio',
  'Supported Single-Leg Romanian Deadlift',
  'Halteres · Apoio',
  8,
  -2,
  'Segura um apoio firme. Transfere o peso para uma perna.',
  'Recua a outra perna enquanto inclinas o tronco pela anca. Mantém a bacia nivelada e regressa.',
)
add(
  push,
  'bench',
  'Supino com halteres',
  'Dumbbell Bench Press',
  'Halteres · Banco',
  10,
  1,
  'Deita-te no banco, pés firmes e halteres acima do peito.',
  'Baixa os halteres ao lado do peito com os cotovelos em diagonal. Empurra-os para cima.',
  'a2',
)
add(
  push,
  'barBench',
  'Supino com barra',
  'Barbell Bench Press',
  'Barra · Banco',
  10,
  2,
  'Deita-te sob a barra com suportes de segurança ajustados ou ajuda de outra pessoa.',
  'Retira a barra, baixa-a de forma controlada até perto do peito e empurra para cima. Recoloca-a nos suportes.',
)
add(
  push,
  'floor',
  'Dumbbell Floor Press',
  'Dumbbell Floor Press',
  'Halteres',
  10,
  1,
  'Deita-te no chão de barriga para cima com os joelhos fletidos e halteres sobre o peito.',
  'Baixa até os braços tocarem ao de leve no chão. Faz uma pausa e empurra.',
)
add(
  push,
  'incline',
  'Supino inclinado com halteres',
  'Incline Dumbbell Press',
  'Halteres · Banco',
  10,
  2,
  'Ajusta o banco a uma inclinação ligeira. Apoia as costas e mantém os pés no chão.',
  'Desce os halteres ao lado da parte superior do peito. Empurra-os verticalmente.',
)
add(
  grip,
  'farm',
  "Farmer's Walk",
  "Dumbbell Farmer's Walk",
  'Halteres',
  -30,
  1,
  'Segura um halter de cada lado e escolhe um percurso desimpedido.',
  'Caminha com passos curtos, olhar em frente e ombros nivelados. Pousa os halteres com controlo.',
  'a3',
)
add(
  grip,
  'farmKb',
  "Farmer's Walk com kettlebells",
  "Kettlebell Farmer's Walk",
  'Kettlebell',
  -30,
  1,
  'Segura um kettlebell pela asa em cada mão, ao lado do corpo.',
  'Caminha com o tronco vertical e evita que os kettlebells batam nas pernas.',
)
add(
  grip,
  'trapCarry',
  'Trap Bar Carry',
  'Trap Bar Carry',
  'Trap Bar',
  -30,
  2,
  'Fica ao centro da barra hexagonal. Segura as pegas e levanta com as pernas e a anca.',
  'Avança com passos regulares em linha reta. Para antes de pousar a barra.',
)
add(
  grip,
  'farmHold',
  "Farmer's Hold",
  "Farmer's Hold",
  'Halteres',
  -30,
  1,
  'De pé com um halter em cada mão, mantém os pés à largura da anca.',
  'Sustém os halteres imóveis ao lado do corpo enquanto respiras.',
)
add(
  brace,
  'dead',
  'Dead Bug',
  'Dead Bug',
  'Colchão',
  8,
  -1,
  'Deita-te de costas, braços verticais, ancas e joelhos a 90 graus.',
  'Estende um braço e a perna oposta sem arquear as costas. Regressa e alterna.',
  'core0',
)
add(
  brace,
  'plank',
  'Prancha frontal',
  'Forearm Plank',
  'Colchão',
  -20,
  1,
  'Apoia os antebraços com os cotovelos sob os ombros e os pés nas pontas.',
  'Eleva a bacia até formar uma linha dos ombros aos tornozelos. Mantém a posição e baixa com controlo.',
  'c3',
)
add(
  brace,
  'heel',
  'Heel Taps 90/90',
  '90/90 Heel Taps',
  'Colchão',
  8,
  -1,
  'Deita-te de costas, com os joelhos sobre as ancas e as pernas fletidas a 90 graus.',
  'Desce um calcanhar até tocar no solo mantendo a flexão do joelho. Sobe e alterna.',
)
add(
  brace,
  'bandDead',
  'Dead Bug com elástico',
  'Banded Dead Bug',
  'Elástico · Colchão',
  8,
  -2,
  'De costas, segura um elástico fixo atrás da cabeça com os braços verticais e eleva os joelhos.',
  'Mantém tensão nos braços enquanto estendes uma perna de cada vez. Recolhe e alterna.',
)

add(
  pull,
  'kb',
  'Peso morto com kettlebell',
  'Kettlebell Deadlift',
  'Kettlebell',
  10,
  1,
  'Coloca o kettlebell entre os pés. Recua a anca, dobra os joelhos e segura a asa com as duas mãos.',
  'Empurra o chão e estende a anca até ficares de pé. Inverte o movimento e pousa sem impacto.',
  'kb',
)
add(
  pull,
  'trap',
  'Peso morto com Trap Bar',
  'Trap Bar Deadlift',
  'Trap Bar',
  10,
  2,
  'Posiciona-te dentro da barra hexagonal. Flete os joelhos e segura as pegas centradas.',
  'Estende joelhos e anca em conjunto. Desce mantendo o peso centrado nos pés.',
)
add(
  pull,
  'dbDead',
  'Peso morto com dois halteres',
  'Dumbbell Deadlift',
  'Halteres',
  10,
  1,
  'Coloca os halteres ao lado dos pés e desce pela anca e pelos joelhos para os agarrar.',
  'Com braços longos, pressiona o chão até ficares direito. Pousa os halteres devagar.',
)
add(
  pull,
  'highKb',
  'Peso morto com kettlebell elevado',
  'Elevated Kettlebell Deadlift',
  'Kettlebell · Apoio',
  10,
  1,
  'Coloca o kettlebell num suporte baixo, estável e largo entre os pés.',
  'Agarra a asa, levanta-te com o peso perto do corpo e volta a pousar no suporte.',
)
add(
  shoulder,
  'press',
  'Press unilateral semi-ajoelhado com halter',
  'Half-Kneeling Single-Arm Dumbbell Press',
  'Halteres · Colchão',
  8,
  -2,
  'Com um joelho no colchão e o outro pé à frente, segura o halter no ombro do lado ajoelhado.',
  'Empurra o halter para cima sem rodar, mantendo o antebraço vertical. Baixa até ao ombro.',
  'b0',
)
add(
  shoulder,
  'stand',
  'Press unilateral em pé',
  'Standing Single-Arm Press',
  'Halteres',
  8,
  -2,
  'Fica de pé com a base estável e o halter à altura do ombro.',
  'Eleva-o sobre a cabeça sem impulso das pernas. Regressa ao ombro.',
)
add(
  shoulder,
  'seat',
  'Shoulder Press sentado',
  'Seated Shoulder Press',
  'Halteres · Banco',
  8,
  1,
  'Senta-te com as costas apoiadas e um halter de cada lado dos ombros.',
  'Pressiona os halteres para cima em simultâneo. Desce apenas até uma amplitude confortável.',
)
add(
  shoulder,
  'land',
  'Landmine Press',
  'Single-Arm Landmine Press',
  'Barra · Landmine',
  8,
  -2,
  'De pé de frente para a barra ancorada, segura a ponta junto ao ombro.',
  'Empurra para cima e para a frente no arco da barra. Traz a mão de volta ao ombro.',
)
add(
  leg,
  'step',
  'Step-up em caixa baixa',
  'Low Box Step-Up',
  'Caixa',
  8,
  -1,
  'Coloca todo o pé sobre uma caixa baixa e estável.',
  'Pressiona a caixa com esse pé, eleva o corpo sem saltar e desce devagar com a perna livre.',
  'b1',
)
add(
  leg,
  'lunge',
  'Afundo reverso',
  'Reverse Lunge',
  'Peso corporal',
  8,
  -2,
  'Começa de pé, pés afastados à largura da anca.',
  'Dá um passo atrás e flete os dois joelhos. Pressiona o pé da frente para regressar.',
)
add(
  leg,
  'split',
  'Split Squat com apoio',
  'Supported Split Squat',
  'Apoio',
  8,
  -1,
  'Segura um apoio fixo e coloca um pé à frente e outro atrás.',
  'Desce verticalmente com os dois joelhos a fletir e sobe mantendo a base.',
)
add(
  leg,
  'singleLeg',
  'Leg Press unilateral',
  'Single-Leg Press',
  'Máquina',
  8,
  -2,
  'Apoia as costas no encosto e um pé na plataforma de uma máquina adequada a uso unilateral.',
  'Desce com controlo e empurra sem rodar a bacia nem bloquear o joelho.',
)
add(
  row,
  'chestRow',
  'Remada com halteres apoiado no banco inclinado',
  'Chest-Supported Incline Dumbbell Row',
  'Halteres · Banco',
  12,
  1,
  'Deita-te de peito num banco inclinado, pés firmes e braços estendidos com os halteres.',
  'Puxa os cotovelos junto às costelas. Faz uma pausa e baixa os halteres.',
  'b2',
)
add(
  row,
  'low',
  'Remada baixa na polia',
  'Seated Cable Row',
  'Polia',
  12,
  1,
  'Senta-te com os pés apoiados e joelhos ligeiramente fletidos. Segura a pega com ambas as mãos.',
  'Puxa até ao abdómen mantendo o peito alto. Estende os braços sem balançar.',
)
add(
  row,
  'tbar',
  'Remada T-Bar com apoio',
  'Chest-Supported T-Bar Row',
  'Máquina',
  12,
  2,
  'Ajusta o apoio ao peito e agarra as pegas da máquina.',
  'Puxa para junto do tronco e devolve com controlo, mantendo o peito apoiado.',
)
add(
  row,
  'trxRow',
  'Remada invertida no TRX',
  'TRX Inverted Row',
  'TRX',
  12,
  2,
  'Verifica a fixação das fitas. Segura as pegas e inclina o corpo para trás com os braços estendidos.',
  'Traz o peito até às mãos mantendo o corpo alinhado. Afasta-te lentamente.',
)
add(
  side,
  'suit',
  'Suitcase Carry',
  'Dumbbell Suitcase Carry',
  'Halteres',
  -25,
  -1,
  'Segura um halter apenas de um lado e alinha os ombros.',
  'Caminha em linha reta sem te inclinares. Pousa antes de mudar de mão.',
  'b3',
)
add(
  side,
  'suitKb',
  'Suitcase Carry com kettlebell',
  'Kettlebell Suitcase Carry',
  'Kettlebell',
  -25,
  -1,
  'Segura a asa do kettlebell numa só mão ao lado do corpo.',
  'Avança devagar mantendo as ancas niveladas. Pousa com controlo.',
)
add(
  side,
  'suitHold',
  'Suitcase Hold',
  'Suitcase Hold',
  'Halteres',
  -25,
  -1,
  'Fica de pé com um halter numa mão e pés bem assentes.',
  'Mantém o corpo imóvel, sem apoiar o peso na coxa.',
)
add(
  { ...side, support: 'Glúteos e estabilizadores do ombro', muscles: ['obliques', 'gluteal', 'abs'] },
  'lateral',
  'Prancha lateral',
  'Side Plank',
  'Colchão',
  -20,
  -2,
  'De lado, apoia o cotovelo debaixo do ombro e alinha os pés.',
  'Eleva a anca e mantém o corpo em linha. Baixa com controlo antes de trocar.',
)
catalog.lateral.tags.push('Core')
add(
  resist,
  'pallof',
  'Pallof Press',
  'Cable Pallof Press',
  'Polia',
  10,
  -1,
  'Fica de lado para a polia à altura do peito, pés afastados e pega nas duas mãos junto ao esterno.',
  'Estende os braços em frente, resistindo à tração lateral. Recolhe as mãos sem rodar.',
)
add(
  resist,
  'bandPallof',
  'Pallof Press com elástico',
  'Banded Pallof Press',
  'Elástico',
  10,
  -1,
  'Prende o elástico num ponto firme à altura do peito e fica de lado com tensão ligeira.',
  'Afasta as mãos do peito e volta a aproximá-las sem virar os ombros.',
)
add(
  resist,
  'pallofHold',
  'Pallof Hold',
  'Pallof Isometric Hold',
  'Polia · Elástico',
  -20,
  -1,
  'Coloca-te de lado para a resistência com a pega junto ao peito.',
  'Estende os braços e mantém as mãos centradas à frente do peito durante o tempo previsto.',
)
add(
  resist,
  'bird',
  'Bird Dog',
  'Bird Dog',
  'Colchão',
  8,
  -1,
  'Em quatro apoios, coloca as mãos sob os ombros e os joelhos sob as ancas.',
  'Alonga um braço e a perna oposta até à linha do tronco. Regressa devagar e alterna.',
  'c2',
)

add(
  squat,
  'sit',
  'Agachamento até ao banco',
  'Bodyweight Box Squat',
  'Banco',
  12,
  1,
  'Fica de pé com um banco estável atrás das pernas.',
  'Recua a bacia até tocares no assento e volta a levantar-te sem balanço.',
  'core2',
)
add(
  squat,
  'air',
  'Agachamento sem peso',
  'Air Squat',
  'Peso corporal',
  12,
  1,
  'Coloca os pés à largura dos ombros e os braços à frente.',
  'Flete os joelhos e a anca em conjunto. Empurra o chão até ficares de pé.',
  'core3',
)
add(
  squat,
  'trx',
  'TRX Squat',
  'TRX Squat',
  'TRX',
  12,
  1,
  'Verifica o ponto de ancoragem. Segura as pegas à frente com tensão ligeira.',
  'Desce levando as ancas atrás. Usa as fitas para equilíbrio e sobe com as pernas.',
)
add(
  push,
  'inclinePush',
  'Flexões inclinadas no banco',
  'Incline Push-Up',
  'Banco',
  10,
  1,
  'Apoia as mãos num banco estável e alinha o tronco com as pernas.',
  'Aproxima o peito do banco e empurra mantendo todo o corpo alinhado.',
  'c0',
)
add(
  push,
  'wall',
  'Flexões na parede',
  'Wall Push-Up',
  'Parede',
  10,
  1,
  'Apoia as palmas à altura do peito numa parede e recua os pés.',
  'Flete os cotovelos, aproxima o peito e empurra de volta.',
)
add(
  push,
  'pushup',
  'Flexões no chão',
  'Push-Up',
  'Peso corporal',
  10,
  2,
  'Assume a prancha alta com as mãos um pouco mais afastadas que os ombros.',
  'Baixa o corpo como um bloco e empurra o chão para regressar.',
)
add(
  bridge,
  'bridge',
  'Ponte de glúteos',
  'Glute Bridge',
  'Colchão',
  15,
  1,
  'Deita-te de costas, joelhos dobrados e pés bem apoiados.',
  'Pressiona o chão e eleva a bacia contraindo os glúteos. Faz uma pausa e baixa devagar.',
  'c1',
)
add(
  bridge,
  'hip',
  'Hip Thrust',
  'Hip Thrust',
  'Banco',
  12,
  2,
  'Apoia a parte inferior das omoplatas num banco estável e coloca os pés à frente.',
  'Eleva a bacia até o tronco ficar horizontal. Mantém o queixo ligeiramente recolhido e desce.',
)
add(
  bridge,
  'singleBridge',
  'Ponte unilateral',
  'Single-Leg Glute Bridge',
  'Colchão',
  8,
  -2,
  'Deita-te de costas, com um pé no solo e a outra perna elevada.',
  'Empurra o chão com um só pé e eleva a bacia sem a rodar. Baixa com controlo.',
)
add(
  bridge,
  'bandBridge',
  'Ponte com elástico',
  'Banded Glute Bridge',
  'Elástico · Colchão',
  15,
  1,
  'De costas com os joelhos dobrados, coloca uma minibanda acima dos joelhos.',
  'Mantém os joelhos alinhados contra a resistência enquanto sobes e desces a anca.',
)
add(
  resist,
  'birdHold',
  'Bird Dog isométrico',
  'Bird Dog Hold',
  'Colchão',
  -15,
  -2,
  'Em quatro apoios, centra o peso entre mãos e joelhos.',
  'Alonga o braço e a perna oposta. Sustém a posição sem rodar a bacia e volta ao centro.',
  'c2',
)
add(
  brace,
  'inclinePlank',
  'Prancha inclinada',
  'Incline Plank',
  'Banco',
  -25,
  1,
  'Apoia os antebraços num banco fixo e recua os pés.',
  'Mantém o corpo em linha, apertando levemente o abdómen e os glúteos.',
)
add(
  brace,
  'knees',
  'Prancha com joelhos apoiados',
  'Kneeling Plank',
  'Colchão',
  -20,
  1,
  'Coloca os antebraços e os joelhos no colchão.',
  'Eleva a anca até alinhar os ombros, a bacia e os joelhos. Sustém sem prender o ar.',
)
for (const [id, base, name, value] of [
  ['lightGoblet', 'goblet', 'Goblet Squat leve', 12],
  ['lightFloor', 'floor', 'Floor Press leve', 10],
  ['lightPallof', 'pallof', 'Pallof Press leve', 8],
] as const) {
  catalog[id] = {
    ...catalog[base],
    id,
    name,
    value,
    english: `Light ${catalog[base].english}`,
    setup: `Usa resistência ligeira. ${catalog[base].setup}`,
  }
}
add(
  cardio,
  'bike',
  'Bicicleta estática',
  'Stationary Bike',
  'Bicicleta',
  -600,
  1,
  'Regula o selim para deixar o joelho ligeiramente fletido no ponto mais baixo.',
  'Pedala de forma fluida, relaxa os ombros e segue a intensidade indicada.',
  'bike',
)
add(
  cardio,
  'recumbent',
  'Bicicleta reclinada',
  'Recumbent Bike',
  'Bicicleta',
  -600,
  1,
  'Encosta as costas e regula a distância do banco aos pedais.',
  'Pedala sem bloquear os joelhos nem levantar a bacia.',
)
add(
  cardio,
  'elliptical',
  'Elíptica',
  'Elliptical Trainer',
  'Elíptica',
  -600,
  1,
  'Sobe com os pedais parados e segura as pegas.',
  'Mantém os pés apoiados e alterna braços e pernas suavemente.',
)
add(
  cardio,
  'walk',
  'Caminhada na passadeira',
  'Treadmill Walk',
  'Passadeira',
  -600,
  1,
  'Prende a mola de segurança e começa com a passadeira lenta.',
  'Caminha com passos naturais. Ajusta a inclinação gradualmente se for confortável.',
)
add(
  cardio,
  'airbike',
  'Air Bike',
  'Air Bike',
  'Bicicleta',
  -600,
  1,
  'Regula o selim e segura as pegas móveis.',
  'Coordena o pedalar com o empurrar e puxar das pegas sem acelerar bruscamente.',
)
add(
  cardio,
  'erg',
  'Remo ergométrico',
  'Rowing Machine',
  'Remo',
  -600,
  2,
  'Ajusta os apoios dos pés. Começa com os braços estendidos e as costas neutras.',
  'Empurra com as pernas, abre a anca e puxa a pega às costelas. Regressa pela ordem inversa.',
)
add(
  hinge,
  'hinge',
  'Dobradiça de anca',
  'Hip Hinge',
  'Peso corporal',
  10,
  1,
  'De pé, coloca as mãos nas dobras da anca.',
  'Empurra as ancas para trás com as costas neutras. Volta à vertical.',
)
add(
  mobility,
  'thorax',
  'Rotação torácica',
  'Thoracic Rotation',
  'Banco',
  8,
  -1,
  'Senta-te num banco com os pés apoiados e braços cruzados sobre o peito.',
  'Mantém a bacia imóvel e roda o peito devagar. Volta ao centro e alterna.',
)
add(
  mobility,
  'hips',
  'Mobilidade da anca',
  'Supported Hip Circles',
  'Apoio',
  -45,
  -1,
  'De pé, segura um apoio. Eleva ligeiramente um joelho.',
  'Desenha pequenos círculos com o joelho a partir da anca. Muda de direção a meio.',
)
add(
  mobility,
  'ankles',
  'Mobilidade dos tornozelos',
  'Ankle Rocks',
  'Parede',
  -45,
  -1,
  'Coloca um pé à frente, junto a uma parede.',
  'Avança o joelho em direção à parede sem levantar o calcanhar. Volta atrás.',
)
add(
  mobility,
  'arms',
  'Mobilidade dos ombros',
  'Shoulder Circles',
  'Peso corporal',
  -90,
  1,
  'De pé ou sentado, deixa os braços soltos.',
  'Roda os ombros em círculos suaves. Alterna a direção.',
)
add(
  mobility,
  'spine',
  'Mobilidade torácica',
  'Seated Thoracic Mobility',
  'Banco',
  -90,
  1,
  'Senta-te com a bacia estável e as mãos sobre o peito.',
  'Alterna uma abertura suave do peito com uma pequena flexão da parte superior das costas.',
)
add(
  mobility,
  'cool',
  'Retorno à calma',
  'Cool Down',
  'Peso corporal',
  -300,
  1,
  'Encontra um local tranquilo com espaço para caminhar.',
  'Caminha lentamente e reduz o ritmo aos poucos. Termina sentado com respirações confortáveis.',
)
const illustrations: Record<string, string[]> = {
  a: ['box', 'front', 'legpress', 'farmHold'],
  b: ['barRdl', 'trap', 'farmKb', 'suitKb'],
  c: ['barBench', 'floor', 'incline', 'wall'],
  d: ['stand', 'seat', 'lunge', 'trx'],
  e: ['singleBridge', 'bandBridge', 'inclinePlank', 'knees'],
  f: ['recumbent', 'elliptical', 'walk', 'erg'],
  g: ['low', 'cableRow', 'supported', 'suitHold'],
}
for (const [group, ids] of Object.entries(illustrations)) {
  ids.forEach((id, index) => {
    catalog[id].image = `alt-${group}${index}`
  })
}
catalog.lightFloor.image = catalog.floor.image
catalog.lateral.image = 'lateral'
catalog.pushup.image = 'pushup'
catalog.trapCarry.image = catalog.trap.image
catalog.trapCarry.setup += ' A imagem ilustra a posição de partida antes de caminhar.'
Object.assign(catalog.arms, {
  muscles: ['front-deltoids', 'back-deltoids', 'trapezius'],
  target: 'Deltoides',
  support: 'Trapézio e estabilizadores das omoplatas',
})
Object.assign(catalog.ankles, {
  muscles: ['calves', 'left-soleus', 'right-soleus'],
  target: 'Gémeos e sóleo',
  support: 'Estabilizadores do tornozelo',
})
Object.assign(catalog.hips, {
  muscles: ['gluteal', 'abductors', 'adductor'],
  target: 'Glúteos e abdutores',
  support: 'Adutores e flexores da anca',
})
Object.assign(catalog.erg, {
  muscles: ['quadriceps', 'gluteal', 'upper-back', 'biceps'],
  support: 'Dorsais e bíceps',
})
export const cardioIds = Object.keys(catalog).filter((id) => catalog[id].tags.includes('Cardio'))
export const options: Record<string, string[]> = {
  goblet: ['box', 'front', 'legpress'],
  row: ['cableRow', 'meadows', 'supported'],
  rdl: ['barRdl', 'through', 'singleRdl'],
  bench: ['barBench', 'floor', 'incline'],
  farm: ['farmKb', 'trapCarry', 'farmHold'],
  dead: ['plank', 'heel', 'bandDead'],
  kb: ['trap', 'dbDead', 'highKb'],
  press: ['stand', 'seat', 'land'],
  step: ['lunge', 'split', 'singleLeg'],
  chestRow: ['low', 'tbar', 'trxRow'],
  suit: ['suitKb', 'suitHold', 'lateral'],
  pallof: ['bandPallof', 'pallofHold', 'bird'],
  sit: ['air', 'trx', 'lightGoblet'],
  inclinePush: ['wall', 'pushup', 'lightFloor'],
  bridge: ['hip', 'singleBridge', 'bandBridge'],
  bird: ['dead', 'birdHold', 'lightPallof'],
  plank: ['inclinePlank', 'knees', 'dead'],
}
export const choices = (base: string) =>
  cardioIds.includes(base) ? cardioIds : [base, ...(options[base] ?? [])]
export const media = (name: string) => `${import.meta.env.BASE_URL}media/${name}.webp`
export function dose(id: string, value = catalog[id].value) {
  const ex = catalog[id]
  return (
    (ex.timed ? (value % 60 === 0 ? `${value / 60} min` : `${value} s`) : `${value} rep.`) +
    (ex.unilateral ? ' por lado' : '')
  )
}
