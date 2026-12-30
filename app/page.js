import { books } from '../lib/books';
import Cover, { BookGrid } from './cover';

export default function Home() {
  return (<>
    <section className="hero">
      <div>
        <h1>Келесі оқитын кітабыңызды табыңыз</h1>
        <p>Қазақ және әлем әдебиетінен таңдаулы кітаптар.</p>
        <form action="/books">
          <input name="q" placeholder="Атауы немесе авторы" aria-label="Іздеу" />
          <button className="button gold">Іздеу</button>
        </form>
      </div>
      <div className="fan">
        {books.slice(0, 3).map((b) => <a key={b.id} href={`/books/${b.id}`} aria-label={b.title}><Cover book={b} /></a>)}
      </div>
    </section>
    <h2>Барлық кітаптар</h2>
    <BookGrid books={books} />
  </>);
}
