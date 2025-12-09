"use client";

// NavBar.tsx
import React, { useMemo } from "react";
import styled from "styled-components";
import IconLogo from "@/public/icon/logo-icon.svg"
import { BiSolidHome } from "react-icons/bi";
import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";

const NAV_HEIGHT = 68;
const MENU_WIDTH = 170; // 메뉴 버튼 너비 (고정값)

const NavBar = () => {
  const router = useRouter();
  const pathname = usePathname();

  // ✅ 현재 경로에 따른 활성화 인덱스 계산 (0 ~ 5)
  const activeIndex = useMemo(() => {
    if (pathname.includes('warehouse')) return 0;
    if (pathname.includes('/facilities')) return 1;
    if (pathname.includes('/dryer')) return 2;
    if (pathname.includes('/packing')) return 3;
    if (pathname.includes('/assembly')) return 4;
    if (pathname.includes('/search')) return 5;
    return -1; // 선택된 메뉴 없음
  }, [pathname]);

  return (
    <NavWrapper>
      <NavInner>
        {/* 왼쪽 로고 영역 */}
        <LogoArea>
          <Image
            src={IconLogo}
            width={20}
            height={20}
            alt="square-icon"
          />
          <LogoText onClick={() => router.push('/')}>
            <span className="dim">공간 검색 기반</span>
            <span className="accent">리얼 스트리밍</span>
          </LogoText>
        </LogoArea>

        {/* 오른쪽: 메뉴 + 홈 버튼 */}
        <RightGroup>
          <Menu>
            {/* 1. 자재창고 */}
            <MenuItem $active={activeIndex === 0}>
              <button onClick={() => router.push('/warehouse?selected=home')}>자재창고</button>
              <SubMenu>
                <SubMenuItem onClick={() => router.push('/warehouse?selected=home')}>창고</SubMenuItem>
                <SubMenuItem onClick={() => router.push('/warehouse?selected=dryer')}>건조기</SubMenuItem>
              </SubMenu>
            </MenuItem>

            {/* 2. 사출설비 */}
            <MenuItem $active={activeIndex === 1}>
              <button onClick={() => router.push('/facilities/type?selected=A')}>사출설비</button>
              <SubMenu>
                <SubMenuItem onClick={() => router.push('/facilities/type?selected=A')}>A 설비</SubMenuItem>
                <SubMenuItem onClick={() => router.push('/facilities/type?selected=B')}>B 설비</SubMenuItem>
                <SubMenuItem onClick={() => router.push('/facilities/type?selected=C')}>C 설비</SubMenuItem>
                <SubMenuItem onClick={() => router.push('/facilities/type?selected=D')}>D 설비</SubMenuItem>
              </SubMenu>
            </MenuItem>

            {/* 3. 건조실 */}
            <MenuItem $active={activeIndex === 2}>
              <button onClick={() => router.push('/dryer?selected=entrance')}>건조실</button>
              <SubMenu>
                <SubMenuItem onClick={() => router.push('/dryer?selected=entrance')}>입구</SubMenuItem>
                <SubMenuItem onClick={() => router.push('/dryer?selected=situation')}>현황</SubMenuItem>
                <SubMenuItem onClick={() => router.push('/dryer?selected=exit')}>출구</SubMenuItem>
              </SubMenu>
            </MenuItem>

            {/* 4. 패킹 */}
            <MenuItem $active={activeIndex === 3}>
              <button onClick={() => router.push('/packing')}>패킹</button>
            </MenuItem>

            {/* 5. 조립라인 */}
            <MenuItem $active={activeIndex === 4}>
              <button onClick={() => router.push('/assembly')}>조립라인</button>
            </MenuItem>

            {/* 6. 검색 */}
            <MenuItem $active={activeIndex === 5}>
              <button onClick={() => router.push('/search?selected=inquiry')}>검색</button>
            </MenuItem>

            {/* ✅ 움직이는 하얀색 밑줄 (가장 아래 배치) */}
            <ActiveIndicator $index={activeIndex} />
            
          </Menu>

          <RightArea>
            <HomeButton onClick={() => router.push('/')}><BiSolidHome /></HomeButton>
          </RightArea>
        </RightGroup>
      </NavInner>
    </NavWrapper>
  );
};

export default NavBar;

/* styled-components */

