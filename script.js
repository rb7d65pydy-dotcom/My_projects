const names = {
  Fajr: "الفجر",
  Sunrise: "الشروق",
  Dhuhr: "الظهر",
  Asr: "العصر",
  Maghrib: "المغرب",
  Isha: "العشاء"
};

const url =
  "https://api.aladhan.com/v1/timingsByCity?city=Kuwait&country=Kuwait&method=9";

fetch(url)
  .then(r => r.json())
  .then(data => {
    const t = data.data.timings;
    const box = document.getElementById("times");
    box.innerHTML = "";
    for (const key in names) {
      const row = document.createElement("div");
      row.className = "prayer";
      row.innerHTML = "<span>" + names[key] + "</span><span>" + t[key] + "</span>";
      box.appendChild(row);
    }
  })
  .catch(() => {
    document.getElementById("times").textContent = "تعذر تحميل الأوقات";
  });