const fibonacci = function(count) {
  if (typeof count !== "number" || count <= 0 || !Number.isInteger(count)) {
    return "OOPS";
  }

  let a = 0;
  let b = 1;

  for (let i = 2; i <= count; i++) {
    const c = a + b;
    a = b;
    b = c;
  }

  return b;
};

// Do not edit below this line
module.exports = fibonacci;
