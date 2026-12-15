const expressionEl = document.getElementById("expression");
const resultEl = document.getElementById("result");
const keypadEl = document.querySelector(".keypad");

const OPERATORS = new Set(["+", "-", "*", "/"]);
const DISPLAY_SYMBOLS = {
  "*": "×",
  "/": "÷",
  "-": "−",
};

let rawExpression = "";
let justEvaluated = false;

function formatExpressionForDisplay(expr) {
  return expr
    .replace(/([+*/])/g, " $1 ")
    .replace(/(^|[+\-*/(])-/g, "$1\u2212")
    .replace(/-/g, " \u2212 ")
    .replace(/\*/g, DISPLAY_SYMBOLS["*"])
    .replace(/\//g, DISPLAY_SYMBOLS["/"])
    .replace(/\s+/g, " ")
    .trim();
}

function updateDisplay(resultText) {
  expressionEl.textContent = formatExpressionForDisplay(rawExpression);
  resultEl.textContent = resultText;
}

function tokenize(expr) {
  const tokens = [];
  let index = 0;

  while (index < expr.length) {
    const ch = expr[index];
    if (ch === " ") {
      index += 1;
      continue;
    }

    if (/[0-9.]/.test(ch)) {
      let numStr = "";
      let dotCount = 0;
      while (index < expr.length && /[0-9.]/.test(expr[index])) {
        if (expr[index] === ".") {
          dotCount += 1;
          if (dotCount > 1) {
            throw new Error("Số thập phân không hợp lệ");
          }
        }
        numStr += expr[index];
        index += 1;
      }
      if (numStr === ".") {
        throw new Error("Số không hợp lệ");
      }
      tokens.push({ type: "number", value: Number(numStr) });
      continue;
    }

    if ("+-*/%()".includes(ch)) {
      tokens.push({ type: "op", value: ch });
      index += 1;
      continue;
    }

    throw new Error("Ký tự không hợp lệ");
  }

  return tokens;
}

// Recursive-descent parser: avoids eval() and respects standard operator precedence.
function evaluateExpressionSafely(expr) {
  const tokens = tokenize(expr);
  if (tokens.length === 0) {
    return 0;
  }

  let pos = 0;

  function peek() {
    return tokens[pos] || null;
  }

  function consume() {
    const token = tokens[pos];
    pos += 1;
    return token;
  }

  function parseExpression() {
    let left = parseTerm();
    while (peek() && peek().type === "op" && (peek().value === "+" || peek().value === "-")) {
      const op = consume().value;
      const right = parseTerm();
      left = op === "+" ? left + right : left - right;
    }
    return left;
  }

  function parseTerm() {
    let left = parseUnary();
    while (peek() && peek().type === "op" && (peek().value === "*" || peek().value === "/")) {
      const op = consume().value;
      const right = parseUnary();
      if (op === "/") {
        if (right === 0) {
          throw new Error("Không thể chia cho 0");
        }
        left /= right;
      } else {
        left *= right;
      }
    }
    return left;
  }

  function parseUnary() {
    if (peek() && peek().type === "op" && (peek().value === "+" || peek().value === "-")) {
      const op = consume().value;
      const value = parseUnary();
      return op === "-" ? -value : value;
    }
    return parsePostfix();
  }

  function parsePostfix() {
    let value = parsePrimary();
    while (peek() && peek().type === "op" && peek().value === "%") {
      consume();
      value /= 100;
    }
    return value;
  }

  function parsePrimary() {
    const token = peek();
    if (!token) {
      throw new Error("Biểu thức chưa hoàn chỉnh");
    }

    if (token.type === "number") {
      consume();
      return token.value;
    }

    if (token.type === "op" && token.value === "(") {
      consume();
      const inner = parseExpression();
      const closing = peek();
      if (!closing || closing.type !== "op" || closing.value !== ")") {
        throw new Error("Thiếu dấu ngoặc đóng");
      }
      consume();
      return inner;
    }

    throw new Error("Cú pháp biểu thức không hợp lệ");
  }

  const result = parseExpression();
  if (pos < tokens.length) {
    throw new Error("Cú pháp biểu thức không hợp lệ");
  }
  if (!Number.isFinite(result)) {
    throw new Error("Kết quả vượt giới hạn");
  }
  return Number(result.toPrecision(12));
}

function getLastNumberSegment(expr) {
  const parts = expr.split(/[+\-*/()%]/);
  return parts[parts.length - 1];
}

function appendValue(value) {
  if (justEvaluated) {
    if (/[0-9.(]/.test(value)) {
      rawExpression = "";
    }
    justEvaluated = false;
  }

  const lastChar = rawExpression.slice(-1);

  if (value === ".") {
    const currentNum = getLastNumberSegment(rawExpression);
    if (currentNum.includes(".")) {
      return;
    }
    if (rawExpression === "" || OPERATORS.has(lastChar) || lastChar === "(") {
      rawExpression += "0.";
    } else if (lastChar === ")" || lastChar === "%") {
      rawExpression += "*0.";
    } else {
      rawExpression += ".";
    }
    updateDisplay(rawExpression);
    return;
  }

  if (OPERATORS.has(value)) {
    if (rawExpression === "") {
      if (value === "-") {
        rawExpression = "-";
        updateDisplay("-");
      }
      return;
    }
    if (OPERATORS.has(lastChar)) {
      rawExpression = rawExpression.slice(0, -1) + value;
    } else if (lastChar === "(" && value !== "-") {
      return;
    } else {
      rawExpression += value;
    }
    updateDisplay(resultEl.textContent);
    return;
  }

  if (value === "%") {
    if (rawExpression === "" || OPERATORS.has(lastChar) || lastChar === "(") {
      return;
    }
    rawExpression += "%";
    updateDisplay(resultEl.textContent);
    return;
  }

  if (lastChar === ")" || lastChar === "%") {
    rawExpression += `*${value}`;
  } else {
    rawExpression += value;
  }
  updateDisplay(resultEl.textContent);
}

function insertParenthesis() {
  if (justEvaluated) {
    rawExpression = "";
    justEvaluated = false;
  }

  const openCount = (rawExpression.match(/\(/g) || []).length;
  const closeCount = (rawExpression.match(/\)/g) || []).length;
  const lastChar = rawExpression.slice(-1);

  if (rawExpression === "" || OPERATORS.has(lastChar) || lastChar === "(") {
    rawExpression += "(";
  } else if (openCount > closeCount && (/[0-9)%]/.test(lastChar))) {
    rawExpression += ")";
  } else {
    rawExpression += "*(";
  }
  updateDisplay(resultEl.textContent);
}

function clearAll() {
  rawExpression = "";
  justEvaluated = false;
  updateDisplay("0");
}

function deleteLastChar() {
  if (justEvaluated) {
    clearAll();
    return;
  }
  rawExpression = rawExpression.slice(0, -1);
  updateDisplay(rawExpression === "" ? "0" : resultEl.textContent);
}

function calculateResult() {
  if (rawExpression === "") {
    updateDisplay("0");
    return;
  }

  try {
    const evaluated = evaluateExpressionSafely(rawExpression);
    const formatted = String(evaluated);
    updateDisplay(formatted);
    rawExpression = formatted;
    justEvaluated = true;
  } catch (error) {
    updateDisplay(error.message === "Không thể chia cho 0" ? "Lỗi: / 0" : "Lỗi");
    rawExpression = "";
    justEvaluated = true;
  }
}

keypadEl.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) {
    return;
  }

  const { action, value } = button.dataset;
  if (action === "clear") {
    clearAll();
  } else if (action === "parens") {
    insertParenthesis();
  } else if (action === "equals") {
    calculateResult();
  } else if (value) {
    appendValue(value);
  }
});

document.addEventListener("keydown", (event) => {
  const { key } = event;
  if (/^[0-9.]$/.test(key) || OPERATORS.has(key) || key === "%") {
    event.preventDefault();
    appendValue(key);
  } else if (key === "(" || key === ")") {
    event.preventDefault();
    if (justEvaluated) {
      rawExpression = "";
      justEvaluated = false;
    }
    rawExpression += key;
    updateDisplay(resultEl.textContent);
  } else if (key === "Enter" || key === "=") {
    event.preventDefault();
    calculateResult();
  } else if (key === "Backspace") {
    event.preventDefault();
    deleteLastChar();
  } else if (key === "Escape" || key === "Delete" || key.toLowerCase() === "c") {
    event.preventDefault();
    clearAll();
  }
});

clearAll();
