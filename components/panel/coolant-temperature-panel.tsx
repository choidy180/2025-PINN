// CoolantTemperaturePanel.tsx
import React from "react";
import {
  Panel,
  PanelHeader,
  HeaderTitle,
  HeaderArrow,
  PanelBody,
  Row,
  RowLabel,
  RowValue,
  DeltaText,
} from "./alert-panel-base";
import { CoolantTemperaturePanelProps } from "@/data/temp-data";
import { GoArrowRight } from "react-icons/go";
import { useRouter } from "next/navigation";

const CoolantTemperaturePanel: React.FC<CoolantTemperaturePanelProps> = ({
  title = "냉각수 온도 이상",
  rows,
}) => {
  const router = useRouter();
  return (
    <Panel>
      <PanelHeader>
        <HeaderTitle>{title}</HeaderTitle>
        <HeaderArrow onClick={()=> router.push('/facilities/type?selected=A')}><GoArrowRight /></HeaderArrow>
      </PanelHeader>

      <PanelBody>
        {rows?.map((row) => (
          <Row
            key={row.name}
            variant={row.variant} // 🔥 여기서 행마다 배경색 달라짐
          >
            <RowLabel>{row.name}</RowLabel>
            <div style={{ display: "flex", alignItems: "baseline" }}>
              <RowValue>{row.temp}</RowValue>
              <DeltaText type={row.type}>{row.delta}</DeltaText>
            </div>
          </Row>
        ))}
      </PanelBody>
    </Panel>
  );
};

export default CoolantTemperaturePanel;
