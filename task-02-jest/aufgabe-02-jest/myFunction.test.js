const myModule = require("./example/myFunction");

describe("calculateDiscount", () => {
  beforeEach(() => {
    jest.spyOn(myModule, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  // Happy Path
  test("should return correct price with valid inputs", () => {
    expect(myModule.calculateDiscount(100, 20)).toBe(80);
  });

  test("should return correct price when discount is 0", () => {
    expect(myModule.calculateDiscount(100, 0)).toBe(100);
  });

  test("should return 0 when discount is 100", () => {
    expect(myModule.calculateDiscount(100, 100)).toBe(0);
  });

  // Invalid price
  test("should call error and return null when price is negative", () => {
    const result = myModule.calculateDiscount(-10, 20);
    expect(result).toBeNull();
    expect(myModule.error).toHaveBeenCalledWith("Invalid price: must be a non-negative number");
  });

  test("should call error and return null when price is a string", () => {
    const result = myModule.calculateDiscount("abc", 20);
    expect(result).toBeNull();
    expect(myModule.error).toHaveBeenCalledWith("Invalid price: must be a non-negative number");
  });

  // Invalid discount
  test("should call error and return null when discount is negative", () => {
    const result = myModule.calculateDiscount(100, -5);
    expect(result).toBeNull();
    expect(myModule.error).toHaveBeenCalledWith("Invalid discount: must be a number between 0 and 100");
  });

  test("should call error and return null when discount is over 100", () => {
    const result = myModule.calculateDiscount(100, 150);
    expect(result).toBeNull();
    expect(myModule.error).toHaveBeenCalledWith("Invalid discount: must be a number between 0 and 100");
  });
});