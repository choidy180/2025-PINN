"use client";

import InventoryStatusPanel from "@/components/panel/inventory-status-panel";
import styled from "styled-components";
import Jgimg from '@/public/IMG_4555.jpg'
import AutoLoadingOverlay from "@/components/common/auto-loading-overlay";
import SkeletonImage from "@/components/skeleton-Image";

const AssemblyLineHome = () => {
  return (
    <Container>
      <AutoLoadingOverlay/>
      <Wrapper>
        <SkeletonImage
          src={Jgimg}
          alt="image"
          fill
          style={{objectFit: "cover"}}
        />
      </Wrapper>
      <InventoryStatusPanel type={"assembly"}/>
    </Container>
  )
}

export default AssemblyLineHome;

const Container = styled.div`
  position: relative;
  width: 100%;
  height: calc(100vh - 70px);
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 30px;
  color: white;
  gap: 30px;
`

const Wrapper = styled.div`
  width: 100%;
  height: 100%;
  position: relative;

  display: flex;
  justify-content: center;
  align-items: center;
`

