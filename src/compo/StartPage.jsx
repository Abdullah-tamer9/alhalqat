import { Link } from "react-router-dom";
import hero from "../assets/hero.jpg";

const ACADEMY_NAME = "المتابعة اليومية للحفظ والمراجعة";

export default function StartPage({ teacher }) {
  const today = new Date().toLocaleDateString("ar-EG", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="StartPage" style={{ backgroundImage: `url(${hero})` }}>
      <div className="StartPage-content">
        <h1 className="StartPage-title">{ACADEMY_NAME}</h1>
        {teacher && (
  <p className="StartPage-teacher">
    طلاب الشيخ: <strong>{teacher}</strong>
  </p>
)}
        <p className="StartPage-meta">{today}</p>

        <div className="StartPage-actions">
          <Link to="/today" className="btn btn-success btn-lg">
            حفظ اليوم
          </Link>
          <Link to="/alHalqat" className="btn btn-lg btn-gold-outline">
            الحلقات
          </Link>
        </div>
      </div>
    </div>
  );
}