const WIN_COMBOS = [
  [0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]
];

let board = Array(9).fill('');
let human = 'X';
let computer = 'O';
let current = 'X';

const statusEl = document.getElementById('status');
const cells = Array.from(document.querySelectorAll('.cell'));
const btnX = document.getElementById('chooseX');
const btnO = document.getElementById('chooseO');
const restart = document.getElementById('restart');

function setStatus(text){ statusEl.textContent = text }

function render(){
  cells.forEach((c,i)=>{
    c.textContent = board[i] || '';
    c.classList.toggle('disabled', !!board[i]);
  });
}

function isWinner(b, s){
  return WIN_COMBOS.some(combo => combo.every(i => b[i] === s));
}

function availableMoves(b){
  return b.map((v,i)=>v?null:i).filter(v=>v!==null);
}

function minimax(b, player){
  if(isWinner(b, computer)) return {score: 1};
  if(isWinner(b, human)) return {score: -1};
  const moves = availableMoves(b);
  if(moves.length === 0) return {score: 0};

  const isMax = player === computer;
  let best = isMax? {score:-Infinity} : {score:Infinity};

  for(const m of moves){
    b[m] = player;
    const result = minimax(b, player === computer ? human : computer);
    b[m] = '';
    result.index = m;

    if(isMax){
      if(result.score > best.score) best = result;
    } else {
      if(result.score < best.score) best = result;
    }
  }
  return best;
}

function computerMove(){
  const mv = minimax(board.slice(), computer);
  if(mv && typeof mv.index === 'number') return mv.index;
  const moves = availableMoves(board);
  return moves[0];
}

function humanPlay(i){
  if(board[i] || isWinner(board, human) || isWinner(board, computer)) return;
  board[i] = human;
  current = computer;
  render();
  checkGameState();
  if(!isWinner(board, human) && availableMoves(board).length) {
    setTimeout(()=>{
      const cm = computerMove();
      board[cm] = computer;
      current = human;
      render();
      checkGameState();
    }, 300);
  }
}

function checkGameState(){
  if(isWinner(board, human)){
    setStatus('You win!');
    return;
  }
  if(isWinner(board, computer)){
    setStatus('Computer wins.');
    return;
  }
  if(availableMoves(board).length === 0){
    setStatus("It's a draw.");
    return;
  }
  setStatus((current === human)? 'Your turn' : 'Computer thinking...');
}

cells.forEach((c,i)=>c.addEventListener('click', ()=> humanPlay(i)));

btnX.addEventListener('click', ()=>{
  human = 'X'; computer = 'O'; current = 'X';
  btnX.classList.add('active'); btnO.classList.remove('active');
  reset();
});
btnO.addEventListener('click', ()=>{
  human = 'O'; computer = 'X'; current = 'X';
  btnO.classList.add('active'); btnX.classList.remove('active');
  reset();
});

restart.addEventListener('click', reset);

function reset(){
  board = Array(9).fill('');
  render();
  setStatus('Your turn');
  // if human is O, and X goes first, let computer play first move
  if(human === 'O'){
    setStatus('Computer thinking...');
    setTimeout(()=>{
      const move = computerMove();
      board[move] = computer;
      render();
      setStatus('Your turn');
    }, 300);
  }
}

// initial
btnX.classList.add('active');
reset();
