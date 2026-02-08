export const addCommasNumber = (value: string | number): string => {
  const num = typeof value === "string" ? Number(value) : value;
  if (isNaN(num)) return "";
  const formattedNumber = num.toLocaleString("en-US");
  const persianNumbers = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
  const persianFormattedNumber = formattedNumber.replace(
    /\d/g,
    (match) => persianNumbers[parseInt(match)]
  );

  return persianFormattedNumber;
};
