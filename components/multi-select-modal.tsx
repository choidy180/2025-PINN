"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
// 1. FiCheck 추가
import { FiPlus, FiCheck } from "react-icons/fi";
import { IoSearchOutline } from "react-icons/io5";
import styled from "styled-components";

export type SelectItem = {
  id: string;
  label: string;
  value: string;
};

type MultiSelectModalProps = {
  isOpen: boolean;
  items?: SelectItem[];
  initialSelectedIds?: string[];
  onClose: () => void;
  onConfirm: (selected: SelectItem[]) => void;
};

/* ... (CustomScrollArea 코드는 동일하므로 생략) ... */
const CustomScrollArea: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
    // ... (기존 코드 유지) ...
    const containerRef = useRef<HTMLDivElement | null>(null);
    const [scrollTop, setScrollTop] = useState(0);
    const [viewportHeight, setViewportHeight] = useState(0);
    const [contentHeight, setContentHeight] = useState(0);
  
    const [isDragging, setIsDragging] = useState(false);
    const dragStartYRef = useRef(0);
    const dragStartScrollTopRef = useRef(0);
  
    const handleScroll = () => {
      const el = containerRef.current;
      if (!el) return;
      setScrollTop(el.scrollTop);
      setViewportHeight(el.clientHeight);
      setContentHeight(el.scrollHeight);
    };
  
    // 크기/내용 변경 감지
    useEffect(() => {
      const el = containerRef.current;
      if (!el) return;
  
      const update = () => {
        setScrollTop(el.scrollTop);
        setViewportHeight(el.clientHeight);
        setContentHeight(el.scrollHeight);
      };
  
      update();
  
      const resizeObserver = new ResizeObserver(update);
      resizeObserver.observe(el);
  
      return () => {
        resizeObserver.disconnect();
      };
    }, []);
  
    const thumbHeightPercent = useMemo(() => {
      if (!viewportHeight || !contentHeight) return 100;
      const ratio = viewportHeight / contentHeight;
      return Math.max(ratio * 100, 10); // 최소 10%
    }, [viewportHeight, contentHeight]);
  
    const thumbTopPercent = useMemo(() => {
      if (!viewportHeight || !contentHeight) return 0;
      const maxScroll = contentHeight - viewportHeight;
      if (maxScroll <= 0) return 0;
  
      const maxTravel = 100 - thumbHeightPercent;
      return (scrollTop / maxScroll) * maxTravel;
    }, [scrollTop, viewportHeight, contentHeight, thumbHeightPercent]);
  
    const handleWindowMouseMove = (e: MouseEvent) => {
      if (!isDragging || !containerRef.current) return;
  
      const el = containerRef.current;
      const trackHeight = el.clientHeight - 8; // 위/아래 여백 감안
      const maxScroll = el.scrollHeight - el.clientHeight;
      if (trackHeight <= 0 || maxScroll <= 0) return;
  
      const deltaY = e.clientY - dragStartYRef.current;
      const thumbTravelScroll = (deltaY / trackHeight) * maxScroll;
  
      el.scrollTop = dragStartScrollTopRef.current + thumbTravelScroll;
    };
  
    const handleWindowMouseUp = () => {
      setIsDragging(false);
      window.removeEventListener("mousemove", handleWindowMouseMove);
      window.removeEventListener("mouseup", handleWindowMouseUp);
    };
  
    const handleThumbMouseDown: React.MouseEventHandler<HTMLDivElement> = (e) => {
      e.preventDefault();
      const el = containerRef.current;
      if (!el) return;
  
      setIsDragging(true);
      dragStartYRef.current = e.clientY;
      dragStartScrollTopRef.current = el.scrollTop;
  
      window.addEventListener("mousemove", handleWindowMouseMove);
      window.addEventListener("mouseup", handleWindowMouseUp);
    };
  
    // 언마운트 시 안전하게 정리
    useEffect(() => {
      return () => {
        window.removeEventListener("mousemove", handleWindowMouseMove);
        window.removeEventListener("mouseup", handleWindowMouseUp);
      };
    }, []);
  
    const hasScroll = contentHeight > viewportHeight + 1;
  
    return (
      <ScrollOuter>
        <ScrollInner ref={containerRef} onScroll={handleScroll}>
          {children}
        </ScrollInner>
  
        {hasScroll && (
          <ScrollTrack>
            <ScrollThumb
              top={thumbTopPercent}
              height={thumbHeightPercent}
              onMouseDown={handleThumbMouseDown}
            />
          </ScrollTrack>
        )}
      </ScrollOuter>
    );
};

