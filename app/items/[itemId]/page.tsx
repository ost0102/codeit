import ItemDetail from './ItemDetail';

// Dynamic item page
// - 경로 매개변수 `params.itemId`를 받아 `ItemDetail` 컴포넌트에 전달합니다.
// - `/items/[itemId]` 형태의 라우팅을 처리합니다.
export default function Page({ params }: { params: { itemId: string } }) {
  return <ItemDetail itemId={params.itemId} />;
}
