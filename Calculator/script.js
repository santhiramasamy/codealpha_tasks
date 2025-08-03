// Calculator State Management
class Calculator {
  constructor() {
    this.display = "0";
    this.previousValue = null;
    this.operation = null;
    this.waitingForOperand = false;

    this.displayElement = document.getElementById("display");
    this.operationElement = document.getElementById("operation-display");

    this.init();
  }

  init() {
    this.bindEvents();
    this.updateDisplay();
  }

  bindEvents() {
    // Button click events
    document.addEventListener("click", (e) => {
      if (!e.target.matches("button")) return;

      const { number, operation, action } = e.target.dataset;

      if (number !== undefined) {
        this.inputNumber(number);
      } else if (operation !== undefined) {
        this.inputOperation(operation);
      } else if (action !== undefined) {
        this.handleAction(action);
      }
    });

    // Keyboard events
    document.addEventListener("keydown", (e) => {
      this.handleKeyboard(e);
    });
  }

  handleAction(action) {
    switch (action) {
      case "clear-all":
        this.clearAll();
        break;
      case "clear-entry":
        this.clearEntry();
        break;
      case "backspace":
        this.backspace();
        break;
      case "decimal":
        this.inputDecimal();
        break;
      case "calculate":
        this.calculate();
        break;
    }
  }

  handleKeyboard(event) {
    const { key } = event;

    if (key >= "0" && key <= "9") {
      this.inputNumber(key);
    } else if (key === ".") {
      this.inputDecimal();
    } else if (key === "+") {
      this.inputOperation("+");
    } else if (key === "-") {
      this.inputOperation("-");
    } else if (key === "*") {
      this.inputOperation("×");
    } else if (key === "/") {
      event.preventDefault();
      this.inputOperation("÷");
    } else if (key === "Enter" || key === "=") {
      this.calculate();
    } else if (key === "Escape") {
      this.clearAll(); // AC
    } else if (key === "Backspace") {
      this.backspace();
    } else if (key === "Delete") {
      this.clearEntry(); // CE
    }
  }

  inputNumber(num) {
    if (this.waitingForOperand) {
      this.display = num;
      this.waitingForOperand = false;
    } else {
      this.display = this.display === "0" ? num : this.display + num;
    }
    this.updateDisplay();
  }

  inputOperation(nextOperation) {
    const inputValue = parseFloat(this.display);

    if (this.previousValue === null) {
      this.previousValue = inputValue;
      this.operation = nextOperation;
      this.waitingForOperand = true;
    } else if (this.operation) {
      const currentValue = this.previousValue || 0;
      const newValue = this.performCalculation(
        currentValue,
        inputValue,
        this.operation
      );

      this.display = String(newValue);
      this.previousValue = newValue;
      this.operation = nextOperation;
      this.waitingForOperand = true;
    }

    this.updateDisplay();
  }

  performCalculation(firstValue, secondValue, operation) {
    switch (operation) {
      case "+":
        return firstValue + secondValue;
      case "-":
        return firstValue - secondValue;
      case "×":
        return firstValue * secondValue;
      case "÷":
        return firstValue / secondValue;
      default:
        return secondValue;
    }
  }

  calculate() {
    if (this.previousValue !== null && this.operation) {
      const inputValue = parseFloat(this.display);
      const newValue = this.performCalculation(
        this.previousValue,
        inputValue,
        this.operation
      );

      this.display = String(newValue);
      this.previousValue = null;
      this.operation = null;
      this.waitingForOperand = true;

      this.updateDisplay();
    }
  }

  clearAll() {
    this.display = "0";
    this.previousValue = null;
    this.operation = null;
    this.waitingForOperand = false;
    this.updateDisplay();
  }

  clearEntry() {
    this.display = "0";
    this.updateDisplay();
  }

  backspace() {
    if (this.display.length > 1) {
      this.display = this.display.slice(0, -1);
    } else {
      this.display = "0";
    }
    this.updateDisplay();
  }

  inputDecimal() {
    if (this.waitingForOperand) {
      this.display = "0.";
      this.waitingForOperand = false;
    } else if (this.display.indexOf(".") === -1) {
      this.display = this.display + ".";
    }
    this.updateDisplay();
  }

  formatDisplay(value) {
    if (value.length > 12) {
      const num = parseFloat(value);
      if (num > 999999999999) {
        return num.toExponential(8);
      }
    }
    return value;
  }

  updateDisplay() {
    this.displayElement.textContent = this.formatDisplay(this.display);

    if (this.operation && this.previousValue !== null) {
      this.operationElement.textContent = `${this.previousValue} ${this.operation}`;
    } else {
      this.operationElement.textContent = "";
    }
  }
}

// Initialize calculator when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  new Calculator();
});
