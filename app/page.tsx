"use client";

import Image from 'next/image';
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';

// Home: 메인 페이지 컴포넌트
// - 할 일 목록을 보여주고 추가/완료/되돌리기 기능을 제공합니다.
// - 로컬 저장소(localStorage)와 원격 API(`assignment-todolist-api`)를 동기화합니다.
export default function Home() {
  // 검색 쿼리 상태
  const [query, setQuery] = useState('');
  const [inputValue, setInputValue] = useState('');
  const [todos, setTodos] = useState<string[]>([]);
  const [done, setDone] = useState<string[]>([]);
  const [isMounted, setIsMounted] = useState(false);
  const TENANT_ID = 'geongtae';
  const API_BASE = 'https://assignment-todolist-api.vercel.app/api';
  const isAddActive = todos.length === 0 && done.length === 0;
  // 컴포넌트 마운트 시 데이터 로드
  // 우선 원격 API에서 `tenantId` 목록을 가져오고, 실패하면 localStorage를 폴백으로 사용합니다.
  useEffect(() => {
    let mounted = true;
    // 먼저 원격 API에서 항목을 불러옵니다.
    fetch(`${API_BASE}/${TENANT_ID}/items`)
      .then((res) => res.json())
      .then((data) => {
        if (!mounted) return;
        if (Array.isArray(data)) {
          setTodos(data as string[]);
        }
      })
      .catch(() => {
        // 오류 발생 시 localStorage에서 복구합니다.
        try {
          const rawTodos = localStorage.getItem('codeit_todos');
          if (rawTodos) {
            const parsed = JSON.parse(rawTodos);
            if (Array.isArray(parsed)) setTodos(parsed);
          }
        } catch (e) {
          // 무시
        }
      })
      .finally(() => {
        try {
          const rawDone = localStorage.getItem('codeit_done');
          if (rawDone) {
            const parsed = JSON.parse(rawDone);
            if (Array.isArray(parsed)) setDone(parsed);
          }
        } catch (e) {}
        setIsMounted(true);
      });

    return () => {
      mounted = false;
    };
  }, []);

  // todos 변경 시 로컬 저장소에 저장하고 원격 API에 PUT으로 동기화합니다.
  // (원격 동기화 실패 시 앱은 로컬 상태를 유지합니다.)
  useEffect(() => {
    if (isMounted) {
      try {
        localStorage.setItem('codeit_todos', JSON.stringify(todos));
        // 원격 API에 전체 목록을 PUT으로 동기화합니다.
        fetch(`${API_BASE}/${TENANT_ID}/items`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(todos),
        }).catch(() => {
          // 네트워크 에러는 무시합니다.
        });
      } catch (e) {}
    }
  }, [todos, isMounted]);

  useEffect(() => {
    if (isMounted) {
      try {
        localStorage.setItem('codeit_done', JSON.stringify(done));
      } catch (e) {}
    }
  }, [done, isMounted]);

  const handleLogoClick = () => {
    window.location.reload();
  };

  // 검색어로 todo 필터링
  const filteredTodos = useMemo(
    () => todos.filter((item) => item.includes(query)),
    [query, todos]
  );

  const handleAdd = () => {
    const trimmed = inputValue.trim();
    if (!trimmed) return;
    setTodos((current) => [trimmed, ...current]);
    setInputValue('');
  };

  // 새 항목 추가: 입력값을 잘라서 todos 맨 앞에 추가합니다.

  const handleComplete = (index: number) => {
    // 하위 호환성 유지를 위해 남겨둔 함수 (현재 UI에서는 직접 사용되지 않음)
    setTodos((current) => {
      const next = [...current];
      const [item] = next.splice(index, 1);
      setDone((finished) => [item, ...finished]);
      return next;
    });
  };

  const handleCompleteByText = (text: string) => {
    // 텍스트로 완료 처리
    // setTodos 업데이터 내부에서 setDone을 호출하면 React Strict Mode에서 중복 실행될 수 있어 분리합니다.
    const idx = todos.indexOf(text);
    if (idx === -1) return;
    // todos에서 항목을 제거합니다.
    setTodos((current) => {
      const next = [...current];
      next.splice(next.indexOf(text), 1);
      return next;
    });
    // 중복이 아닐 경우에만 done 목록에 추가합니다.
    setDone((finished) => (finished.includes(text) ? finished : [text, ...finished]));
  };

  const handleRestore = (index: number) => {
    const item = done[index];
    if (!item) return;
    // done에서 항목을 제거합니다.
    setDone((current) => {
      const next = [...current];
      next.splice(index, 1);
      return next;
    });
    // todos로 되돌리기 (중복 방지)
    setTodos((active) => (active.includes(item) ? active : [item, ...active]));
  };

  return (
    <main className="pageWrapper">
      <section className="inputSection">
        <div className="searchArea">
                <div className="searchBox">
                  <div className="searchIcon">
                    <Image src="/images/search.png" alt="search" width={1016} height={56}/>
                    <input
                      value={inputValue}
                      onChange={(event) => setInputValue(event.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleAdd();
                        }
                      }}
                      placeholder="할 일을 입력하세요"
                      aria-label="새 todo 입력"
                    />
                  </div>
                  <button type="button" className="addButton" onClick={handleAdd}>
                    <picture>
                      <source
                        media="(max-width: 375px)"
                        srcSet={isAddActive ? '/images/add_m-active.png' : '/images/add_m.png'}
                        width={56}
                        height={56}                        
                      />
                      <Image
                        src={isAddActive ? '/images/add-active.png' : '/images/add.png'}
                        alt="추가"
                        width={168}
                        height={56}
                      />
                    </picture>
                  </button>
                </div>
              </div>  
      </section>
      <section className="statusGrid">
        <article className="statusCard">
          <div className="cardHeader">
            <div className="statusBadge todoBadge">
              <Image src="/images/list_todo.png" alt="TODO" width={101} height={36} />
            </div>
          </div>

          {filteredTodos.length > 0 ? (
            <ul className="itemList">
              {filteredTodos.map((item, index) => (
                <li key={`${item}-${index}`} className="itemRow">
                  <div className="itemContent">
                    <button
                      type="button"
                      className="itemIconBtn"
                      onClick={() => handleCompleteByText(item)}
                      aria-label={`완료: ${item}`}
                    >
                      <Image src="/images/todo-icn.png" alt="todo icon" width={32} height={32} />
                    </button>
                    <Link href={`/items?itemId=${encodeURIComponent(item)}`} className="itemLink">
                      {item}
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="emptyState">
              <Image src="/images/todo.png" alt="todo character" width={240} height={200} />
              <p>할 일이 없어요.<br />TODO를 새롭게 추가해주세요!</p>
            </div>
          )}
        </article>

        <article className="statusCard">
          <div className="cardHeader">
            <div className="statusBadge doneBadge">
              <Image src="/images/list_done.png" alt="DONE" width={101} height={36} />
            </div>
          </div>

          {done.length > 0 ? (
            <ul className="itemList">
              {done.map((item, index) => (
                <li key={`${item}-${index}`} className="itemRow doneRow">
                  <div className="itemContent doneContent">
                  <button
                    type="button"
                    className="itemIconBtn"
                    onClick={() => handleRestore(index)}
                    aria-label={`되돌리기: ${item}`}
                  >
                    <Image src="/images/done-icn.png" alt="done icon" width={32} height={32} />
                  </button>
                    <span>{item}</span>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="emptyState">
              <Image src="/images/done.png" alt="done character" width={240} height={200} />
              <p>아직 다 할 일이 없어요.<br />해야 할 일을 체크해보세요!</p>
            </div>
          )}
        </article>
      </section>
    </main>
  );
}
