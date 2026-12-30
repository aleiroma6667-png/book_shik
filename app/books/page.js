import { books } from '../../lib/books';
import { BookGrid } from '../cover';

export const dynamic = 'force-dynamic'; // SSR: HTML әр сұрауда серверде жасалады
export const metadata = { title: 'Каталог | Кітап сөресі' };

export default async function Catalog({ searchParams }) {
  const params = await searchParams;
  const q = String(params.q ?? '').trim();
  const genre = String(params.genre ?? '');
  const lower = (s) => s.toLocaleLowerCase('kk');
  const found = books.filter((b) =>
    (!genre || b.genre === genre) && lower(`${b.title} ${b.author}`).includes(lower(q)));
  const time = new Date().toLocaleTimeString('kk-KZ', { timeZone: 'Asia/Almaty' });

  return (<>
    <h1>Каталог</h1>
    <form action="/books">
      <input name="q" defaultValue={q} placeholder="Атауы немесе авторы" aria-label="Іздеу" />
      <select name="genre" defaultValue={genre} aria-label="Жанр">
        <option value="">Барлық жанр</option>
        {[...new Set(books.map((b) => b.genre))].map((g) => <option key={g}>{g}</option>)}
      </select>
      <button className="button">Іздеу</button>
    </form>
    <p className="muted">Табылды: {found.length}. Бет серверде жасалған уақыт: {time}</p>
    {found.length === 0 ? <p>Ештеңе табылмады. <a href="/books">Іздеуді тазарту</a></p> : (
      <BookGrid books={found} />)}
  </>);
}
