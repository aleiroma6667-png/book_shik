import { notFound } from 'next/navigation';
import { books } from '../../../lib/books';
import Cover from '../../cover';

export const dynamicParams = false; // SSG: беттер тек build кезінде жасалады
export const generateStaticParams = () => books.map(({ id }) => ({ id }));
const find = async (params) => { const { id } = await params; return books.find((b) => b.id === id); };

export async function generateMetadata({ params }) {
  return { title: (await find(params))?.title };
}

export default async function Book({ params }) {
  const b = await find(params);
  if (!b) notFound();
  return (<article className="book">
    <Cover book={b} />
    <div>
      <h1>{b.title}</h1>
      <p>{b.author}</p>
      <p><span className="tag">{b.genre}</span> <span className="tag">{b.year}</span></p>
      <p>{b.about}</p>
      <a className="button" href="/books">Каталогқа оралу</a>
    </div>
  </article>);
}
