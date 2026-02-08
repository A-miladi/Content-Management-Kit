export default function toPersianDigits(value: string) {
  const charCodeZero = "۰".charCodeAt(0);
  return String(value).replace(/[0-9]/g, (w) =>
    String.fromCharCode(w.charCodeAt(0) + charCodeZero - 48)
  );
}

export function toPersianDigitsNumber(value: number | null): number {
  const persianDigits = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
  const persianString = String(value).replace(
    /[0-9]/g,
    (w) => persianDigits[+w]
  );
  return Number(persianString);
}

export const toPersianNumber = (value: string) => {
  const persianDigits = "۰۱۲۳۴۵۶۷۸۹";
  return value.replace(/\d/g, (digit) => persianDigits[parseInt(digit, 10)]);
};
