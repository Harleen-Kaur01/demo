import sum from "./sum.js";

describe("tests for sum",()=>{
    test("sum of 2 and 2", () => {
    expect(sum(2, 2)).toBe(4);
});
test("sum of -5 and -5", () => {
    expect(sum(-5, -5)).toBe(-10);
});
});

