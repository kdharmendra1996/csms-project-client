const numberRegex = /[0-9]/;
const lowercaseRegex = /[a-z]/;
const uppercaseRegex = /[A-Z]/;
const specialCharRegex = /[-+_!@#$%^&*.,?]/;

function isNumber(value) {
  return numberRegex.test(value || "");
}

function isLowercaseChar(value) {
  return lowercaseRegex.test(value || "");
}

function isUppercaseChar(value) {
  return uppercaseRegex.test(value || "");
}

function isSpecialChar(value) {
  return specialCharRegex.test(value || "");
}

function minLength(value) {
  return (value || "").length > 7;
}

export { isNumber, isLowercaseChar, isUppercaseChar, isSpecialChar, minLength };
