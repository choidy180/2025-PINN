"use client";

import InventoryStatusPanel from "@/components/panel/inventory-status-panel";
import styled from "styled-components";
import Jgimg from '@/public/IMG_4555.jpg'
import AutoLoadingOverlay from "@/components/common/auto-loading-overlay";
import SkeletonImage from "@/components/skeleton-Image";

const PackingHome = () => {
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
      <InventoryStatusPanel type={"packing"}/>
    </Container>
  )
}

export default PackingHome;

const Container = styled.div`
  width: 100%;
  height: calc(100vh - 70px);
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 30px;
  
  color: white;
  padding: 30px;
`

const Wrapper = styled.div`
  width: 100%;
  height: 100%;

  display: flex;
  justify-content: center;
  align-items: center;

  position: relative;
`