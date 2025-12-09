import React, { useEffect, useState, useMemo } from "react";
import styled from "styled-components";
import { useRouter, useSearchParams } from "next/navigation";
import InventoryStatusPanel from "./panel/inventory-status-panel";
import Jgimg from '@/public/IMG_4555.jpg'
import SkeletonImage from "./skeleton-Image";

type TabKey = "A" | "B" | "C" | "D" | "";

// ───────────────────── 스타일 정의 ─────────────────────

const PageWrapper = styled.div`
  width: 100%;
  height: calc(100vh - 70px);
  background: #051328;
  color: #e6edf7;
  font-family: "Pretendard";
  box-sizing: border-box;

  display: flex;
  flex-direction: column;
`;

// position: relative 추가 (내부의 움직이는 막대 배치를 위해)
const TabBar = styled.div`
  display: flex;
  border-bottom: 1px solid #1b2940;
  position: relative; 
`;

// ✅ 움직이는 하얀 막대 (새로 추가됨)
const ActiveIndicator = styled.div<{ $index: number; $width: number }>`
  position: absolute;
  bottom: -1px; /* TabBar border 위로 겹치게 */
  left: 0;
  height: 3px;
  background-color: #ffffff;
  border-radius: 3px;
  
  /* 동적으로 위치 이동 */
  width: ${({ $width }) => $width}px;
  transform: translateX(${({ $index, $width }) => $index * $width}px);
  
  /* 부드러운 슬라이딩 애니메이션 */
  transition: transform 0.3s cubic-bezier(0.25, 1, 0.5, 1);
  
  /* 탭이 선택되지 않았을 때는 숨김 처리 (선택사항) */
  opacity: ${({ $index }) => ($index < 0 ? 0 : 1)};
`;

const TabButton = styled.button<{ $active?: boolean }>`
  position: relative;
  background: transparent;
  border: none;
  width: 150px; /* 고정 너비 중요 */
  padding: 8px 0;
  font-size: 18px;
  color: ${({ $active }) => ($active ? "#ffffff" : "#7c8aa4")};
  cursor: pointer;
  transition: color 0.2s ease-in-out; 

  &:focus {
    outline: none;
  }

  &:hover {
    color: #ffffff;
  }

  /* ❌ 기존의 ::after (밑줄) 코드는 삭제함 */
`;

const Wrapper = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-sizing: border-box;
  padding: 30px;
  gap: 30px;

  flex: 1;
  min-height: 0;
`;

const VideoWrapper = styled.div`
  width: 100%;
  height: 100%;
  position: relative;
`;

// ───────────────────── 메인 컴포넌트 ─────────────────────

const FacilitiesDashboard: React.FC = () => {
  const param = useSearchParams();
  const router = useRouter();

  const [activeTab, setActiveTab] = useState<TabKey>("");

  // 탭 버튼 하나의 너비 (px 단위)
  const TAB_WIDTH = 150;

  useEffect(() => {
    const selected = param.get('selected');
    if (selected === "A" || selected === "B" || selected === "C" || selected === "D") {
      setActiveTab(selected as TabKey);
    } else {
      // 기본값 처리 (필요시 수정)
      setActiveTab("D");
    }
  }, [param]);

  // ✅ 현재 탭의 인덱스 계산 (0, 1, 2, 3)
  const activeIndex = useMemo(() => {
    switch (activeTab) {
      case "A": return 0;
      case "B": return 1;
      case "C": return 2;
      case "D": return 3;
      default: return -1; // 선택 안됨
    }
  }, [activeTab]);

  const handleTabClick = (tab: TabKey) => {
    router.push(`/facilities/type?selected=${tab}`);
  };

  return (
    <PageWrapper>
      <TabBar>
        {/* 탭 버튼들 */}
        <TabButton $active={activeTab === "A"} onClick={() => handleTabClick("A")}>
          A설비
        </TabButton>
        <TabButton $active={activeTab === "B"} onClick={() => handleTabClick("B")}>
          B설비
        </TabButton>
        <TabButton $active={activeTab === "C"} onClick={() => handleTabClick("C")}>
          C설비
        </TabButton>
        <TabButton $active={activeTab === "D"} onClick={() => handleTabClick("D")}>
          D설비
        </TabButton>

        {/* ✅ 슬라이딩 애니메이션 막대 */}
        <ActiveIndicator $index={activeIndex} $width={TAB_WIDTH} />
      </TabBar>

      <Wrapper>
        <VideoWrapper>
          {/* 이미지 렌더링 로직 (간소화 가능하지만 기존 유지) */}
          {["A", "B", "C", "D"].includes(param.get('selected') || "") && (
            <SkeletonImage
              src={Jgimg}
              alt="image"
              fill
              style={{ objectFit: "cover" }}
            />
          )}
        </VideoWrapper>
        <InventoryStatusPanel type="facilities-type" />
      </Wrapper>
    </PageWrapper>
  );
};

export default FacilitiesDashboard;