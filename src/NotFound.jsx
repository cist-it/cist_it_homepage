import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-16 text-center">
      <h1 className="font-mono text-6xl sm:text-7xl font-extrabold tracking-tight text-gray-900">
        404
      </h1>
      <p className="mt-1 font-mono text-sm font-bold tracking-[0.25em] text-rose-600 uppercase">
        NOT FOUND
      </p>

      <p className="mt-5 text-base font-medium text-gray-800">
        ページが見つかりませんでした
      </p>
      <p className="mt-2 text-sm text-gray-600">
        お探しのページは一時的にアクセスができない状況にあるか、移動もしくは削除された可能性があります。
      </p>

      <div className="mt-8">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 rounded-md bg-gray-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-gray-800 transition-colors"
        >
          <span>← トップページへ戻る</span>
        </Link>
      </div>
    </main>
  );
}