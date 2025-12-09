import React, { useEffect, useState, useMemo } from "react";
import styled from "styled-components";
import { useRouter, useSearchParams } from "next/navigation";
import InventoryStatusPanel from "./panel/inventory-status-panel";
import Jgimg from '@/public/IMG_4555.jpg'
import SkeletonImage from "./skeleton-Image";

type TabKey = "entrance" | "situation" | "exit" | "";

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

// position: relative 추가 (내부 Indicator 배치를 위해)
const TabBar = styled.div`
  display: flex;
  border-bottom: 1px solid #1b2940;
  position: relative;
`;

// ✅ 움직이는 하얀색 막대
const ActiveIndicator = styled.div<{ $index: number; $width: number }>`
  position: absolute;
  bottom: -1px;
  left: 0;
  height: 3px;
  background-color: #ffffff;
  border-radius: 3px;
  
  width: ${({ $width }) => $width}px;
  
  /* 위치 이동 애니메이션 */
  transform: translateX(${({ $index, $width }) => $index * $width}px);
  
  /* 부드러운 전환 효과 */
  transition: transform 0.3s cubic-bezier(0.25, 1, 0.5, 1);
  
  /* 탭 선택 안됨(-1)일 경우 숨김 */
  opacity: ${({ $index }) => ($index < 0 ? 0 : 1)};
`;

const TabButton = styled.button<{ $active?: boolean }>`
  position: relative;
  background: transparent;
  border: none;
  width: 150px; /* 고정 너비 */
  padding: 8px 0;
  font-size: 18px;
  color: ${({ $active }) => ($active ? "#ffffff" : "#7c8aa4")};
  cursor: pointer;
  transition: color 0.15s ease-in-out;

  &:focus {
    outline: none;
  }

  &:hover {
    color: #ffffff;
  }

  /* ❌ 기존 ::after (고정 밑줄) 제거함 */
`;

const ContentShell = styled.div`
  flex: 1;
  background: #0a1b36;
  border: 1px solid #464e5e;
  box-sizing: border-box;
  padding: 30px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
`;

const Wrapper = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-sizing: border-box;
  padding: 30px 30px;

  flex: 1;
  min-height: 0;
  gap: 30px;
`;

const VideoWrapper = styled.div`
  width: 100%;
  height: 100%;
  position: relative;
`;

// ───────────────────── 메인 컴포넌트 ─────────────────────

const DryerDashboard: React.FC = () => {
  const param = useSearchParams();
  const router = useRouter();

  const [activeTab, setActiveTab] = useState<TabKey>("");
  const TAB_WIDTH = 150; // 탭 버튼 너비

  useEffect(() => {
    const selected = param.get('selected');
    if (selected === "entrance") {
      setActiveTab("entrance");
    } else if (selected === "situation") {
      setActiveTab("situation");
    } else if (selected === "exit") {
      setActiveTab("exit");
    } else {
      // 기본값 처리 (필요에 따라 수정)
      setActiveTab("");
    }
  }, [param]);

  // ✅ 현재 탭의 인덱스 계산 (0, 1, 2)
  const activeIndex = useMemo(() => {
    switch (activeTab) {
      case "entrance": return 0;
      case "situation": return 1;
      case "exit": return 2;
      default: return -1;
    }
  }, [activeTab]);

  return (
    <PageWrapper>
      <TabBar>
        <TabButton
          $active={activeTab === "entrance"}
          onClick={() => router.push('/dryer?selected=entrance')}
        >
          입구
        </TabButton>
        <TabButton
          $active={activeTab === "situation"}
          onClick={() => router.push('/dryer?selected=situation')}
        >
          현황
        </TabButton>
        <TabButton
          $active={activeTab === "exit"}
          onClick={() => router.push('/dryer?selected=exit')}
        >
          출구
        </TabButton>

        {/* ✅ 슬라이딩 애니메이션 막대 */}
        <ActiveIndicator $index={activeIndex} $width={TAB_WIDTH} />
      </TabBar>
      
      <Wrapper>
        <VideoWrapper>
          {
            param.get('selected') === "situation" &&
            (
              <SkeletonImage
                src={Jgimg}
                alt={`image-${param.get('selected')}`}
                fill
                style={{ objectFit: "cover" }}
              />
            )
          }
          {
            param.get('selected') === "entrance" &&
            (
              <SkeletonImage
                src={Jgimg}
                alt={`image-${param.get('selected')}`}
                fill
                style={{ objectFit: "cover" }}
              />
            )
          }
          {
            param.get('selected') === "exit" &&
            (
              <SkeletonImage
                src={Jgimg}
                alt={`image-${param.get('selected')}`}
                fill
                style={{ objectFit: "cover" }}
              />
            )
          }
        </VideoWrapper>
        {param.get('selected') === "situation" && <InventoryStatusPanel type={"situation"} />}
        {param.get('selected') === "entrance" && <InventoryStatusPanel type={"assembly"} />}
        {param.get('selected') === "exit" && <InventoryStatusPanel type={"assembly"} />}
      </Wrapper>
    </PageWrapper>
  );
};

export default DryerDashboard;