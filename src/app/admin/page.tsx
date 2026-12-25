import Link from "next/link";
import { ArrowLeft, Bell, ShieldAlert } from "lucide-react";
import AdminPanel from "./panel";

export default function AdminPage() {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <Link className="brand" href="/" aria-label="مدار، الصفحة الرئيسية">
          <span className="brand-mark">م</span>
          <span className="brand-name">مدار<span className="brand-caption">مساحة تعلّم البرمجة</span></span>
        </Link>
        <div className="nav-label">مساحة التعلّم</div>
        <nav className="nav-list" aria-label="التنقل الرئيسي">
          <Link className="nav-item" href="/"><ArrowLeft />العودة للتعلّم</Link>
        </nav>
        <div className="sidebar-bottom"><div className="nav-label">الإدارة</div><nav className="nav-list"><a className="nav-item active" href="#settings"><Bell />إعدادات المنصة</a></nav></div>
      </aside>
      <main className="main-area">
        <header className="topbar"><div className="breadcrumb"><Link href="/">مدار</Link><span>/</span><strong>لوحة الإدارة</strong></div><div className="top-actions"><span className="avatar" aria-label="المدير">م</span></div></header>
        <div className="page-heading"><div><h1>إدارة المنصة</h1><p>تحكّم في هوية مدار ومحتوى التعلّم.</p></div></div>
        <div className="admin-intro"><ShieldAlert /><div><strong>لوحة تأسيسية للمعاينة</strong><p>هذه الواجهة لا تحفظ التغييرات بعد. قبل تشغيلها لمديرين حقيقيين، أضف تسجيل الدخول والتحقق من صلاحية ADMIN وربط الحفظ بقاعدة البيانات.</p></div></div>
        <AdminPanel />
        <div className="mobile-bottom-nav"><Link href="/"><ArrowLeft /><span>التعلّم</span></Link><a className="active" href="#settings"><Bell /><span>الإدارة</span></a></div>
      </main>
    </div>
  );
}
