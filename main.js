const date = "202304"; // 1 жовтня 2023 = Q4 2023, але для кварталу використовуємо квартал що закінчується в жовтні (Q3)
const time_period = "q"; // квартал

let mainUrl = new URL(
  "NBUStatService/v1/statdirectory/basindbank",
  "https://bank.gov.ua/",
);

mainUrl.searchParams.append("date", date);
mainUrl.searchParams.append("period", time_period);
mainUrl.searchParams.append("json", "");

console.log(mainUrl.toString());