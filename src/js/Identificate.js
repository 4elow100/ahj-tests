export default function getCardSystem(cardNumber) {
  const num = cardNumber.replace(/\D/g, "");

  if (/^4/.test(num)) return "visa";
  if (/^(5[1-5]|222[1-9]|22[3-9]\d|2[3-6]\d{2}|27[01]\d|2720)/.test(num))
    return "mastercard";
  if (/^3[47]/.test(num)) return "amex";
  if (
    /^6011|^65|^64[4-9]|^622(12[6-9]|1[3-9]\d|[2-8]\d{2}|9([0-1]\d|2[0-5]))/.test(
      num,
    )
  )
    return "discover";
  if (/^35(2[89]|[3-8][0-9])/.test(num)) return "jcb";
  if (/^3(0[0-5]|[68])/.test(num)) return "diners_club";
  if (/^220[0-4]/.test(num)) return "mir";
  return false;
}
