const firstNumber = document.querySelector("#first-number");
const secondNumber = document.querySelector("#second-number");
const result = document.querySelector("#result");

document.querySelectorAll("[data-operation]").forEach((button) => {
  button.addEventListener("click", () => {
    const firstValue = firstNumber.value.trim();
    const secondValue = secondNumber.value.trim();

    if (firstValue === "" || secondValue === "") {
      showError("Введите оба числа");
      return;
    }

    const first = Number(firstValue);
    const second = Number(secondValue);
    const operation = button.dataset.operation;

    if (!Number.isFinite(first) || !Number.isFinite(second)) {
      showError("Введите корректные числа");
      return;
    }

    if (operation === "/" && second === 0) {
      showError("На ноль делить нельзя");
      return;
    }

    let answer;
    switch (operation) {
      case "+":
        answer = first + second;
        break;
      case "-":
        answer = first - second;
        break;
      case "*":
        answer = first * second;
        break;
      case "/":
        answer = first / second;
        break;
    }

    const formattedAnswer = Number.isInteger(answer)
      ? answer.toString()
      : Number(answer.toFixed(10)).toString();

    result.classList.remove("error");
    result.textContent = `Результат: ${formattedAnswer}`;
  });
});

function showError(message) {
  result.classList.add("error");
  result.textContent = message;
}
