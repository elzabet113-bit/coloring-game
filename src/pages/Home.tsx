import { Link } from 'react-router-dom';
import { PAGES } from '../pages-list';

export function Home() {
  return (
    <main className="home" dir="rtl">
      <header>
        <div className="brand-mark">🎨</div>
        <h1>لوّن وشارك</h1>
        <p>اختار رسمة وابدأ اللعب!</p>
      </header>
      <div className="grid">
        {PAGES.map(page => (
          <Link key={page.id} to={`/play/${page.id}`} className="page-card">
            <img src={`/pages/${page.id}.svg`} alt={page.name} />
            <span>{page.emoji} {page.name}</span>
          </Link>
        ))}
      </div>
      <p className="home-note">اختار أي جزء من الرسمة واضغط عليه لتلوينه.</p>
    </main>
  );
}