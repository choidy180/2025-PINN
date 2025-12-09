"use client";

import styled from "styled-components";
import { FiSearch } from "react-icons/fi";
import { IoChevronForward } from "react-icons/io5";
import { IoMdCloseCircleOutline } from "react-icons/io";
import { MdMicOff } from "react-icons/md";
import { useState } from "react";
import { MOCK_PROCESSES, ProcessId } from "@/data/temp-data";

export default function SearchPanelBasic() {
  const [selectedId, setSelectedId] = useState<ProcessId | null>(null);

  const selectedProcess = selectedId
    ? MOCK_PROCESSES.find((p) => p.id === selectedId) ?? null
    : null;

  return (
    <PageWrapper>
      {/* 🔍 검색바 */}
      <SearchBox>
        <FiSearch />
        <input placeholder="SN 검색" />
      </SearchBox>

      {/* 공정 카테고리 */}
      <TopMenuBar>
        {MOCK_PROCESSES.map((proc) => (
          <MenuCard
            key={proc.id}
            onClick={() => setSelectedId(proc.id)}
            data-active={selectedId === proc.id}
          >
            <div className="title">{proc.label}</div>
            <div className="time">{proc.lastTime}</div>
            <button className="arrow">
              <IoChevronForward />
            </button>
          </MenuCard>
        ))}
      </TopMenuBar>

      {/* 메인 하단 UI */}
      <BottomArea>
        {/* 좌측 패널 */}
        <LeftPanel>
          {selectedProcess ? (
            <VideoWrapper>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={selectedProcess.video.src} alt={selectedProcess.label} />
              <VideoTimeBar>
                {selectedProcess.video.timeRange}
              </VideoTimeBar>
            </VideoWrapper>
          ) : (
            <>
              <EmptyIcon>
                <MdMicOff size={50} />
              </EmptyIcon>
              <EmptyText>상단에서 공정을 선택하세요.</EmptyText>
            </>
          )}
        </LeftPanel>

        {/* 우측 패널 */}
        <RightPanel>
          {selectedProcess ? (
            <DetailTableWrapper>
              <DetailTable>
                <thead>
                  <tr>
                    <th>항목</th>
                    <th>값</th>
                    <th>비고</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedProcess.details.map((row, idx) => (
                    <tr key={idx}>
                      <td>{row.item}</td>
                      <td>{row.value}</td>
                      <td>{row.note ?? ""}</td>
                    </tr>
                  ))}
                </tbody>
              </DetailTable>
            </DetailTableWrapper>
          ) : (
            <RightEmptyState>
              <EmptyIcon>
                <IoMdCloseCircleOutline size={46} />
              </EmptyIcon>
              <RightEmptyText>데이터가 없습니다.</RightEmptyText>
            </RightEmptyState>
          )}
        </RightPanel>

      </BottomArea>
    </PageWrapper>
  );
}

/* ================================
 * Styles
 * ================================ */

const PageWrapper = styled.div`
  width: 100%;
  /* 🔥 화면 높이에 고정 (헤더 높이 70px 기준, 필요하면 숫자만 바꾸면 됨) */
  height: 100%;

  box-sizing: border-box;
  color: #8898b1;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 20px;
  background-color: #0e1f38;

  /* 바깥 페이지에 스크롤 안 생기게 */
  overflow: hidden;
`;


const SearchBox = styled.div`
  width: 380px;
  height: 50px;
  background: #041025;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 14px;
  border-radius: 10px;
  font-size: 17px;
  color: #b9c4d5;

  input {
    background: transparent;
    border: none;
    outline: none;
    width: 100%;
    color: #dce7f7;

    &::placeholder {
      color: #8d9ab0;
    }
  }
`;

const TopMenuBar = styled.div`
  width: 100%;
  display: flex;
  gap: 10px;
`;

const MenuCard = styled.div`
  position: relative;
  width: 100%;
  background: #36527d;
  border-radius: 10px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  color: #ffffff;
  cursor: pointer;
  transition: background 0.15s;
  border: 1px solid #36527d;

  .title {
    font-size: 24px;
    font-weight: 700;
  }

  .time {
    font-size: 17px;
    margin-top: 4px;
    color: #BFD2EE;
  }

  .arrow {
    position: absolute;
    right: 12px;
    top: 50%;
    transform: translateY(-50%);
    width: 26px;
    height: 26px;
    border-radius: 50%;
    background: #0b2b5b;
    display: flex;
    align-items: center;
    justify-content: center;
    border: none;
    color: #b8c5d8;
    font-size: 16px;
    cursor: pointer;
  }

  &:hover {
    background: #5176AD;
  }

  &[data-active="true"] {
    background: #5176AD;
    border: 1px solid white;
  }
`;

const BottomArea = styled.div`
  flex: 1;
  display: flex;
  gap: 20px;
  padding: 20px;
  background-color: #1c3151;
  border-radius: 10px;

  /* 부모 높이 안에서만 */
  min-height: 0;
  overflow: hidden;   /* 🔥 이 안에서는 더 이상 키우지 않고, 자식이 스크롤 */
`;


/* 좌측 영역 */
const LeftPanel = styled.div`
  flex: 2.2;
  background: #041126;
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #c3cde0;

  height: 100%;
  min-height: 0;
  overflow: hidden;
`;

const EmptyIcon = styled.div`
  opacity: 0.4;
  margin-bottom: 12px;
`;

const EmptyText = styled.div`
  font-size: 14px;
  opacity: 0.7;
`;

/* 우측 영역 */
const RightPanel = styled.div`
  flex: 1;
  background: #263e62;
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  justify-content: flex-start;

  height: 100%;
  min-height: 0;
  overflow: hidden;
`;
const RightEmptyState = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`;


const RightEmptyText = styled.div`
  font-size: 14px;
  margin-top: 12px;
  opacity: 0.7;
`;

/* 좌측 비디오 영역 디테일 */

const VideoWrapper = styled.div`
  width: 100%;
  height: 100%;
  position: relative;
  border-radius: 10px;
  overflow: hidden;
  background: #000;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
`;

const VideoTimeBar = styled.div`
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 40px;
  background: rgba(0, 0, 0, 0.65);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 15px;
`;

/* 우측 상세 테이블 */

const DetailTableWrapper = styled.div`
  width: 100%;
  height: 100%;
  padding: 20px;
  box-sizing: border-box;
  overflow: auto;   // 🔥 여기서만 세로 스크롤
`;


const DetailTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 16px;
  color: #e2ecff;

  /* 컬럼 비율 고정 */
  table-layout: fixed;

  thead tr {
    background: #10203A;
  }

  th,
  td {
    padding: 8px 12px;
    border-bottom: 1px solid #3b5275;
  }

  th {
    text-align: left;
    font-weight: 600;
  }

  /* 1열: 항목 (넓게) */
  th:nth-child(1),
  td:nth-child(1) {
    width: 30%;
  }

  /* 2열: 값 (중간) */
  th:nth-child(2),
  td:nth-child(2) {
    width: 50%;
  }

  /* 3열: 비고 (좁게) */
  th:nth-child(3),
  td:nth-child(3) {
    width: 20%;
  }


  /* 길어도 한 줄 안 넘치게(필요하면 줄바꿈 주석 해제해서 사용) */
  td {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    /* 줄바꿈 원하면 위 세 줄 지우고 아래 주석 해제
    white-space: normal;
    word-break: keep-all;
    */
  }
`;
