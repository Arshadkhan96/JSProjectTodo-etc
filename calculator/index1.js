document.addEventListener("DOMContentLoaded", function () {
  const resultFiled = document.getElementById("result");

  let currentInput = "";

  function updateResult() {
    resultFiled.value = currentInput;
  }
  function clearInput() {
    currentInput = "";
    updateResult();
  }
  function calculate() {
    try {
      currentInput = eval(currentInput).toString();
      updateResult();
    } catch (error) {
      resultFiled.value = "error";
    }
  }
  for (let i = 0; i <= 9; i++) {
    let a = document.getElementById(`btn${i}`);
    a.addEventListener("click", function () {
      currentInput += i;
      updateResult();
    });
  }

  let b = document.getElementById("btnDot");
  b.addEventListener("click", function () {
    currentInput += ".";
    updateResult();
  });

  document.getElementById("btnAdd").addEventListener("click", function () {
    currentInput += "+";
    updateResult();
  });
  document.getElementById("btnSub").addEventListener("click", function () {
    currentInput += "-";
    updateResult();
  });

  document.getElementById("btnMulti").addEventListener("click", function () {
    currentInput += "*";
    updateResult();
  });

  document.getElementById("btnDivide").addEventListener("click", function () {
    currentInput += "/";
    updateResult();
  });

  document.getElementById("btnEqual").addEventListener("click", calculate);
  // document.getElementById("btnEqual").addEventListener("click",function(){
  //    currentInput+="";
  //    updateResult();
  // })
  document.getElementById("clearAll").addEventListener("click", clearInput);
});
