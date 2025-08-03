import isValid from "../IsValidCard";

const dataList = [
  ["4539299559417523634", true],
  ["2720996538014113", true],
  ["3709052931821340602", false],
  ["6011688015540061", true],
  ["3532937244018", false],
];

describe("isValid", () => {
  test.each(dataList)(
    "Card number %s validity should be %s",
    (cardNum, expected) => {
      expect(isValid(cardNum)).toBe(expected);
    },
  );
});
