"use client";

import styled from "styled-components";
import SearchDashboard from "@/components/search-dashboard";
import AutoLoadingOverlay from "@/components/common/auto-loading-overlay";

export default function SearchPanel() {
  return (
    <PageWrapper>
      <AutoLoadingOverlay/>
      <SearchDashboard/>
    </PageWrapper>
  );
}

/* ================================
 * Styles
 * ================================ */

const PageWrapper = styled.div`
  width: 100%;
  height: calc(100vh - 70px);
  box-sizing: border-box;
  color: #dce7f7;
  display: flex;
  flex-direction: column;
  position: relative;
`;
