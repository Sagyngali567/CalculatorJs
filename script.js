document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".button");
  const display = document.querySelector(".display");

  let currentInput = "0";

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const value = button.textContent;

      if (value === "C") {
        currentInput = "0";
      } else if (value === "⌫") {
        currentInput = currentInput.slice(0, -1) || "0";
      } else if (value === "=") {
        try {
          let expression = currentInput
            .replace(/×/g, "*")
            .replace(/÷/g, "/")
            .replace(/−/g, "-");

          const result = eval(expression);

          currentInput = result.toString();
        } catch (error) {
          currentInput = "Ошибка";
        }
      } else if (value === "√") {
        currentInput = Math.sqrt(parsddeFloat(currentInput)).toString();
      } else if (value === "x²") {
        currentInput = Math.pow(parseFloat(currentInput), 2).toString();
      } else if (value === "sin") {
        const radians = parseFloat(currentInput) * (Math.PI / 180);
        currentInput = Math.sin(radians).toString();
      } else if (value === "cos") {
        const radians = parseFloat(currentInput) * (Math.PI / 180);
        currentInput = Math.cos(radians).toString();
      } else {
        if (currentInput === "0") {
          currentInput = value;
        } else {
          currentInput += value;
        }
      }
      display.textContent = currentInput;
    });
  });
});
