"use client";

import styled from "styled-components";
import { FiSearch } from "react-icons/fi";
import { IoMdClose } from "react-icons/io";
import { useState } from "react";
import SkeletonImage from "../skeleton-Image";

/* =======================================
 * 데이터 타입 & 샘플 데이터
 * ======================================= */

type CameraInfo = {
  id: string;
  thumbUrl: string; // 리스트에 보이는 작은 이미지
  fullUrl: string;  // 모달에서 보이는 큰 이미지
  date: string;     // 예: "250926"
  startTime: string; // 예: "16:19:22"
  endTime: string;   // 예: "16:23:22"
};

type ProcessRow = {
  id: string;
  label: string; // 공정명
  cameras: CameraInfo[];
};

// 실제 경로/데이터는 여기에서 교체해서 사용
const PROCESS_ROWS: ProcessRow[] = [
  {
    id: "p1",
    label: "자재창고",
    cameras: [
      {
        id: "p1c1",
        thumbUrl: "/IMG_4555.jpg",
        fullUrl: "/IMG_4555.jpg",
        date: "250926",
        startTime: "16:19:22",
        endTime: "16:23:22",
      },
      {
        id: "p1c2",
        thumbUrl: "/IMG_4555.jpg",
        fullUrl: "/IMG_4555.jpg",
        date: "250926",
        startTime: "16:19:22",
        endTime: "16:23:22",
      },
      {
        id: "p1c3",
        thumbUrl: "/IMG_4555.jpg",
        fullUrl: "/IMG_4555.jpg",
        date: "250926",
        startTime: "16:19:22",
        endTime: "16:23:22",
      },
    ],
  },
  {
    id: "p2",
    label: "사출설비",
    cameras: [
      {
        id: "p2c1",
        thumbUrl: "/IMG_4555.jpg",
        fullUrl: "/IMG_4555.jpg",
        date: "250926",
        startTime: "16:19:22",
        endTime: "16:23:22",
      },
      {
        id: "p2c2",
        thumbUrl: "/IMG_4555.jpg",
        fullUrl: "/IMG_4555.jpg",
        date: "250926",
        startTime: "16:19:22",
        endTime: "16:23:22",
      },
      {
        id: "p2c3",
        thumbUrl: "/IMG_4555.jpg",
        fullUrl: "/IMG_4555.jpg",
        date: "250926",
        startTime: "16:19:22",
        endTime: "16:23:22",
      },
    ],
  },
  {
    id: "p3",
    label: "건조공정",
    cameras: [
      {
        id: "p3c1",
        thumbUrl: "/IMG_4555.jpg",
        fullUrl: "/IMG_4555.jpg",
        date: "250926",
        startTime: "16:19:22",
        endTime: "16:23:22",
      },
      {
        id: "p3c2",
        thumbUrl: "/IMG_4555.jpg",
        fullUrl: "/IMG_4555.jpg",
        date: "250926",
        startTime: "16:19:22",
        endTime: "16:23:22",
      },
      {
        id: "p3c3",
        thumbUrl: "/IMG_4555.jpg",
        fullUrl: "/IMG_4555.jpg",
        date: "250926",
        startTime: "16:19:22",
        endTime: "16:23:22",
      },
    ],
  },
  {
    id: "p4",
    label: "패킹, 조립",
    cameras: [
      {
        id: "p4c1",
        thumbUrl: "/IMG_4555.jpg",
        fullUrl: "/IMG_4555.jpg",
        date: "250926",
        startTime: "16:19:22",
        endTime: "16:23:22",
      },
      {
        id: "p4c2",
        thumbUrl: "/IMG_4555.jpg",
        fullUrl: "/IMG_4555.jpg",
        date: "250926",
        startTime: "16:19:22",
        endTime: "16:23:22",
      },
    ],
  },
];

type SelectedState = {
  process: ProcessRow;
  camera: CameraInfo;
} | null;

