// DryerWarehouseDashboard.tsx
import React, { useEffect, useState, useMemo } from "react";
import styled from "styled-components";
import {
  DRYER_CARDS,
  DRYER_EVENTS,
} from "@/data/temp-data";
import { useRouter, useSearchParams } from "next/navigation";
import InventoryStatusPanel from "./panel/inventory-status-panel";
import Jgimg from "@/public/IMG_4555.jpg"
import { FaCircleChevronRight } from "react-icons/fa6";
import SkeletonImage from "./skeleton-Image";

type TabKey = "warehouse" | "dryer";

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

// position: relative 추가 (ActiveIndicator 배치를 위해)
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
  transition: all ease-in-out .15s;
  cursor: pointer;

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
  background: #0E1F38;
  padding: 30px;
  box-sizing: border-box;
  gap: 30px;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  overflow: hidden;
`;

const Container = styled.div`
  width: 100%;
  height: 100%;
  padding: 30px;
  background-color: #1C3151;
  border-radius: 10px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  min-height: 0;
`;

const SectionTitle = styled.h2`
  font-size: 30px;
  font-weight: 700;
  margin: 0 0 10px;
  color: #d4dbe6;
`;

const TopBottomLayout = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-height: 0;
`;

// ───────────────────── 카드 그리드 ─────────────────────

const CardGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
`;

const StatusCard = styled.div<{ $hot?: boolean }>`
  background: ${({ $hot }) => ($hot ? "#A64343" : "#36527D")} !important;
  border-radius: 8px;
  padding: 20px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 5px;
`;

const CardHeader = styled.div`
  font-size: 24px;
  font-family: "Pretendard";
  font-weight: 700;
`;

const CardRow = styled.div<{ $hot?: boolean }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 20px;
  color: #FFFFFF;
  padding: 4px 0;
  border-bottom: 0.6px solid ${({ $hot }) => ($hot ? "#B76969" : "#5E7597")};

  &:last-child {
    border-bottom: none;
  }
`;

const LeftLabel = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
`;

const ValueStrong = styled.span`
  font-size: 30px;
  font-weight: 900;
  color: #ffffff;
`;

const MaterialText = styled.span`
  font-size: 30px;
  font-weight: 900;
  color: #ffffff;
`;

// ───────────────────── 테이블 영역 ─────────────────────

const TablePanel = styled.div`
  flex: 1;
  background: #263e62;
  border-radius: 8px;
  padding: 20px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  min-height: 0;
`;

const TableOuter = styled.div`
  flex: 1;
  min-height: 0;
  overflow-y: auto;

  &::-webkit-scrollbar {
    width: 6px;
  }
  &::-webkit-scrollbar-thumb {
    background: #36527D;
    border-radius: 3px;
  }
  &::-webkit-scrollbar-track {
    background: transparent;
  }
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
`;

const Th = styled.th`
  text-align: left;
  padding: 8px 10px;
  background: #12243e;
  color: #c0c9dd;
  font-weight: 600;
  border-bottom: 1px solid #1e3557;
  font-size: 16px;
  position: sticky;
  top: 0;
  z-index: 1;
`;

const Td = styled.td`
  padding: 8px 10px;
  border-bottom: 1px solid #1b2940;
  color: #e6edf7;
  white-space: nowrap;
  font-size: 16px;