const NavWrapper = styled.header`
  width: 100%;
  height: ${NAV_HEIGHT}px;
  background: #051328;
  color: #ffffff;
  padding: 0 35px;
  z-index: 9999;
  border-bottom: 1px solid #2A3648;
  position: relative;
`;

const NavInner = styled.div`
  height: 100%;
  display: flex;
  align-items: center;
`;

const LogoArea = styled.div`
  display: flex;
  align-items: center;
  justify-content: start;
  gap: 10px;
  cursor: pointer;

  img {
    margin-top: 0px;
  }
`;

const LogoText = styled.div`
  font-size: 18px;
  display: flex;
  gap: 4px;

  .dim {
    color: #FFFFFF;
  }

  .accent {
    color: #40A0E5;
  }
`;

const RightGroup = styled.div`
  margin-left: auto;
  height: 100%;
  display: flex;
  align-items: center;
  gap: 24px;
`;

// position: relative 필수 (ActiveIndicator 배치용)
const Menu = styled.ul`
  display: flex;
  height: 100%;
  align-items: stretch;
  position: relative;
`;

// ✅ 하얀색 슬라이딩 바
const ActiveIndicator = styled.div<{ $index: number }>`
  position: absolute;
  bottom: 0; /* 메뉴 하단에 붙이기 */
  left: 0;
  height: 3px; /* 바 두께 */
  background-color: #ffffff; /* 하얀색 */
  
  width: ${MENU_WIDTH-2}px; /* 버튼 너비와 동일 */
  
  /* 위치 이동 애니메이션 */
  transform: translateX(${({ $index }) => $index * MENU_WIDTH + 1}px);
  
  /* 부드러운 전환 효과 */
  transition: transform 0.3s cubic-bezier(0.25, 1, 0.5, 1);
  
  /* 선택된 메뉴가 없을 때(-1)는 숨김 */
  opacity: ${({ $index }) => ($index < 0 ? 0 : 1)};
  z-index: 10;
`;

const SubMenu = styled.div`
  position: absolute;
  top: 100%;
  left: 0;
  width: 100%;
  background: #050b14;
  border-top: 0;
  display: flex;
  flex-direction: column;
  align-items: stretch;

  /* ✅ 수정: 기본적으로 아래로 이동하여 숨김 */
  opacity: 0;
  pointer-events: none;
  transform: translateY(-5px); /* 메뉴가 사라지는 순간 깜빡임을 방지하기 위해 미세하게 위로 숨김 */
  transition: opacity 0.16s ease-out, transform 0.16s ease-out; /* transform도 애니메이션에 포함 */

  border-bottom-left-radius: 4px;
  border-bottom-right-radius: 4px;
  overflow: hidden;
  z-index: 10000; /* 확실하게 위로 띄움 */
`;

// $active prop을 받아 텍스트 색상과 배경색 제어
const MenuItem = styled.li<{ $active?: boolean }>`
  position: relative;
  height: 100%;
  display: flex;
  align-items: stretch;
  
  /* ✅ overflow: visible 추가: 서브 메뉴가 li 밖으로 확장되도록 보장 */
  overflow: visible;

  button {
    width: ${MENU_WIDTH}px;
    height: 100%;
    border: none;
    background: transparent;
    
    background: ${({ $active }) => ($active ? "#3151B9" : "transparent")};
    color: ${({ $active }) => ($active ? "#ffffff" : "#d0d6e0")};
    
    padding: 0 24px;
    font-size: 18px;
    cursor: pointer;
    display: flex;
    justify-content: center;
    align-items: center;
    transition: all ease .15s;
  }

  /* 호버 시 */
  &:hover button {
    background: #3151B9;
    color: #ffffff;
  }

  &:hover ${SubMenu} {
    opacity: 1;
    pointer-events: auto;
  }
`;

const SubMenuItem = styled.button`
  border: none;
  background: transparent;
  height: 52px !important;
  color: #d0d6e0;
  padding: 14px 15px;
  font-size: 18px;
  cursor: pointer;
  text-align: center;
  background-color: #142032 !important;
  transition: all ease-in-out .2s;
  
  width: 100% !important;

  &:hover {
    background: #3151B9 !important;
    color: #ffffff;
  }
`;

const RightArea = styled.div`
  display: flex;
  align-items: center;
`;

const HomeButton = styled.button`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 1px solid #3c4b5e;
  background: #2C4B77;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #A5B9D5;
  cursor: pointer;
  font-size: 16px;
`;