function calculate(op) {
    let n1 = parseFloat(document.getElementById("num1").value);
    let n2 = parseFloat(document.getElementById("num2").value);
    let res;

    if (isNaN(n1) || isNaN(n2)) {
      res = "Please enter numbers!";
    } else {
      if (op === "add") res = n1 + n2;
      if (op === "sub") res = n1 - n2;
      if (op === "mul") res = n1 * n2;
      if (op === "div") {
        res = n2 !== 0 ? (n1 / n2).toFixed(2) : "Error: ÷0";
      }
    }

    document.getElementById("result").innerText = "Result: " + res;
  }