`;

const Tr = styled.tr<{ $odd?: boolean }>`
`;

// ───────────────────── 뷰: 건조기 / 창고 ─────────────────────

const DryerView: React.FC = () => {
  return (
    <ContentShell>
      <Container>
        <SectionTitle>건조기 현황</SectionTitle>

        <TopBottomLayout>
          <CardGrid>
            {DRYER_CARDS.map((card) => {
              const isHot = card.currentTemp > card.targetTemp;
              return (
                <StatusCard key={card.id} $hot={isHot}>
                  <CardHeader>{card.name}</CardHeader>

                  <CardRow $hot={isHot}>
                    <LeftLabel>
                      <FaCircleChevronRight />
                      <span>투입소재</span>
                    </LeftLabel>
                    <MaterialText>{card.material}</MaterialText>
                  </CardRow >

                  <CardRow $hot={isHot}>
                    <LeftLabel>
                      <FaCircleChevronRight />
                      <span>설정온도</span>
                    </LeftLabel>
                    <ValueStrong>{card.targetTemp}℃</ValueStrong>
                  </CardRow>

                  <CardRow $hot={isHot}>
                    <LeftLabel>
                      <FaCircleChevronRight />
                      <span>현재온도</span>
                    </LeftLabel>
                    <ValueStrong>{card.currentTemp}℃</ValueStrong>
                  </CardRow>
                </StatusCard>
              );
            })}
          </CardGrid>

          <TablePanel>
            <TableOuter>
              <Table>
                <thead>
                  <tr>
                    <Th>날짜/시간</Th>
                    <Th>건조기명</Th>
                    <Th>투입 위치</Th>
                    <Th>작업 내용</Th>
                    <Th>ID 코드</Th>
                  </tr>
                </thead>
                <tbody>
                  {DRYER_EVENTS.map((row, idx) => (
                    <Tr key={row.datetime + row.idCode} $odd={idx % 2 === 1}>
                      <Td>{row.datetime}</Td>
                      <Td>{row.dryerName}</Td>
                      <Td>{row.location}</Td>
                      <Td>{row.job}</Td>
                      <Td>{row.idCode}</Td>
                    </Tr>
                  ))}
                </tbody>
              </Table>
            </TableOuter>
          </TablePanel>
        </TopBottomLayout>
      </Container>
    </ContentShell>
  );
};

const WarehouseView: React.FC = () => {
  return (
    <ContentShell>
      <VideoWrapper>
        <VideoGrid>
          <VideoCell>
            <SkeletonImage
              src={Jgimg}
              alt="image"
              fill
              style={{ objectFit: "cover" }}
            />
          </VideoCell>
          <VideoCell>
            <SkeletonImage
              src={Jgimg}
              alt="image"
              fill
              style={{ objectFit: "cover" }}
            />
          </VideoCell>
          <VideoCell>
            <SkeletonImage
              src={Jgimg}
              alt="image"
              fill
              style={{ objectFit: "cover" }}
            />
          </VideoCell>
          <VideoCell>
            <SkeletonImage
              src={Jgimg}
              alt="image"
              fill
              style={{ objectFit: "cover" }}
            />
          </VideoCell>
        </VideoGrid>
      </VideoWrapper>
      <InventoryStatusPanel type="warehouse" />
    </ContentShell>
  );
};

// ───────────────────── 메인 컴포넌트 ─────────────────────

const DryerWarehouseDashboard: React.FC = () => {
  const param = useSearchParams();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabKey>("warehouse");
  
  const TAB_WIDTH = 150; // 탭 버튼 너비

  useEffect(() => {
    if (param.get('selected') === "home") {
      setActiveTab("warehouse");
    } else {
      setActiveTab("dryer");
    }
  }, [param]);

  // ✅ 현재 탭의 인덱스 계산 (0, 1)
  const activeIndex = useMemo(() => {
    switch (activeTab) {
      case "warehouse": return 0;
      case "dryer": return 1;
      default: return -1;
    }
  }, [activeTab]);

  return (
    <PageWrapper>
      <TabBar>
        <TabButton
          $active={activeTab === "warehouse"}
          onClick={() => router.push('/warehouse?selected=home')}
        >
          창고
        </TabButton>
        <TabButton
          $active={activeTab === "dryer"}
          onClick={() => router.push('/warehouse?selected=dryer')}
        >
          건조기
        </TabButton>
        
        {/* ✅ 슬라이딩 애니메이션 막대 */}
        <ActiveIndicator $index={activeIndex} $width={TAB_WIDTH} />
      </TabBar>
      
      {activeTab === "warehouse" ? <WarehouseView /> : <DryerView />}
    </PageWrapper>
  );
};

export default DryerWarehouseDashboard;

const VideoWrapper = styled.div`
  flex: 1;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  box-sizing: border-box;
`;

const VideoGrid = styled.div`
  width: 100%;
  height: 100%;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  grid-template-rows: repeat(2, minmax(0, 1fr));
  gap: 10px;
`;

const VideoCell = styled.div`
  border-radius: 6px;
  border: 1px solid #172641;
  position: relative;
  overflow: hidden;

  width: 100%;
  height: 100%;
`;