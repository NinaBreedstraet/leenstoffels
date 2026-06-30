"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import styles from "./Home.module.scss";

const COLS = 4;
const CELL_COUNT = 9;
const DEFAULT_RATIO = 1;

type ImgData = { src: string; ratio: number };

function buildColumnAssignment(count: number, numCols: number) {
  const columns: number[][] = Array.from({ length: numCols }, () => []);
  const heights = Array(numCols).fill(0);

  for (let index = 0; index < count; index++) {
    const shortest = heights.indexOf(Math.min(...heights));
    columns[shortest].push(index);
    heights[shortest] += 1 / DEFAULT_RATIO;
  }

  return columns;
}

function getColumnFlexGrow(indices: number[], cells: ImgData[]) {
  const ratios = indices.map((i) => cells[i].ratio);
  const avg = ratios.reduce((a, b) => a + b, 0) / ratios.length;
  return avg;
}

const allImages = [
  "/images/1.png",
  "/images/2.png",
  "/images/3.png",
  "/images/4.png",
  "/images/star.png",
  "/images/5.png",
  "/images/6.png",
  "/images/7.png",
  "/images/8.png",
  "/images/9.png",
  "/images/10.png",
  "/images/buttons1.png",
  "/images/11.png",
  "/images/1.png",
  "/images/2.png",
  "/images/3.png",
  "/images/buttons3.png",
  "/images/4.png",
  "/images/5.png",
  "/images/6.png",
  "/images/buttons2.png",
  "/images/7.png",
  "/images/8.png",
  "/images/9.png",
  "/images/10.png",
  "/images/11.png",
  "/images/1.png",
  "/images/star2.png",
  "/images/2.png",
  "/images/3.png",
  "/images/4.png",
  "/images/5.png",
  "/images/6.png",
  "/images/7.png",
  "/images/8.png",
  "/images/9.png",
  "/images/10.png",
  "/images/11.png",
];

export default function Home() {
  const [cells, setCells] = useState<ImgData[]>(() =>
    allImages
      .slice(0, CELL_COUNT)
      .map((src) => ({ src, ratio: DEFAULT_RATIO })),
  );

  const ratioCache = useRef<Map<string, number>>(new Map());
  const cellToChangeRef = useRef(0);
  const nextIndexRef = useRef(CELL_COUNT % allImages.length);

  const columnAssignment = useMemo(
    () => buildColumnAssignment(CELL_COUNT, COLS),
    [],
  );

  function loadRatio(src: string, onLoaded: (ratio: number) => void) {
    const cached = ratioCache.current.get(src);
    if (cached) {
      onLoaded(cached);
      return;
    }
    const img = new Image();
    img.onload = () => {
      const ratio = img.naturalWidth / img.naturalHeight;
      ratioCache.current.set(src, ratio);
      onLoaded(ratio);
    };
    img.src = src;
  }

  // Echte ratio's van de initiële cellen ophalen
  useEffect(() => {
    cells.forEach((cell, index) => {
      loadRatio(cell.src, (ratio) => {
        setCells((prev) => {
          const updated = [...prev];
          updated[index] = { ...updated[index], ratio };
          return updated;
        });
      });
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Eén interval, blijft de hele levensduur van het component bestaan
  useEffect(() => {
    const interval = setInterval(() => {
      const changeIndex = cellToChangeRef.current;
      const newSrc = allImages[nextIndexRef.current];

      loadRatio(newSrc, (ratio) => {
        setCells((prev) => {
          const updated = [...prev];
          updated[changeIndex] = { src: newSrc, ratio };
          return updated;
        });
      });

      cellToChangeRef.current = (changeIndex + 1) % CELL_COUNT;
      nextIndexRef.current = (nextIndexRef.current + 1) % allImages.length;
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={styles.wrapper}>
      <div className={styles.grid}>
        {columnAssignment.map((indices, ci) => (
          <div
            className={styles.column}
            key={ci}
            style={{ flex: `${getColumnFlexGrow(indices, cells)} 1 0` }}
          >
            {indices.map((index) => {
              const img = cells[index];
              return (
                <div
                  className={styles.cell}
                  style={{ flex: `${1 / img.ratio} 1 0` }}
                  key={index}
                >
                  <img
                    src={img.src}
                    className={styles.image}
                    key={`${index}-${img.src}`}
                  />
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
