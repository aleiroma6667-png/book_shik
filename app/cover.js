export default function Cover({ book }) {
  return (
    <div className="cover" style={{ '--c': book.color }} aria-hidden="true">
      <span>{book.title}</span><i /><small>{book.author}</small>
    </div>
  );
}

export function BookGrid({ books }) {
  return (
    <ul className="grid">
      {books.map((b) => (
        <li key={b.id}><a href={`/books/${b.id}`}>
          <Cover book={b} />
          <strong>{b.title}</strong><span>{b.author}</span><span className="muted">{b.genre}, {b.year}</span>
        </a></li>
      ))}
    </ul>
  );
}