/* =========================
 * Component
 * =======================*/

const MultiSelectModal: React.FC<MultiSelectModalProps> = ({
  isOpen,
  items = [],
  initialSelectedIds = [],
  onClose,
  onConfirm,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedIds, setSelectedIds] = useState<string[]>(initialSelectedIds);

  const safeItems = items ?? [];

  const filteredItems = useMemo(() => {
    if (!searchTerm.trim()) return safeItems;
    const lower = searchTerm.toLowerCase();
    return safeItems.filter((item) =>
      item.label.toLowerCase().includes(lower)
    );
  }, [safeItems, searchTerm]);

  const suggestions = useMemo(() => {
    if (!searchTerm.trim()) return [];
    return filteredItems.slice(0, 5);
  }, [filteredItems, searchTerm]);

  const selectedItems = useMemo(
    () => safeItems.filter((item) => selectedIds.includes(item.id)),
    [safeItems, selectedIds]
  );

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleRemoveChip = (id: string) => {
    setSelectedIds((prev) => prev.filter((x) => x !== id));
  };

  const handleConfirm = () => {
    const payload = safeItems.filter((item) => selectedIds.includes(item.id));
    onConfirm(payload);
  };

  if (!isOpen) return null;

  return (
    <Overlay>
      <Dialog>
        {/* 검색 영역 */}
        <SearchArea>
          <SearchInputWrapper>
            <SearchIcon>
              <IoSearchOutline />
            </SearchIcon>
            <SearchInput
              placeholder="파라미터를 검색하세요"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {suggestions.length > 0 && (
              <SearchSuggestions>
                {suggestions.map((item) => (
                  <SuggestionItem
                    key={item.id}
                    onClick={() => {
                      toggleSelect(item.id);
                      setSearchTerm("");
                    }}
                  >
                    <SuggestionIcon><IoSearchOutline/></SuggestionIcon>
                    <SuggestionLabel>{item.label}</SuggestionLabel>
                  </SuggestionItem>
                ))}
              </SearchSuggestions>
            )}
          </SearchInputWrapper>

          {selectedItems.length > 0 && (
            <ChipRow>
              {selectedItems.map((item) => (
                <Chip key={item.id} onClick={() => handleRemoveChip(item.id)}>
                  <span>{item.label}</span>
                  <ChipRemoveButton type="button">
                    <FiPlus />
                  </ChipRemoveButton>
                </Chip>
              ))}
            </ChipRow>
          )}
        </SearchArea>

        {/* 리스트 영역 */}
        <ListArea>
          <CustomScrollArea>
            <ItemList>
              {filteredItems.map((item) => {
                const checked = selectedIds.includes(item.id);
                return (
                  <ItemRow key={item.id}>
                    {/* 2. LeftGroup 클릭 시 토글되도록 변경 & 커스텀 체크박스 적용 */}
                    <LeftGroup onClick={() => toggleSelect(item.id)}>
                      <CheckboxWrapper>
                        <HiddenCheckbox
                          checked={checked}
                          readOnly // React 경고 방지용
                        />
                        <StyledCheckbox checked={checked}>
                          <FiCheck />
                        </StyledCheckbox>
                      </CheckboxWrapper>
                      <LabelText>{item.label}</LabelText>
                    </LeftGroup>
                    <ValueBox>{item.value}</ValueBox>
                  </ItemRow>
                );
              })}
              {filteredItems.length === 0 && (
                <EmptyRow>검색 결과가 없습니다.</EmptyRow>
              )}
            </ItemList>
          </CustomScrollArea>
        </ListArea>

        <Footer>
          <GhostButton type="button" onClick={onClose}>
            취소
          </GhostButton>
          <PrimaryButton type="button" onClick={handleConfirm}>
            확인
          </PrimaryButton>
        </Footer>
      </Dialog>
    </Overlay>
  );
};

