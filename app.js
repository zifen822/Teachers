const OWNER_NAME = "زينة علي فنيس";
const LAST_UPDATE = "2026-01-22";

const DATA = {
  guides: [
    { title: "الدليل التنظيمي للمدرسة", desc: "مرجع تنظيمي وتشغيلي", url: "#", status: "updated" },
    { title: "لوائح الاختبارات", desc: "السياسات والضوابط المعتمدة", url: "#", status: "" },
    { title: "سياسة الانضباط المدرسي", desc: "إجراءات ومتابعة السلوك", url: "#", status: "new" },
  ],
  platforms: [
    { title: "الدعم الموحّد (IAM)", desc: "نفاذ موحّد لبوابات الوزارة", url: "https://iam.moe.gov.sa", status: "" },
    { title: "مدرستي", desc: "التعليم الإلكتروني وإدارة الفصول", url: "https://schools.madrasati.sa", status: "" },
    { title: "نور", desc: "معلومات الطالب والقبول", url: "https://noor.moe.gov.sa", status: "" },
    { title: "قناة عين", desc: "بث تعليمي ومكتبة فيديو", url: "https://www.ientv.edu.sa", status: "" },
    { title: "حضوري", desc: "الحضور والانصراف", url: "https://hather-ui.moe.gov.sa", status: "" },
    { title: "فارس الخدمة الذاتية", desc: "لمنسوبي التعليم", url: "https://sshr.moe.gov.sa", status: "" },
    { title: "Outlook البريد الإلكتروني", desc: "الدخول إلى البريد عبر الويب", url: "https://outlook.office.com", status: "" },
    { title: "Microsoft Forms", desc: "نماذج واستبانات وأنشطة", url: "https://forms.office.com", status: "new" },
    { title: "Microsoft Teams", desc: "اجتماعات ودروس افتراضية", url: "https://teams.microsoft.com", status: "" },
  ],
  support: [
    { title: "ملفات وسجلات المدير", desc: "ملفات تشغيلية حساسة — وصول محدود", url: "#", status: "updated", private: true },
    { title: "سجلات المدرسة", desc: "مجلدات تتبع وتشغيل — وصول محدود", url: "#", status: "updated", private: true },
    { title: "بوابة أعمال الاختبارات", desc: "تنظيم أعمال الاختبارات", url: "#", status: "updated" },
    { title: "تقييم الأداء الوظيفي", desc: "تخطيط ومراجعة وتقييم", url: "#", status: "" },
    { title: "استمارة دعم وتطوير المعلم", desc: "زيارة معلم — توثيق الدعم", url: "#", status: "updated" },
  ]
};

function badgeHTML(item){
  const badges = [];
  if (item.private) badges.push(`<span class="badge lock">وصول محدود</span>`);
  if (item.status === "new") badges.push(`<span class="badge new">جديد</span>`);
  if (item.status === "updated") badges.push(`<span class="badge updated">محدّث</span>`);
  return badges.length ? `<div class="badges">${badges.join("")}</div>` : "";
}

function cardHTML(item){
  return `
    <a class="card" href="${item.url}" target="_blank" rel="noopener">
      <div class="card__top">
        <div>
          <div class="card__title">${item.title}</div>
          <div class="card__desc">${item.desc || ""}</div>
        </div>
        ${badgeHTML(item)}
      </div>
    </a>
  `.trim();
}

function renderSection(list, el){
  el.innerHTML = list.map(cardHTML).join("\n");
}

document.getElementById("ownerName").textContent = OWNER_NAME;
document.getElementById("lastUpdate").textContent = `آخر تحديث: ${LAST_UPDATE}`;

renderSection(DATA.guides, document.getElementById("guidesGrid"));
renderSection(DATA.platforms, document.getElementById("platformsGrid"));
renderSection(DATA.support, document.getElementById("supportGrid"));

const all = [...DATA.guides, ...DATA.platforms, ...DATA.support];
const newCount = all.filter(x => x.status === "new" || x.status === "updated").length;
document.getElementById("newCount").textContent = String(newCount);

const banner = document.getElementById("banner");
document.getElementById("hideBanner").addEventListener("click", () => {
  banner.classList.add("hidden");
  localStorage.setItem("hideBanner", "1");
});
if (localStorage.getItem("hideBanner") === "1") banner.classList.add("hidden");

const vKey = "teachers_visits";
const current = Number(localStorage.getItem(vKey) || "0") + 1;
localStorage.setItem(vKey, String(current));
document.getElementById("visits").textContent = `أنت الزائر رقم ${current}`;
document.getElementById("visitorFooter").textContent = `أنت الزائر رقم ${current}`;

const search = document.getElementById("search");
search.addEventListener("input", () => {
  const q = search.value.trim().toLowerCase();
  const filter = (arr) => q
    ? arr.filter(x => (x.title||"").toLowerCase().includes(q) || (x.desc||"").toLowerCase().includes(q))
    : arr;

  renderSection(filter(DATA.guides), document.getElementById("guidesGrid"));
  renderSection(filter(DATA.platforms), document.getElementById("platformsGrid"));
  renderSection(filter(DATA.support), document.getElementById("supportGrid"));
});
