let boxes = document.querySelectorAll(".box")
let resetBtn = document.querySelector("#resetBtn")
let newGameBtn = document.querySelector("#new-game")
let msgContainer = document.querySelector(".msg-container")
let msg1 = document.querySelector("#msg1")
let msg2 = document.querySelector("#msg2")

let trunO = true;

let count = 0
let check = false

const winPattern = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
]

const resetGame = () => {
    trunO = true
    enabledBoxes()
    msgContainer.classList.add("hide")
    msg1.classList.add("hide")
    msg2.classList.add("hide")
    check = false
}

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (trunO) {
            box.innerText = "O"
            trunO = false
            box.style.color = "maroon"
        } else {
            box.innerText = "X"
            trunO = true
            box.style.color = "black"
        }
        box.disabled = true
        count++
        checkWinner()
        if (check != true) {
            if (count == 9 && check == false) {
                msgContainer.classList.remove("hide")
                msg2.classList.remove("hide")
                count = 0
            }
        }
        console.log(check)
        console.log(count)
    })
});

const enabledBoxes = (() => {
    for (box of boxes) {
        box.disabled = false
        box.innerText = ""
    }
})
const disabledBoxes = (() => {
    for (box of boxes) {
        box.disabled = true
    }
})

const showWinner = ((winner) => {
    msg1.innerText = `Congratulations the winner is : ${winner} 🥳`
    disabledBoxes()
    msgContainer.classList.remove("hide")
    msg1.classList.remove("hide")
})

const checkWinner = () => {
    for (pattren of winPattern) {
        let pos1val = boxes[pattren[0]].innerText
        let pos2val = boxes[pattren[1]].innerText
        let pos3val = boxes[pattren[2]].innerText
        if (pos1val != "" && pos2val != "" && pos3val != "") {
            if (pos1val === pos2val && pos2val === pos3val) {
                showWinner(pos1val)
                check = true
                count = 0
            }
        }
    }
}


newGameBtn.addEventListener("click", resetGame)
resetBtn.addEventListener("click", resetGame)