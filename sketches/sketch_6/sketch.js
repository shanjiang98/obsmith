// Template 6: Switch Statement
let choice = numberLiteral % 5;
let result = numberLiteral;

switch (choice) {
  case 0:
    result = result + numberLiteral;
    break;
  case 1:
    result = result - numberLiteral;
    break;
  case 2:
    result = result * numberLiteral;
    break;
  case 3:
    result = result / numberLiteral;
    break;
  default:
    result = 0;
}

switch (numberReference % 3) {
    case 0:
        result = result + numberReference;
        break;
    case 1:
        result = result - numberReference;
        break;
}
