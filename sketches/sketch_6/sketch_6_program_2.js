// Template 6: Switch Statement
let choice = 2249 % 5;
let result = 5156;
switch (choice) {
  case 0:
    result = result + 6249.1464;
    break;
  case 1:
    result = result - 469.9282;
    break;
  case 2:
    result = result * 3785.5143;
    break;
  case 3:
    result = result / 9798;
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