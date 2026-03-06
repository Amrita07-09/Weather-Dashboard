const ticTac = document.querySelector(".ticTac")
const boxes = document.querySelectorAll(".box")
const h1 = document.getElementsByTagName("h1")
const btn = document.getElementById('btn')

let currentPlayer = 'X'
let count = 0;

let winningCond = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]]

function startGame(e){
    if(e.target.className !== 'ticTac'){
        if(e.target.innerText === ""){
            e.target.textContent = currentPlayer
            count++
            winner()
            if(currentPlayer === 'X'){
            currentPlayer = 'O'
            }
            else{
            currentPlayer = 'X'
            }
        }
        if(count === 9){
            h1[0].innerText = `Match Draw`
        }
    }
}

ticTac.addEventListener('click',startGame)

function winner(){
    winningCond.forEach((item)=>{
        let index0 = item[0]
        let index1 = item[1]
        let index2 = item[2]

        let value0 = boxes[index0].innerText
        let value1 = boxes[index1].innerText
        let value2 = boxes[index2].innerText

        if(value0!=="" && value1!=="" && value2!==""){
            if(value0===value1 && value0===value2){
                boxes[index0].style.backgroundColor = "#bdbdbd"
                boxes[index1].style.backgroundColor = "#bdbdbd"
                boxes[index2].style.backgroundColor = "#bdbdbd"
                count = 0;
                h1[0].innerText = `Winner is : ${value0}`
                ticTac.removeEventListener('click',startGame);
            }
        }
    })
}

btn.addEventListener('dblclick',()=>{
    currentPlayer = 'X'
    h1[0].innerText = "Tic Tac Toe"
    boxes.forEach(item =>{
        item.style.backgroundColor = ""
        item.innerText = ""
    })
    ticTac.addEventListener('click',startGame);
})