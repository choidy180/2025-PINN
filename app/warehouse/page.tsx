"use client";

import AutoLoadingOverlay from "@/components/common/auto-loading-overlay";
import DryerWarehouseDashboard from "@/components/dryer-warehouse-dashboard";
import styled from "styled-components";

const WareHouseHome = () => {
  return (
    <Container>
      <AutoLoadingOverlay />
      <DryerWarehouseDashboard/>
    </Container>
  )
}

export default WareHouseHome;

const Container = styled.div`
  width: 100%;
  height: calc(100vh - 70px);
  display: flex;
  justify-content: center;
  align-items: center;
  color: white;
`