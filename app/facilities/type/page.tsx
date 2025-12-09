"use client";

import AutoLoadingOverlay from "@/components/common/auto-loading-overlay";
import FacilitiesDashboard from "@/components/facilities-dashboard";
import styled from "styled-components";

const FacilitiesTypeA = () => {
  return (
    <Container>
      <AutoLoadingOverlay/>
      <FacilitiesDashboard/>
    </Container>
  )
}

export default FacilitiesTypeA;

const Container = styled.div`
  width: 100%;
  height: calc(100vh - 70px);
  display: flex;
  justify-content: center;
  align-items: center;
  
  color: white;
`