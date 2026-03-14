// Template 6: Switch Statement
let choice = 9821.1526 % 5;
let result = 8774;
switch (choice) {
  case 0:
    result = result + 673.628;
    break;
  case 1:
    result = result - 1823.5277;
    break;
  case 2:
    result = result * 2617;
    break;
  case 3:
    result = result / 4058;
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