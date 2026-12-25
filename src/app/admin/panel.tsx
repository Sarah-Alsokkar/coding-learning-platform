"use client";

import { useEffect, useState } from "react";
import {
  BookOpen,
  CircleHelp,
  Languages,
  Layers3,
  Plus,
  Save,
  Settings2,
} from "lucide-react";

type AdminSettings = {
  siteName: string;
  tagline: string;
  logoUrl: string;
  currency: string;
};

type CatalogItem = { name: string; detail: string };

const tabs = [
  { id: "identity", label: "هوية الموقع", icon: Settings2 },
  { id: "plans", label: "الاشتراكات والأسعار", icon: Layers3 },
  { id: "languages", label: "لغات البرمجة", icon: Languages },
  { id: "content", label: "الدورات والأسئلة", icon: BookOpen },
] as const;

type TabId = (typeof tabs)[number]["id"];

const initialSettings: AdminSettings = {
  siteName: "مدار",
  tagline: "تعلّم البرمجة خطوة بخطوة",
  logoUrl: "",
  currency: "USD",
};

const initialPlans: CatalogItem[] = [
  { name: "المجاني", detail: "0$ شهريًا · وصول إلى أساسيات التعلّم" },
  { name: "المتعلّم", detail: "9$ شهريًا · جميع المسارات والتمارين" },
];

const initialLanguages: CatalogItem[] = [
  { name: "Python", detail: "نشطة · 8 دورات" },
  { name: "JavaScript", detail: "نشطة · 6 دورات" },
  { name: "HTML + CSS", detail: "نشطة · 4 دورات" },
];

const initialContent: CatalogItem[] = [
  { name: "أساسيات HTML و CSS", detail: "دورة · 12 درسًا · 36 سؤالًا" },
  { name: "مقدمة إلى Python", detail: "دورة · 10 دروس · 28 سؤالًا" },
  { name: "أسئلة المراجعة", detail: "مكتبة أسئلة · 64 سؤالًا" },
];