export default function SearchPanelCctv() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<SelectedState>(null);

  const handleThumbClick = (process: ProcessRow, camera: CameraInfo) => {
    setSelected({ process, camera });
  };

  const handleClose = () => setSelected(null);

  return (
    <PageWrapper>
      {/* 상단 검색바 */}
      <SearchBar>
        <SearchIconWrapper>
          <FiSearch />
        </SearchIconWrapper>
        <SearchInput
          placeholder="QSN00124"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </SearchBar>

      {/* 공정 + 카메라 리스트 */}
      <RowsWrapper>
        {PROCESS_ROWS.map((row) => (
          <ProcessCard key={row.id}>
            <ProcessLabel>{row.label}</ProcessLabel>

            <CamerasWrapper>
              {row.cameras.map((cam) => (
                <CameraThumb
                  key={cam.id}
                  onClick={() => handleThumbClick(row, cam)}
                >
                  <SkeletonImage
                    src={`${cam.thumbUrl}`} 
                    alt={row.label}
                    fill
                    sizes="260px"
                    style={{ objectFit: "cover" }}
                  />
                </CameraThumb>
              ))}
            </CamerasWrapper>
          </ProcessCard>
        ))}
      </RowsWrapper>

      {/* 모달 */}
      {selected && (
        <ModalOverlay onClick={handleClose}>
          <ModalContainer onClick={(e) => e.stopPropagation()}>
            <ModalHeader>
              <ModalTitle>
                <span className="process">{selected.process.label}&nbsp;&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;</span>
                <span className="time">
                  {selected.camera.date} / {selected.camera.startTime} ~{" "}
                  {selected.camera.endTime}
                </span>
              </ModalTitle>

              <CloseButton onClick={handleClose}>
                <IoMdClose />
              </CloseButton>
            </ModalHeader>

            <ModalBody>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={selected.camera.fullUrl} alt={selected.process.label} />
            </ModalBody>
          </ModalContainer>
        </ModalOverlay>
      )}
    </PageWrapper>
  );
}


/* =======================================
 * 스타일
 * ======================================= */

const PageWrapper = styled.div`
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  background-color: #0b1e39;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 18px;
`;

const SearchBar = styled.div`
  width: 100%;
  max-width: 470px;
  height: 46px;
  background-color: #041025;
  border-radius: 4px;
  display: flex;
  align-items: center;
  padding: 0 16px;
  color: #c2cedf;
`;

const SearchIconWrapper = styled.div`
  display: flex;
  align-items: center;
  margin-right: 10px;
  font-size: 18px;
`;

const SearchInput = styled.input`
  border: none;
  outline: none;
  background: transparent;
  width: 100%;
  height: 100%;
  color: #ffffff;
  font-size: 17px;

  &::placeholder {
    color: #6d7c93;
  }
`;

const RowsWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 18px;
`;

const ProcessCard = styled.div`
  width: 100%;
  background-color: #1f3559;
  border-radius: 6px;
  padding: 16px 24px;
  display: flex;
  justify-content: start;
  align-items: center;
  gap: 30px;
`;

const ProcessLabel = styled.div`
  font-size: 22px;
  color: #ffffff;
  white-space: nowrap;
  font-weight: 600;
  width: 200px;
`;

const CamerasWrapper = styled.div`
  flex: 1;
  display: flex;
  gap: 16px;
`;

const CameraThumb = styled.div`
  width: 260px;
  height: 150px;
  border-radius: 4px;
  overflow: hidden;
  background-color: #000;
  position: relative;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    cursor: pointer;
  }
`;

/* ========== 모달 스타일 ========== */

const ModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(3, 10, 24, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 999;
`;

const ModalContainer = styled.div`
  width: 70%;
  max-width: 1100px;
  max-height: 80vh;
  background-color: #1c3557;
  border-radius: 4px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
`;

const ModalHeader = styled.div`
  padding: 14px 24px;
  background-color: #10203A;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const ModalTitle = styled.div`
  display: flex;
  align-items: center;
  color: #ffffff;
  font-size: 15px;

  .process {
    font-weight: 600;
    color: #8898B1;
  }


  .time {
    opacity: 0.9;
  }
`;

const CloseButton = styled.button`
  border: none;
  background: transparent;
  color: #ffffff;
  font-size: 22px;
  cursor: pointer;
`;

const ModalBody = styled.div`
  padding: 24px;
  background-color: #263E62;
  display: flex;
  justify-content: center;
  align-items: center;

  img {
    max-width: 100%;
    max-height: 60vh;
    object-fit: contain;
    display: block;
  }
`;