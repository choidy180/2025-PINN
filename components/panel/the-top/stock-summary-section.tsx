/* =========================
 * Types & mock data
 * =======================*/

import { StockSummarySectionProps } from "@/data/temp-data";
import { FaCircleChevronRight } from "react-icons/fa6";
import styled from "styled-components";

export const StockSummarySection: React.FC<StockSummarySectionProps> = ({ items }) => {
  return (
    <>
      <Header>재고현황</Header>
      <SummarySection>
        {items.map((item) => (
          <SummaryCard key={item.id}>
            <SummaryLeft>
              <div className="text">
                <span className="label">{item.label}</span>
                <div className="material">
                  <div>
                    <FaCircleChevronRight />
                    <span>현 재고 수량</span>
                  </div>
                  <SummaryRight>
                    <span className="value">{item.currentQty}</span>
                    <span className="unit">{item.unit}</span>
                  </SummaryRight>
                </div>
              </div>
            </SummaryLeft>
          </SummaryCard>
        ))}
      </SummarySection>
    </>
  );
};

const Header = styled.h2`
  font-size: 30px;
  font-weight: 700;
  margin: 0 0 0px;
  color: white;
  margin-top: 4px;
`;

const SummarySection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const SummaryCard = styled.div`
  border-radius: 10px;
  background: #36527D;
  padding: 20px 30px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border: 1px solid rgba(113, 161, 255, 0.2);
`;

const SummaryLeft = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 8px;

  .text {
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .label {
    font-size: 22px;
    font-weight: 700;
    color: #ffffff;
    line-height: 1.4;
  }

  .material {
    width: 100%;
    font-size: 20px;
    font-weight: 500;
    color: #ffffff;
    gap: 6px;
    display: flex;
    justify-content: space-between;
    align-items: end;

    div {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 4px;
    }

    svg {
      width: 17px;
      height: 15px;
      color: #BFD2EE;
    }
  }
`;

const SummaryRight = styled.span`
  display: flex;
  align-items: baseline;
  gap: 4px;
  transform: translateY(-2px);

  .value {
    font-size: 30px;
    font-weight: 800;
    letter-spacing: -0.04em;
    color: white;
    line-height: 30px;
  }

  .unit {
    font-size: 30px;
    font-weight: 500;
    color: white;
    line-height: 30px;
  }
`;