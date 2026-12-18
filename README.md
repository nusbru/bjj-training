# BJJ Strength & Conditioning

[Abrir a aplicação](https://nusbru.github.io/bjj-training/)

Aplicação de treino em português europeu. Mostra o plano semanal, orienta os treinos de ginásio e cronometra as sessões de jiu-jitsu. Funciona sem conta e sem ligação à internet depois da primeira abertura online.

## Utilização

- **Semana**: seleciona um dia e toca em «Iniciar treino». Segunda e quarta são dias de força (A e B). Terça, quinta e sábado são dias de jiu-jitsu. Sexta é opcional (C) e domingo é dia de descanso.
- **Treinos**: abre A, B ou C para ajustar exercícios, séries ou voltas, repetições, duração, descansos e modalidade de cardio. Cada plano começa com três séries ou voltas. As alterações ficam guardadas automaticamente. «Restaurar original» repõe apenas o plano escolhido.
- **Exercícios**: pesquisa em português ou inglês e filtra por músculo, equipamento, treino ou nível. A ficha mostra a técnica e as alternativas. As trocas na biblioteca alteram o plano escolhido.

Durante o treino, segue as etapas, consulta a técnica e usa os cronómetros. Podes ajustar o descanso em intervalos de 15 segundos ou terminá-lo mais cedo. Saltar ou substituir um exercício só afeta as séries restantes daquela posição na sessão atual.

«Pausar e sair» permite retomar a sessão, incluindo o tempo de descanso. Terminar o treino elimina a sessão em curso. O cronómetro de jiu-jitsu mede a duração total das aulas.

Não treines com dor. As imagens são ilustrativas. Confirma a técnica com um profissional.

## Desenvolvimento

Usa Node.js 22.18+ ou 24+ e npm. O projeto foi testado com Node.js 26.

```sh
npm ci
npm run dev
```

Para validar a versão de produção, incluindo o Service Worker:

```sh
npm run build
npm run preview
```

## Publicação

Cada `push` para `main` executa os testes unitários, compila a aplicação com o caminho indicado pelo GitHub Pages e publica o conteúdo de `dist/` através do GitHub Actions. Para reproduzir a publicação localmente, usa `npm run build -- --base /bjj-training/` e `npm run preview -- --base /bjj-training/`.

A aplicação não precisa de servidor de dados, chaves ou conta. Para instalar, abre o endereço no Chrome em Android ou no Safari em iOS e usa «Adicionar ao ecrã principal». Abre a aplicação instalada pela primeira vez com ligação à internet. O funcionamento offline pressupõe que a instalação do Service Worker terminou. Uma ligação HTTP ao IP da rede local serve para testar o layout; a instalação e a cache offline requerem uma origem segura.

## Dados e privacidade

O navegador guarda apenas os ajustes dos planos e a sessão em curso. Uma cópia temporária em `localStorage` protege as gravações pendentes se a página for recarregada. Usa um separador de cada vez. Não há perfil nem histórico de treinos.

**Atualização da versão anterior:** na primeira abertura da nova versão em cada navegador, a aplicação conserva os ajustes da versão ativa de cada treino e a sessão por terminar. Elimina definitivamente os restantes dados locais da aplicação, incluindo o perfil, as medições, o histórico, as notas e as versões inativas. Os ficheiros já exportados ficam fora deste processo.

## Estrutura

- `src/catalog.ts`: 77 fichas e relações de substituição.
- `src/domain.ts`: calendário, planos, etapas, transições da sessão e validação dos dados a preservar.
- `src/store.tsx`: atualização da base de dados local e estado partilhado.
- `src/session.tsx`, `src/plans.tsx`, `src/library.tsx`: execução e edição dos treinos.
- `src/home.tsx`: semana e atividade selecionada.
- `src/main.tsx`, `src/ui.tsx`, `src/style.css`: navegação, componentes e apresentação.

## Testes

```sh
npm test
npx playwright install chromium --only-shell
npm run build
npm run test:e2e
```

Os testes de navegador usam o conteúdo compilado e iniciam uma pré-visualização na porta 4174. Para testar a versão publicada, usa `PLAYWRIGHT_BASE_URL=https://nusbru.github.io/bjj-training/ npm run test:e2e`.

Os testes cobrem a navegação em ecrãs de telemóvel e computador, os três treinos, o jiu-jitsu, as substituições, a retoma da sessão, a utilização offline e a eliminação de dados antigos. Os avisos sonoros dos cronómetros dependem do navegador e podem ficar suspensos com o ecrã bloqueado.

## Créditos

As fotografias ilustrativas locais foram geradas para o projeto, com as exceções abaixo. Onde não há uma demonstração adequada, a aplicação apresenta um guia interativo de posição e execução com mapa muscular. As ilustrações não foram certificadas por um profissional.

- `lateral.webp`: [Side Plank, Jaykayfit](https://commons.wikimedia.org/wiki/File:Side_Plank.jpg), redimensionada e convertida para WebP, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).
- `pushup.webp` e `pushup-demo.webp`: [Liegestuetz02 ani fcm, Frank C. Müller](https://commons.wikimedia.org/wiki/File:Liegestuetz02_ani_fcm.gif), conversão e redimensionamento em WebP, com fotograma estático e temporização adaptada, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
- Mapas musculares: `react-body-highlighter`, GV79, [MIT](public/anatomia.txt). Fontes locais: Manrope e Barlow Condensed, SIL Open Font License.
