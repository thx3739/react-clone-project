import { Link } from "react-router";
import EmptyMessage from "../components/common/EmptyMessage";

function NotFoundPage({ message = "페이지를 찾을 수 없어요." }) {
 return (
  <main className="pt-header">
   <div className="flex flex-col items-center gap-6 py-40">
    <EmptyMessage message={message} />
    <Link
     to="/"
     className="flex h-10 items-center rounded-md bg-detail-text
      px-4 tracking-detail text-on-primary"
    >
     메인으로
    </Link>
   </div>
  </main>
 );
}

export default NotFoundPage;