export default MultiSelectModal;

/* =========================
 * Styles
 * =======================*/

// ... (기존 스타일 상단 부분 동일, 생략) ...
const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.55);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 999;
`;

const Dialog = styled.div`
  width: 100%;
  max-width: 560px;
  max-height: 80vh;
  background: #1C3153;
  border-radius: 18px;
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.6);
  padding: 24px 28px 20px;
  box-sizing: border-box;

  display: flex;
  flex-direction: column;
  gap: 18px;
`;

const SearchArea = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const SearchInputWrapper = styled.div`
  position: relative;
  width: 100%;
  background: #243d64;
  border-radius: 12px;
  padding: 10px 14px 10px 38px;
`;

const SearchIcon = styled.span`
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  pointer-events: none;
  font-size: 16px;
`;

const SearchInput = styled.input`
  width: 100%;
  border: none;
  outline: none;
  background: transparent;
  color: #f4f7ff;
  font-size: 15px;

  &::placeholder {
    color: #8494b6;
  }
`;

const SearchSuggestions = styled.div`
  position: absolute;
  left: 0;
  right: 0;
  top: 100%;
  margin-top: 4px;
  background: #243d64;
  border-radius: 12px;
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.55);
  max-height: 180px;
  overflow-y: auto;
  padding: 6px 0;
  z-index: 10;
`;

const SuggestionItem = styled.button`
  width: 100%;
  border: none;
  outline: none;
  background: transparent;
  padding: 8px 14px 8px 36px;
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;

  color: #ffffff;
  font-size: 16px;

  &:hover {
    background: rgba(15, 34, 70, 0.8);
  }

  svg {
    width: 18px;
    height: 18px;
  }
`;

const SuggestionIcon = styled.span`
  position: absolute;
  left: 14px;
  font-size: 14px;
  opacity: 0.8;
`;

const SuggestionLabel = styled.span`
  margin-left: 10px;
`;

const ChipRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  overflow-y: auto;
`;

const Chip = styled.div`
  display: inline-flex;
  align-items: center;
  padding: 6px 12px 6px 16px;
  border-radius: 999px;
  background: #08152B;
  color: #f4f7ff;
  font-size: 14px;
  cursor: pointer;

  svg {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 22px;
    width: 22px;
  }
`;

const ChipRemoveButton = styled.button`
  border: none;
  outline: none;
  background: transparent;
  color: #ffffff;
  cursor: pointer;
  font-size: 18px;
  line-height: 1;
  display: flex;
  justify-content: center;
  align-items: center;

  svg {
    rotate: 45deg;
  }
`;

const ListArea = styled.div`
  flex: 1;
  min-height: 0;
  overflow: hidden;
  border-radius: 12px;
  background: #0b1d36;
`;

const ItemList = styled.div`
  padding: 12px 10px;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const ItemRow = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 0.38fr) minmax(0, 1fr);
  gap: 10px;
  align-items: center;
`;

const LeftGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 12px; /* 간격 살짝 늘림 */
  cursor: pointer; /* 클릭 가능 표시 */
  
  /* hover시 라벨 색상도 살짝 밝아지게 */
  &:hover span {
    color: #ffffff;
  }
`;

/* =========================================
 * 3. 커스텀 체크박스 스타일 (수정됨)
 * ========================================= */

const CheckboxWrapper = styled.div`
  display: inline-flex;
  align-items: center;
  position: relative;
