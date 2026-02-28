class CustomErrorClass extends Error {
  constructor(message = "Error", code = 500, severity = "low") {
    super(message); // Call the parent constructor
    this.code = code;
    this.severity = severity;
  }
}

export { CustomErrorClass };
