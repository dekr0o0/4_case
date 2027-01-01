const firstNumber = document.querySelector("#first-number");
const secondNumber = document.querySelector("#second-number");
const result = document.querySelector("#result");

function sum(first, second) {
  return first + second;
}

function difference(first, second) {
  return first - second;
}

function product(first, second) {
  return first * second;
}

function division(first, second) {
  if (second === 0) {
    throw new Error("На ноль делить нельзя");
  }

  return first / second;
}

function isNumeric(value) {
  return /^[-+]?(?:\d+|\d*[.,]\d+)(?:[eE][-+]?\d+)?$/.test(value.trim());
}

document.querySelectorAll("[data-operation]").forEach((button) => {
  button.addEventListener("click", () => {
    const firstValue = firstNumber.value.trim();
    const secondValue = secondNumber.value.trim();

    if (firstValue === "" || secondValue === "") {
      showError("Введите оба числа");
      return;
    }

    if (!isNumeric(firstValue) || !isNumeric(secondValue)) {
      showError("Введите цифры, а не текст");
      return;
    }

    const first = Number(firstValue.replace(",", "."));
    const second = Number(secondValue.replace(",", "."));
    const operation = button.dataset.operation;

    if (!Number.isFinite(first) || !Number.isFinite(second)) {
      showError("Введите корректные числа");
      return;
    }

    const operations = {
      "+": sum,
      "-": difference,
      "*": product,
      "/": division,
    };

    let answer;

    try {
      answer = operations[operation](first, second);
    } catch (error) {
      showError(error.message);
      return;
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
