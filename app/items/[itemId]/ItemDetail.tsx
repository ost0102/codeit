"use client";

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';

// ItemDetail 컴포넌트
// - `itemId`(URL 파라미터)를 받아 항목의 상세 정보를 렌더링합니다.
// - 내부적으로는 다음 기능을 제공합니다:
//   - `todoText`: 전달받은 `itemId`를 디코딩하여 화면에 표시
//   - 사진 선택 및 미리보기 업로드(데이터 URL 저장)
//   - 메모 입력을 위한 textarea
//   - 수정 토글, 저장 및 홈 이동
export default function ItemDetail({ itemId }: { itemId: string }) {
  const router = useRouter();

  // URL로 전달된 itemId 디코딩 (한글/특수문자 대응)
  let todoText = itemId;
  try {
    todoText = decodeURIComponent(itemId);
  } catch (e) {
    // 디코딩 실패 시 원시값을 사용합니다.
  }

  const detailStorageKey = `codeit_item_detail_${itemId}`;

  // 사진(데이터 URL), 메모, 제목 관리
  const [photo, setPhoto] = useState<string | null>(null);
  const [memo, setMemo] = useState('');
  const [title, setTitle] = useState(todoText);
  const [isDone, setIsDone] = useState(false);
  const fileRef = useRef<HTMLInputElement | null>(null);
  const titleInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    try {
      const rawDetail = localStorage.getItem(detailStorageKey);
      if (rawDetail) {
        const parsed = JSON.parse(rawDetail) as { photo?: string; memo?: string; title?: string; isDone?: boolean };
        if (parsed.photo) setPhoto(parsed.photo);
        if (typeof parsed.memo === 'string') setMemo(parsed.memo);
        if (typeof parsed.title === 'string' && parsed.title.length > 0) {
          setTitle(parsed.title);
        }
        if (typeof parsed.isDone === 'boolean') {
          setIsDone(parsed.isDone);
        }
      }
    } catch (e) {
      // 데이터 로드 실패 시 무시
    }
  }, [detailStorageKey]);

  useEffect(() => {
    if (titleInputRef.current) {
      titleInputRef.current.style.width = 'auto';
      titleInputRef.current.style.width = `${titleInputRef.current.scrollWidth + 4}px`;
    }
  }, [title]);

  const handlePickPhoto = () => {
    fileRef.current?.click();
  };

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // 파일 이름 검증 (영문, 숫자, 하이픈, 언더스코어, 점만 허용)
    const fileName = file.name;
    const validNamePattern = /^[a-zA-Z0-9._-]+$/;
    if (!validNamePattern.test(fileName)) {
      alert('이미지 파일 이름은 영문으로만 이루어져야 합니다.');
      e.target.value = '';
      return;
    }

    // 파일 크기 검증 (5MB 이하)
    const MAX_SIZE = 5 * 1024 * 1024;
    if (file.size > MAX_SIZE) {
      alert('이미지 크기는 5MB 이하여야 합니다.');
      e.target.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result;
      if (typeof result === 'string') {
        setPhoto(result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const saveDetail = () => {
    try {
      const newTitle = title.trim() || todoText;
      const storageKey = newTitle !== todoText ? `codeit_item_detail_${newTitle}` : detailStorageKey;
      localStorage.setItem(
        storageKey,
        JSON.stringify({
          photo,
          memo,
          title: newTitle,
          isDone,
        })
      );
      if (storageKey !== detailStorageKey) {
        localStorage.removeItem(detailStorageKey);
      }
    } catch (e) {
      // 저장 실패 시 무시
    }
  };

  // 저장 후 홈으로 이동
  const handleSaveAndReturn = () => {
    const newTitle = title.trim() || todoText;
    saveDetail();

    try {
      const rawTodos = localStorage.getItem('codeit_todos');
      const todos = rawTodos ? JSON.parse(rawTodos) : [];
      const rawDone = localStorage.getItem('codeit_done');
      const done = rawDone ? JSON.parse(rawDone) : [];

      if (isDone) {
        const updatedTodos = todos.filter((item: string) => item !== todoText);
        const updatedDone = [newTitle, ...done.filter((item: string) => item !== todoText)].filter(
          (item: string, index: number, self: string[]) => self.indexOf(item) === index
        );

        localStorage.setItem('codeit_todos', JSON.stringify(updatedTodos));
        localStorage.setItem('codeit_done', JSON.stringify(updatedDone));
      } else {
        const updatedTodos = todos.map((item: string) => (item === todoText ? newTitle : item));
        const updatedDone = done.map((item: string) => (item === todoText ? newTitle : item));

        localStorage.setItem('codeit_todos', JSON.stringify(updatedTodos));
        localStorage.setItem('codeit_done', JSON.stringify(updatedDone));
      }
    } catch (e) {
      // 동기화 실패 시 무시
    }

    router.push('/');
  };

  // 할 일 삭제
  const handleDelete = () => {
    // 상세 정보 삭제
    try {
      localStorage.removeItem(detailStorageKey);
    } catch (e) {
      // 삭제 실패 시 무시
    }

    // todos와 done 리스트에서 항목 제거
    try {
      const rawTodos = localStorage.getItem('codeit_todos');
      const todos = rawTodos ? JSON.parse(rawTodos) : [];
      const rawDone = localStorage.getItem('codeit_done');
      const done = rawDone ? JSON.parse(rawDone) : [];

      // todos에서 제거
      const updatedTodos = todos.filter((item: string) => item !== todoText);
      localStorage.setItem('codeit_todos', JSON.stringify(updatedTodos));

      // done에서 제거
      const updatedDone = done.filter((item: string) => item !== todoText);
      localStorage.setItem('codeit_done', JSON.stringify(updatedDone));
    } catch (e) {
      // 삭제 실패 시 무시
    }

    router.push('/');
  };

  return (
    <main className="detailWrapper">
      <div className={isDone ? 'itemContent center doneContent' : 'itemContent center'}>
        <div className="ContentInner">
          <button
            type="button"
            onClick={() => setIsDone(!isDone)}
            style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}
            aria-label={isDone ? '완료 취소' : '완료하기'}
          >
            <Image src={isDone ? '/images/done-icn.png' : '/images/todo-icn.png'} alt={isDone ? 'done icon' : 'todo icon'} width={32} height={32} />
          </button>
          <input
            ref={titleInputRef}
            className="itemTitleInput"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            aria-label="할 일 제목 수정"
          />
        </div>
      </div>
      <section className="detailGrid">
        <div className="photoArea">
          <div className="photoBox" onClick={handlePickPhoto} role="button" tabIndex={0}>
            {photo ? (
              <img src={photo} alt="선택한 사진" className="photoPreview" />
            ) : (
              <Image src="/images/camera.png" alt="camera" width={64} height={64} />
            )}

            <button
              type="button"
              className="plusBtn"
              onClick={(e) => {
                e.stopPropagation();
                handlePickPhoto();
              }}
              aria-label="사진 추가"
            >
              <Image src="/images/plus.png" alt="plus" width={48} height={48} />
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
        <button type="button" className="editBtn" onClick={handleSaveAndReturn} aria-label="수정 완료">
          <Image src="/images/after_edit.png" alt="edit" width={140} height={48} />
        </button>

        <button type="button" className="deleteBtn" aria-label="삭제" onClick={handleDelete}>
          <Image src="/images/delete.png" alt="delete" width={140} height={48} />
        </button>
      </div>
    </main>
  );
}
