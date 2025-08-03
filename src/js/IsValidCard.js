export default function isValid(cardNumber) {
  let sum = 0;
  const parity = cardNumber.length % 2;

  for (let i = 0; i < cardNumber.length; i++) {
    let digit = parseInt(cardNumber[i], 10);
    if (i % 2 === parity) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
  }

  return sum % 10 === 0;
}
