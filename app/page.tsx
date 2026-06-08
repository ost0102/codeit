"use client";

import Image from 'next/image';
import { useEffect, useMemo, useState } from 'react';
import TodoInput from './components/TodoInput';
import StatusCard from './components/StatusCard';
import ItemRow from './components/ItemRow';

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

  useEffect(() => {
    let mounted = true;

    try {
      const rawTodos = localStorage.getItem('codeit_todos');
      if (rawTodos) {
        const parsed = JSON.parse(rawTodos);
        if (Array.isArray(parsed)) setTodos(parsed);
      }
      const rawDone = localStorage.getItem('codeit_done');
      if (rawDone) {
        const parsed = JSON.parse(rawDone);
        if (Array.isArray(parsed)) setDone(parsed);
      }
    } catch (e) {
      // ignore
    }

    fetch(`${API_BASE}/${TENANT_ID}/items`)
      .then((res) => res.json())
      .then((data) => {
        if (!mounted) return;
        if (Array.isArray(data)) {
          setTodos((current) => {
            const merged = [...new Set([...(current ?? []), ...(data as string[])])];
            return merged;
          });
        }
      })
      .catch(() => {
        // remote fetch failed, local data already loaded
      })
      .finally(() => {
        setIsMounted(true);
      });

    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (isMounted) {
      try {
        localStorage.setItem('codeit_todos', JSON.stringify(todos));
        fetch(`${API_BASE}/${TENANT_ID}/items`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(todos),
        }).catch(() => {
          // 네트워크 오류 무시
        });
      } catch (e) {
        // 저장 실패 시 무시
      }
    }
  }, [todos, isMounted]);

  useEffect(() => {
    if (isMounted) {
      try {
        localStorage.setItem('codeit_done', JSON.stringify(done));
      } catch (e) {
        // 저장 실패 시 무시
      }
    }
  }, [done, isMounted]);

  // 할 일 추가
  const handleAdd = () => {
    const trimmed = inputValue.trim();
    if (!trimmed) return;
    setTodos((current) => [trimmed, ...current]);
    setInputValue('');
  };

  // 할 일 완료 처리
  const handleCompleteByText = (text: string) => {
    const idx = todos.indexOf(text);
    if (idx === -1) return;
    setTodos((current) => {
      const next = [...current];
      next.splice(next.indexOf(text), 1);
      return next;
    });
    setDone((finished) => (finished.includes(text) ? finished : [text, ...finished]));
  // 할 일 되돌리기
  };

  const handleRestore = (index: number) => {
    const item = done[index];
    if (!item) return;
    setDone((current) => {
      const next = [...current];
      next.splice(index, 1);
      return next;
    });
    setTodos((active) => (active.includes(item) ? active : [item, ...active]));
  };
// 검색어로 할 일 필터링
  
  const filteredTodos = useMemo(
    () => todos.filter((item) => item.includes(query)),
    [query, todos]
  );

  const renderTodoItem = (item: string, index: number) => (
    <ItemRow
      key={`${item}-${index}`}
      text={item}
      href={`/items?itemId=${encodeURIComponent(item)}`}
      iconSrc="/images/todo-icn.png"
      iconAlt="todo icon"
      actionLabel={`완료: ${item}`}
      onAction={() => handleCompleteByText(item)}
    />
  );

  const renderDoneItem = (item: string, index: number) => (
    <ItemRow
      key={`${item}-${index}`}
      text={item}
      iconSrc="/images/done-icn.png"
      iconAlt="done icon"
      actionLabel={`되돌리기: ${item}`}
      onAction={() => handleRestore(index)}
      done
    />
  );

  return (
    <main className="pageWrapper">
      <TodoInput
        inputValue={inputValue}
        isAddActive={isAddActive}
        onInputChange={setInputValue}
        onAdd={handleAdd}
        onEnterPress={(e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            handleAdd();
          }
        }}
      />

      <section className="statusGrid">
        <StatusCard
          badge={
            <div className="statusBadge todoBadge">
              <Image src="/images/list_todo.png" alt="TODO" width={101} height={36} />
            </div>
          }
          items={filteredTodos}
          renderItem={renderTodoItem}
          emptyState={{
            imageSrc: '/images/todo.png',
            imageAlt: 'todo character',
            messageLines: ['할 일이 없어요.', 'TODO를 새롭게 추가해주세요!'],
          }}
        />

        <StatusCard
          badge={
            <div className="statusBadge doneBadge">
              <Image src="/images/list_done.png" alt="DONE" width={101} height={36} />
            </div>
          }
          items={done}
          renderItem={renderDoneItem}
          emptyState={{
            imageSrc: '/images/done.png',
            imageAlt: 'done character',
            messageLines: ['아직 다 한 일이 없어요.', '해야 할 일을 체크해보세요!'],
          }}
        />
      </section>
    </main>
  );
}
