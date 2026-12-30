function greet(name) {
  const message = "Hello";
  if (!name || typeof name !== "string") {
    throw new Error("Name must be a valid string");
  }

  return `Hello, ${name}!`;
}

module.exports = greet;