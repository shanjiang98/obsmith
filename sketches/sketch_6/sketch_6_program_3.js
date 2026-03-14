// Template 6: Switch Statement
let choice = 9157 % 5;
let result = 1797;
switch (choice) {
  case 0:
    result = result + 8462;
    break;
  case 1:
    result = result - 8226.0166;
    break;
  case 2:
    result = result * 9351;
    break;
  case 3:
    result = result / 7159.0432;
    break;
  default:
    result = 0;
}
switch (result % 3) {
  case 0:
    result = result + result;
    break;
  case 1:
    result = result - result;
    break;
}