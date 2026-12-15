import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <h1>404</h1>
      <p>お探しのページは見つかりませんでした。</p>
      <Link href="/">トップページへ戻る</Link>
    </main>
  );
}