`;

// 실제 Input은 화면에서 숨김 (접근성 위해 존재는 함)
const HiddenCheckbox = styled.input.attrs({ type: "checkbox" })`
  border: 0;
  clip: rect(0 0 0 0);
  height: 1px;
  margin: -1px;
  overflow: hidden;
  padding: 0;
  position: absolute;
  white-space: nowrap;
  width: 1px;
`;

// 보여지는 커스텀 체크박스
const StyledCheckbox = styled.div<{ checked: boolean }>`
  width: 20px;
  height: 20px;
  background: ${(props) => (props.checked ? "#4867ff" : "rgba(255, 255, 255, 0.05)")};
  border: 2px solid ${(props) => (props.checked ? "#4867ff" : "#3b4f73")};
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);

  /* 체크박스 내부 아이콘 */
  svg {
    color: white;
    font-size: 14px;
    stroke-width: 3px; /* 아이콘 두께 */
    opacity: ${(props) => (props.checked ? 1 : 0)};
    transform: scale(${(props) => (props.checked ? 1 : 0.5)});
    transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  }

  /* 부모(LeftGroup) Hover시 스타일 */
  ${LeftGroup}:hover & {
    border-color: ${(props) => (props.checked ? "#5c78ff" : "#5A749A")};
  }
`;

const LabelText = styled.span`
  font-size: 16px;
  color: #dbe4ff; /* 기본 텍스트 색상을 약간 부드럽게 */
  font-weight: 600;
  transition: color 0.2s ease;
`;

const ValueBox = styled.div`
  padding: 8px 16px;
  border-radius: 8px;
  background: #08152B;
  border: 1px solid #24334e;
  color: #ffffff;
  font-size: 16px;
  font-weight: 600;
`;

const EmptyRow = styled.div`
  padding: 16px 4px;
  text-align: center;
  font-size: 13px;
  color: #9cadcf;
`;

const Footer = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 4px;
`;

const ButtonBase = styled.button`
  height: 44px;
  min-width: 50%;
  border-radius: 10px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  border: none;
  outline: none;

  display: flex;
  align-items: center;
  justify-content: center;

  transition: background 0.15s ease, transform 0.08s ease, box-shadow 0.15s ease;
`;

const GhostButton = styled(ButtonBase)`
  background: transparent;
  color: #d8e1ff;
  border: 2px solid #3b4f73;

  &:hover {
    background: rgba(34, 53, 93, 0.7);
  }
`;

const PrimaryButton = styled(ButtonBase)`
  background: #4867ff;
  color: #ffffff;
  box-shadow: 0 6px 16px rgba(23, 54, 180, 0.6);

  &:hover {
    background: #5c78ff;
  }

  &:active {
    transform: translateY(1px);
    box-shadow: 0 3px 8px rgba(23, 54, 180, 0.6);
  }
`;

// ... (커스텀 스크롤 스타일 동일, 생략) ...
const ScrollOuter = styled.div`
  position: relative;
  flex: 1;
  min-height: 0;
  max-height: 350px; 
  overflow-y: scroll;
`;

const ScrollInner = styled.div`
  height: 100%;
  overflow-y: scroll;
  overflow-x: hidden;
  padding-right: 12px;

  -ms-overflow-style: none;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }
`;

const ScrollTrack = styled.div`
  position: absolute;
  top: 2px;
  right: 2px;
  bottom: 2px;
  width: 8px;
  border-radius: 999px;
  pointer-events: none;
`;

const ScrollThumb = styled.div<{ top: number; height: number }>`
  position: absolute;
  left: 0;
  width: 100%;
  border-radius: 999px;
  background: #5A749A;
  cursor: pointer;

  top: ${({ top }) => top}%;
  height: ${({ height }) => height}%;

  pointer-events: auto;

  &:hover {
    background: linear-gradient(180deg, #6f8dff, #9fe4ff);
  }
`;