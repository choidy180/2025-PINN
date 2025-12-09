"use client";

import AutoLoadingOverlay from "@/components/common/auto-loading-overlay";
import InventoryStatusPanel from "@/components/panel/inventory-status-panel";
import styled from "styled-components";
import Jgimg from '@/public/IMG_4555.jpg'
import SkeletonImage from "@/components/skeleton-Image";


const Facilities = () => {
  return (
    <Container>
      <AutoLoadingOverlay/>
      <VideoWrapper>
        <SkeletonImage
          src={Jgimg}
          alt="image"
          fill
          style={{objectFit: "cover"}}
        />
      </VideoWrapper>
      <InventoryStatusPanel type="facilities-type"/>
    </Container>
  )
}

export default Facilities;

const Container = styled.div`
  width: 100%;
  height: calc(100vh - 70px);
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 30px;
  gap: 30px;
  
  color: white;
`

const VideoWrapper = styled.div`
  width: 100%;
  height: 100%;
  position: relative;
`