import getCardSystem from "../Identificate";

const dataList = [
  ["4539299559417523634", "visa"],
  ["2720996538014113", "mastercard"],
  ["370905293180602", "amex"],
  ["6011688015540061", "discover"],
  ["3532937215050018", "jcb"],
  ["36058940482223", "diners_club"],
  ["2200000000000053", "mir"],
];

describe("getCardSystem", () => {
  test.each(dataList)(
    "Card number %s should be identified as %s",
    (cardNum, expected) => {
      expect(getCardSystem(cardNum)).toBe(expected);
    },
  );
});
