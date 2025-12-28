let userInpOne = document.querySelector(".inpOne");
let userInpTwo = document.querySelector(".inpTwo");
let sum = document.querySelector(".result span");
let resultBtn = document.querySelector(".equals");
let operatorContainer = document.querySelectorAll(".operations button");
let clearBtn = document.querySelector(".clear");
let themeToggleBtn = document.querySelector(".theme-btn");

let selectedOperator = null;

operatorContainer.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    selectedOperator = e.target.textContent;
    // console.log("selected Ope", selectedOperator);
  });
});

resultBtn.addEventListener("click", () => {
    if (
      userInpOne.value.trim() === "" ||
      userInpTwo.value.trim() === "" ||
      !selectedOperator
    ) {
      sum.textContent = "Invalid Input!";
      return;
    }
  let valOne = Number(userInpOne.value);
  let valTwo = Number(userInpTwo.value);


  sumOfNums(valOne, valTwo, selectedOperator);
});

function sumOfNums(v1, v2, operator) {
  let ans;
  switch (operator) {
    case "+":
      ans = v1 + v2;
      break;
    case "−":
      ans = v1 - v2;
      break;
    case "×":
      ans = v1 * v2;
      break;
    case "÷":
      if (v2 === 0) {
        sum.textContent = "ComplexInfinity";
      }
      ans = v1 / v2;
      break;

    default:
      sum.textContent = "Invalid Operator!";
      break;
  }
  sum.textContent = ans;
}

clearBtn.addEventListener("click", () => {
  userInpOne.value = "";
  userInpTwo.value = "";
  sum.textContent = "";
  //   selectedOperator = null;
});

themeToggleBtn.addEventListener("click", ()=>{
    document.body.classList.toggle("dark")
    document.querySelector(".calculator").classList.toggle("dark")
})
