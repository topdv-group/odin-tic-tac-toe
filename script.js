
const allButtons = document.querySelectorAll(".cell")

const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
]

let userX = false;
let userXChoices = []

let user0 = false;
const user0choices = []

function checkWin(userChoices) {

  return winningCombinations.some(combination => {
    
    return combination.every(index => userChoices.includes(index));
  });

}

function PlasyerX()
{

    allButtons.forEach(button =>
    {
        button.addEventListener("click",function()
        {
            var toNumber = parseInt(this.dataset.index,10)

            if(userXChoices.includes(toNumber))return;

            userXChoices.push(toNumber)
            
            var userChoicestr = JSON.stringify(userXChoices)

            if(userXChoices.length >= 3){
                let result = checkWin([2,4,6])

                if(result === true){
                    console.log("winn")
                    userXChoices = []
                    return
                }
                console.log("loose")
                serXChoices = []
                return
                
            }
            

        })
    })
                        
}




PlasyerX();