export default function AdminPanel() {
  const [activeTab, setActiveTab] = useState<TabId>("identity");
  const [settings, setSettings] = useState(initialSettings);
  const [plans, setPlans] = useState(initialPlans);
  const [languages, setLanguages] = useState(initialLanguages);
  const [content, setContent] = useState(initialContent);
  const [notice, setNotice] = useState("المسودات تُحفظ في هذا المتصفح فقط.");

  useEffect(() => {
    const storedDraft = window.localStorage.getItem("madar-admin-draft");
    if (!storedDraft) return;

    try {
      const draft = JSON.parse(storedDraft) as {
        settings?: AdminSettings;
        plans?: CatalogItem[];
        languages?: CatalogItem[];
        content?: CatalogItem[];
      };
      if (draft.settings) setSettings(draft.settings);
      if (draft.plans) setPlans(draft.plans);
      if (draft.languages) setLanguages(draft.languages);
      if (draft.content) setContent(draft.content);
      setNotice("تم استرجاع مسودتك المحلية.");
    } catch {
      window.localStorage.removeItem("madar-admin-draft");
    }
  }, []);

  function updateSetting(key: keyof AdminSettings, value: string) {
    setSettings((current) => ({ ...current, [key]: value }));
    setNotice("لديك تغييرات غير محفوظة.");
  }

  function updateItem(
    items: CatalogItem[],
    setItems: (nextItems: CatalogItem[]) => void,
    index: number,
    key: keyof CatalogItem,
    value: string,
  ) {
    setItems(items.map((item, itemIndex) => itemIndex === index ? { ...item, [key]: value } : item));
    setNotice("لديك تغييرات غير محفوظة.");
  }

  function addItem(
    items: CatalogItem[],
    setItems: (nextItems: CatalogItem[]) => void,
    label: string,
    detail: string,
  ) {
    setItems([...items, { name: label, detail }]);
    setNotice("لديك تغييرات غير محفوظة.");
  }

  function saveDraft() {
    window.localStorage.setItem(
      "madar-admin-draft",
      JSON.stringify({ settings, plans, languages, content }),
    );
    setNotice("حُفظت المسودة على هذا الجهاز فقط، وليست في قاعدة البيانات.");
  }

  return (
    <section className="admin-layout" id="settings" aria-label="إعدادات المنصة">
      <nav className="admin-tabs" aria-label="أقسام الإدارة">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            className={`admin-tab${activeTab === id ? " active" : ""}`}
            key={id}
            onClick={() => setActiveTab(id)}
            type="button"
          >
            <Icon />{label}
          </button>
        ))}
      </nav>

      <div className="admin-content">
        {activeTab === "identity" && (
          <>
            <h2>هوية الموقع</h2>
            <p>الاسم والشعار اللذان يظهران للمتعلمين.</p>
            <div className="form-grid">
              <div className="field"><label htmlFor="site-name">اسم الموقع</label><input id="site-name" value={settings.siteName} onChange={(event) => updateSetting("siteName", event.target.value)} /></div>
              <div className="field"><label htmlFor="site-currency">عملة الأسعار</label><select id="site-currency" value={settings.currency} onChange={(event) => updateSetting("currency", event.target.value)}><option value="USD">دولار أمريكي · USD</option><option value="EUR">يورو · EUR</option><option value="TRY">ليرة تركية · TRY</option><option value="SAR">ريال سعودي · SAR</option></select></div>
              <div className="field full"><label htmlFor="site-tagline">الوصف القصير</label><input id="site-tagline" value={settings.tagline} onChange={(event) => updateSetting("tagline", event.target.value)} /></div>
              <div className="field full"><label htmlFor="logo-url">رابط الشعار</label><input id="logo-url" dir="ltr" placeholder="/brand/logo.svg" value={settings.logoUrl} onChange={(event) => updateSetting("logoUrl", event.target.value)} /></div>
            </div>
          </>
        )}

        {activeTab === "plans" && (
          <>
            <h2>الاشتراكات والأسعار</h2>
            <p>مسودات الخطط والأسعار المعروضة للمتعلمين.</p>
            <div className="manage-list">
              {plans.map((plan, index) => (
                <div className="manage-row" key={`${plan.name}-${index}`}>
                  <div className="form-grid" style={{ flex: 1 }}>
                    <div className="field"><label htmlFor={`plan-name-${index}`}>اسم الخطة</label><input id={`plan-name-${index}`} value={plan.name} onChange={(event) => updateItem(plans, setPlans, index, "name", event.target.value)} /></div>
                    <div className="field"><label htmlFor={`plan-detail-${index}`}>الوصف والسعر</label><input id={`plan-detail-${index}`} value={plan.detail} onChange={(event) => updateItem(plans, setPlans, index, "detail", event.target.value)} /></div>
                  </div>
                </div>
              ))}
            </div>
            <button className="row-action" type="button" onClick={() => addItem(plans, setPlans, "خطة جديدة", "أدخل وصف السعر والمزايا") }><Plus size={14} /> إضافة خطة</button>
          </>
        )}

        {activeTab === "languages" && (
          <>
            <h2>لغات البرمجة</h2>
            <p>إدارة اللغات التي يمكن بناء مسارات تعليمية لها.</p>
            <div className="manage-list">
              {languages.map((language, index) => (
                <div className="manage-row" key={`${language.name}-${index}`}>
                  <div className="form-grid" style={{ flex: 1 }}>
                    <div className="field"><label htmlFor={`language-name-${index}`}>اللغة</label><input id={`language-name-${index}`} value={language.name} onChange={(event) => updateItem(languages, setLanguages, index, "name", event.target.value)} /></div>
                    <div className="field"><label htmlFor={`language-detail-${index}`}>الحالة والدورات</label><input id={`language-detail-${index}`} value={language.detail} onChange={(event) => updateItem(languages, setLanguages, index, "detail", event.target.value)} /></div>
                  </div>
                </div>
              ))}
            </div>
            <button className="row-action" type="button" onClick={() => addItem(languages, setLanguages, "لغة جديدة", "غير نشطة · 0 دورات")}><Plus size={14} /> إضافة لغة</button>
          </>
        )}

        {activeTab === "content" && (
          <>
            <h2>الدورات والأسئلة</h2>
            <p>نظرة أولية على محتوى التعلّم الذي ستديره.</p>
            <div className="manage-list">
              {content.map((entry, index) => (
                <div className="manage-row" key={`${entry.name}-${index}`}>
                  <div className="form-grid" style={{ flex: 1 }}>
                    <div className="field"><label htmlFor={`content-name-${index}`}>العنوان</label><input id={`content-name-${index}`} value={entry.name} onChange={(event) => updateItem(content, setContent, index, "name", event.target.value)} /></div>
                    <div className="field"><label htmlFor={`content-detail-${index}`}>النوع والتفاصيل</label><input id={`content-detail-${index}`} value={entry.detail} onChange={(event) => updateItem(content, setContent, index, "detail", event.target.value)} /></div>
                  </div>
                </div>
              ))}
            </div>
            <button className="row-action" type="button" onClick={() => addItem(content, setContent, "محتوى جديد", "دورة · أضف الدروس والأسئلة لاحقًا")}><Plus size={14} /> إضافة عنصر</button>
            <div className="admin-intro" style={{ margin: "18px 0 0" }}><CircleHelp /><div><strong>مصمم ليتوسع إلى محرر محتوى</strong><p>مخطط قاعدة البيانات يدعم الدورات والدروس والأسئلة وحالات النشر، لكن محرر الأسئلة التفصيلي يحتاج واجهات التحقق والحفظ والصلاحيات.</p></div></div>
          </>
        )}

        <div className="admin-save-row">
          <span>{notice}</span>
          <button className="button-primary" type="button" onClick={saveDraft}><Save />حفظ المسودة</button>
        </div>
      </div>
    </section>
  );
}
