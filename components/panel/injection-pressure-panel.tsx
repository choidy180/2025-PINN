// InjectionPressurePanel.tsx
import React from "react";
import styled from "styled-components";
import {
  Panel,
  PanelHeader,
  HeaderTitle,
  HeaderArrow,
  PanelBody,
  Row,
  RowLabel,
} from "./alert-panel-base";
import { IoTriangle } from "react-icons/io5";
import { FaMinus } from "react-icons/fa";
import { PressureRowData, PressureStatus } from "@/data/temp-data";
import { GoArrowRight } from "react-icons/go";
import { useRouter } from "next/navigation";

interface InjectionPressurePanelProps {
  title?: string;
  rows?: PressureRowData[];
  /** 경고 행 배경색 오버라이드 (안 넘기면 기본 빨강 #3f0606) */
  alertBgColor?: string;
}

/* 오른쪽 전체 영역 (설정값 대비 / 기호 / 상태) */
const RightLayout = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
`;

/* "설정값 대비" 텍스트 */
const SubLabel = styled.span`
  color: #c0c9dd;
  font-size: 13px;
  margin-right: 4px;
  margin-top: 2px;
`;

/* 가운데 기호: "-" 또는 "▲" */
const DeltaSymbol = styled.span<{ $status: PressureStatus }>`
  text-align: center;
  font-weight: 700;
  color: ${({ $status }) => $status === "high" ? "#ff624d" : "#26C951"};
  font-size: 14px;

  svg {
    transform: scale(0.7);
  }
`;

/* 오른쪽 상태 텍스트: "정상" (초록) / "10% 이상" (빨강) */
const StatusText = styled.span<{ $status: PressureStatus }>`
  min-width: 64px;
  text-align: right;
  font-size: 16px;
  font-weight: 700;
  color: ${({ $status }) =>
    $status === "high" ? "#ff624d" : "#26C951"};
`;

const InjectionPressurePanel: React.FC<InjectionPressurePanelProps> = ({
  title = "사출압력 이상",
  rows,
  alertBgColor,
}) => {
  const router = useRouter();
  return (
    <Panel>
      <PanelHeader>
        <HeaderTitle>{title}</HeaderTitle>
        <HeaderArrow onClick={()=> router.push('/facilities/type?selected=A')}><GoArrowRight/></HeaderArrow>
      </PanelHeader>

      <PanelBody>
        {rows?.map((row) => {
          const isAlert = row.status === "high";
          const statusText = isAlert
            ? row.diffPercent !== undefined
              ? `${row.diffPercent}% 이상`
              : "이상"
            : "정상";

          return (
            <Row
              key={row.name}
              variant={isAlert ? "alert" : "neutral"}
              $bgColor={isAlert ? alertBgColor : undefined}
            >
              {/* 왼쪽 설비 이름 */}
              <RowLabel>{row.name}</RowLabel>

              {/* 오른쪽: 설정값 대비 / 기호 / 상태 */}
              <RightLayout>
                <SubLabel>설정값 대비</SubLabel>
                <DeltaSymbol $status={row.status}>
                  {
                    isAlert ? <IoTriangle /> : <FaMinus />
                  }
                </DeltaSymbol>
                <StatusText $status={row.status}>{statusText}</StatusText>
              </RightLayout>
            </Row>
          );
        })}
      </PanelBody>
    </Panel>
  );
};

export default InjectionPressurePanel;
