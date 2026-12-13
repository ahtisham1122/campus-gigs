const locale = "en-PK";
const currencyNumber = new Intl.NumberFormat(locale);

export const formatDate = (date) =>
  new Date(date).toLocaleDateString(locale, {
    day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
  });

export const formatCurrency = (amount) => `Rs. ${currencyNumber.format(amount)}`;
