import ItemDetail from './[itemId]/ItemDetail';

// items 페이지
// - 쿼리 파라미터 `?itemId=...`를 받아 해당 항목의 상세를 렌더링합니다.
// - 동적 라우트 `/items/[itemId]`와는 별도로 쿼리 기반 접근을 지원합니다.
export default function Page({ searchParams }: { searchParams: { itemId?: string } }) {
  const itemId = searchParams.itemId;
  if (!itemId) {
    return (
      <main className="detailWrapper">
        <div className="itemContent center">항목을 찾을 수 없습니다.</div>
      </main>
    );
  }

  return <ItemDetail itemId={itemId} />;
}
