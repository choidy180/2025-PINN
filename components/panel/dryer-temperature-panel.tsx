// DryerTemperaturePanel.tsx
import React from "react";
import {
  Panel,
  PanelHeader,
  HeaderTitle,
  HeaderArrow,
  PanelBody,
  Row,
  DryerRowInner,
  DryerName,
  DryerLabel,
  DryerValue,
  DeltaTemp,
  DryerRowInnerContainer,
  LineDivision,
} from "./alert-panel-base";
import { RowDataSetType } from "@/data/temp-data";
import { GoArrowRight } from "react-icons/go";
import { useRouter } from "next/navigation";

interface DryerTemperaturePanelProps {
  title?: string;
  rows?: RowDataSetType[];
  /** 경고 행(알람) 배경색을 바꾸고 싶을 때 사용 */
  alertBgColor?: string;
}

const DryerTemperaturePanel: React.FC<DryerTemperaturePanelProps> = ({
  title,
  rows,
  alertBgColor,
}) => {
  const router = useRouter();
  return (
    <Panel className="large">
      <PanelHeader>
        <HeaderTitle>{title}</HeaderTitle>
        <HeaderArrow onClick={()=> router.push('/facilities/type?selected=A')}><GoArrowRight /></HeaderArrow>
      </PanelHeader>

      <PanelBody>
        {rows?.map((row) => {
          const isAlert = row.type === "up"; // 온도 올라간 경우만 경고로 처리 예시

          return (
            <Row
              key={row.name}
              variant={isAlert ? "alert" : "neutral"}
              // 🔥 여기! bgColor가 아니라 $bgColor 사용
              $bgColor={isAlert ? alertBgColor : undefined}
            >
              <DryerRowInner>
                <DryerName>{row.name}</DryerName>
                <DryerRowInnerContainer>
                  <div>
                    <DryerLabel>
                      {title === "건조기 온도 이상" && "기준"}
                      {title === "금형 온도 불균형" && "Left"}
                    </DryerLabel>
                    <br />
                    <DryerValue className="temp">{row.base}</DryerValue>
                  </div>
                  <LineDivision/>
                  <div>
                    <DryerLabel>
                      {title === "건조기 온도 이상" && "현재"}
                      {title === "금형 온도 불균형" && "Right"}
                    </DryerLabel>
                    <br />
                    <DryerValue>{row.current}</DryerValue>
                  </div>

                  <div>
                    <DeltaTemp $deltaType={row.type}>{row.delta}</DeltaTemp>
                  </div>
                </DryerRowInnerContainer>
              </DryerRowInner>
            </Row>
          );
        })}
      </PanelBody>
    </Panel>
  );
};

export default DryerTemperaturePanel;
