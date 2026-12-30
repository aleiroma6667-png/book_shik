'use client';
export default function Error({ reset }) {
  return (<><h1>Бет жүктелмеді</h1><button className="button" onClick={reset}>Қайта көру</button></>);
}
