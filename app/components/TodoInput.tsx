"use client";

import Image from 'next/image';
import React from 'react';

// 할 일 입력 컴포넌트
// - 할 일을 입력하고 추가할 수 있는 검색창과 버튼을 제공합니다.
// - Enter 키 또는 추가 버튼으로 새로운 할 일을 등록합니다.

type TodoInputProps = {
  inputValue: string;
  isAddActive: boolean;
  onInputChange: (value: string) => void;
  onAdd: () => void;
  onEnterPress: (e: React.KeyboardEvent<HTMLInputElement>) => void;
};

export default function TodoInput({
  inputValue,
  isAddActive,
  onInputChange,
  onAdd,
  onEnterPress,
}: TodoInputProps) {
  return (
    <section className="inputSection">
      <div className="searchArea">
        <div className="searchBox">
          <div className="searchIcon">
            <Image src="/images/search.png" alt="search" width={1016} height={56} />
            <input
              value={inputValue}
              onChange={(event) => onInputChange(event.target.value)}
              onKeyDown={onEnterPress}
              placeholder="할 일을 입력해주세요"
              aria-label="새 todo 입력"
            />
          </div>
          <button type="button" className="addButton" onClick={onAdd}>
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
  );
}
