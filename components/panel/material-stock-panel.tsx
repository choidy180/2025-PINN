// MaterialStockPanel.tsx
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
import { MaterialStockRow } from "@/data/temp-data";
import { GoArrowRight } from "react-icons/go";
import { useRouter } from "next/navigation";

interface MaterialStockPanelProps {
  title?: string;
  rows?: MaterialStockRow[];
}

const RightText = styled.span`
  color: #c0c9dd;
  font-size: 14px;
  display: flex;
  align-items: center;


  strong {
    color: #ffffff;
    font-weight: 700;
    display: inline-block;
    min-width: 46px;
    text-align: right;
    font-size: 16px;
  }
`;

const MaterialStockPanel: React.FC<MaterialStockPanelProps> = ({
  title = "자재창고",
  rows,
}) => {
  const router = useRouter();
  return (
    <Panel>
      <PanelHeader>
        <HeaderTitle>{title}</HeaderTitle>
        <HeaderArrow onClick={()=> router.push('/warehouse?selected=home')}><GoArrowRight/></HeaderArrow>
      </PanelHeader>

      <PanelBody>
        {rows?.map((row) => (
          <Row key={row.name} variant="neutral">
            <RowLabel>{row.name}</RowLabel>
            <RightText>
              재고 수량 <strong>{row.quantity}개</strong>
            </RightText>
          </Row>
        ))}
      </PanelBody>
    </Panel>
  );
};

export default MaterialStockPanel;
