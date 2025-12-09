// Home.tsx (수정된 코드)

"use client";
import React, { useState, useEffect } from "react"; // ✅ useState, useEffect import 추가
import { coolantRows, defaultDryerRows, defaultDwellStatus, defaultPressureRows, defaultRows, MoldTemperatureImbalanceRows } from "@/data/temp-data";
import styled from "styled-components";
import MaterialStockPanel from "@/components/panel/material-stock-panel";
import InjectionPressurePanel from "@/components/panel/injection-pressure-panel";
import CoolantTemperaturePanel from "@/components/panel/coolant-temperature-panel";
import DwellTimePanel from "@/components/panel/dwell-time-panel";
import DryerTemperaturePanel from "@/components/panel/dryer-temperature-panel";
import TempImage from "@/public/default-factory.png";
import SkeletonImage from "@/components/skeleton-Image";
import AutoLoadingOverlay from "@/components/common/auto-loading-overlay";

// 시간 포맷 함수
const formatTime = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');

  // 'YYYY. MM. DD. HH:mm 기준' 형식으로 포맷합니다.
  return `${year}. ${month}. ${day}. ${hours}:${minutes} 기준`;
};


export default function Home() {
  // ✅ 1. 현재 시간을 상태로 관리
  const [currentTime, setCurrentTime] = useState(new Date());

  // ✅ 2. 1분(60초)마다 시간을 업데이트
  useEffect(() => {
    // 1분(60000ms) 간격으로 시간을 업데이트하는 타이머 설정
    const timerId = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000); // 1분 = 60000 밀리초

    // 컴포넌트 언마운트 시 타이머 정리
    return () => clearInterval(timerId);
  }, []); // 최초 1회만 실행

  // ✅ 3. 포맷된 시간 문자열 생성
  const timeString = formatTime(currentTime);

  return (
    <Container>
      <ContentShell>
        <Wrapper>
          <MaterialStockPanel rows={defaultRows}/> 
          <DryerTemperaturePanel title={"건조기 온도 이상"} rows={defaultDryerRows}/>
          <InjectionPressurePanel rows={defaultPressureRows}/> 
          <CoolantTemperaturePanel rows={coolantRows}/>
          <DryerTemperaturePanel title={"금형 온도 불균형"} rows={MoldTemperatureImbalanceRows}/>
          <DwellTimePanel status={defaultDwellStatus}/>
        </Wrapper>
        {/* ✅ 4. BaseLineDate에 실시간 시간 적용 */}
        <BaseLineDate>{timeString}</BaseLineDate>
        <ContentWrapper>
          <ImageBox>
            <SkeletonImage
              src={TempImage}
              fill
              alt="wallpaper"
              style={{ objectFit: "cover", borderRadius: "8px", overflow: "hidden" }}
            />
          </ImageBox>
        </ContentWrapper>
      </ContentShell>
      <AutoLoadingOverlay/>
    </Container>
  );
}

const Container = styled.div`
  width: 100%;
  height: calc(100vh - 70px); 
  background-color: #101828;
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  align-items: stretch;
`;

const ContentShell = styled.div`
  flex: 1;
  background: #0a1b36;
  border: 1px solid #464e5e;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  min-height: 0;
`;

const Wrapper = styled.div`
  width: 100%;
  padding: 20px 20px 0 20px;
  gap: 10px;
  display: grid;
  grid-template-columns: .6fr 1fr 1fr 1fr 1fr 1fr;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  color: white;
`;

const BaseLineDate = styled.p`
  width: 100%;
  text-align: right;
  color: #8898B1;
  padding: 6px 20px;
  font-size: 16px;
`;

// 이미지 영역의 높이를 확보하는 핵심
const ContentWrapper = styled.div`
  width: 100%;
  flex: 1; 
  padding: 0 16px 20px 16px;
  box-sizing: border-box;
  position: relative;
  min-height: 0;
`;

const ImageBox = styled.div`
  position: relative;
  width: 100%;
  height: 100%; 
  border-radius: 8px;
  overflow: hidden;
`;