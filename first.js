let boxes = document.querySelectorAll(".box");
let reset = document.querySelector(".reset");

let turnO = true;  // player turn

// Winning Patterns
let winPatterns = [
  [0,1,2],
  [3,4,5],
  [6,7,8],
  [0,3,6],
  [1,4,7],
  [2,5,8],
  [0,4,8],
  [2,4,6]
];

boxes.forEach((box)=>{
  box.addEventListener("click", ()=>{
    if(turnO){
      box.innerText = "O";
      turnO = false;
    }
    else{
      box.innerText = "X";
      turnO = true;
    }
    box.disabled = true;

    checkWinner();
  });
});

function checkWinner() {
  for(let pattern of winPatterns){
    let p1 = boxes[pattern[0]].innerText;
    let p2 = boxes[pattern[1]].innerText;
    let p3 = boxes[pattern[2]].innerText;

    if(p1 !== "" && p1 === p2 && p2 === p3){
      alert(p1 + " Wins!");
      disableAll();
    }
  }
}

function disableAll(){
  boxes.forEach(box => box.disabled = true);
}

reset.addEventListener("click", ()=>{
  boxes.forEach((box)=>{
    box.innerText = "";
    box.disabled = false;
  });
  turnO = true;
});
