"use client";

import Image from 'next/image';
import { useRef, useState } from 'react';

// ItemDetail 컴포넌트
// - `itemId`(URL 파라미터)를 받아 항목의 상세 정보를 렌더링합니다.
// - 내부적으로는 다음 기능을 제공합니다:
//   - `todoText`: 전달받은 `itemId`를 디코딩하여 화면에 표시
//   - 사진 선택 및 미리보기 업로드(브라우저에서 생성된 Object URL 사용)
//   - 메모 입력을 위한 textarea
//   - 수정 토글 및 삭제(로컬 상태 초기화)
export default function ItemDetail({ itemId }: { itemId: string }) {
  // URL로 전달된 itemId 디코딩 (한글/특수문자 대응)
  let todoText = itemId;
  try {
    todoText = decodeURIComponent(itemId);
  } catch (e) {
    // 디코딩 실패 시 원시값을 사용합니다.
  }

  // 사진(데이터 URL), 메모, 편집 상태 관리
  const [photo, setPhoto] = useState<string | null>(null);
  const [memo, setMemo] = useState('');
  const [isEdited, setIsEdited] = useState(false);
  const fileRef = useRef<HTMLInputElement | null>(null);

  // 파일 선택 대화상자를 트리거
  const handlePickPhoto = () => {
    fileRef.current?.click();
  };

  // 파일 선택 시 Object URL로 미리보기 처리
  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPhoto(url);
  };

  // 사진/메모/편집 상태 초기화
  const handleDelete = () => {
    setPhoto(null);
    setMemo('');
    setIsEdited(false);
  };

  return (
    <main className="detailWrapper">
      <div className={isEdited ? 'itemContent doneContent center' : 'itemContent center'}>
        <Image
          src={isEdited ? '/images/done-icn.png' : '/images/todo-icn.png'}
          alt={isEdited ? 'done icon' : 'todo icon'}
          width={32}
          height={32}
        />
        <span>{todoText}</span>
      </div>
      <section className="detailGrid">
        <div className="photoArea">
          <div className="photoBox" onClick={handlePickPhoto} role="button" tabIndex={0}>
            {photo ? (
              <img src={photo} alt="선택한 사진" className="photoPreview" />
            ) : (
              <Image src="/images/camera.png" alt="camera" width={64} height={64} />
            )}

            <button type="button" className="plusBtn" onClick={handlePickPhoto} aria-label="사진 추가">
              <Image src={isEdited ? '/images/photo_edit.png' : '/images/plus.png'} alt={isEdited ? 'photo edit' : 'plus'} width={48} height={48} />
            </button>
          </div>
          <input ref={fileRef} type="file" accept="image/*" onChange={onFileChange} style={{ display: 'none' }} />
        </div>

        <div className="memoArea">
          <div className="memoWrap">
            <p className="memoTitle">Memo</p>
            <Image src="/images/memo.png" alt="memo" width={600} height={311} style={{ width: '100%' }} />
            <textarea
              className="memoInput"
              placeholder="메모를 입력하세요"
              value={memo}
              onChange={(e) => setMemo(e.target.value)}
            />
          </div>
        </div>
      </section>

      <div className="actionRow">
        <button
          type="button"
          className="editBtn"
          onClick={() => setIsEdited((s) => !s)}
          aria-label="수정 완료"
        >
          <Image src={isEdited ? '/images/after_edit.png' : '/images/before_edit.png'} alt="edit" width={140} height={48} />
        </button>

        <button type="button" className="deleteBtn" aria-label="삭제" onClick={handleDelete}>
          <Image src="/images/delete.png" alt="delete" width={140} height={48} />
        </button>
      </div>
    </main>
  );
}
