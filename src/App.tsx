import { useEffect, useState } from "react";
import * as C from "./App.styles";
import { FaBrain } from "react-icons/fa6";
import { MdRestartAlt } from "react-icons/md";
import { InfoItem } from "./components/infoItem";
import { Button } from "./components/Button";
import type { GridItemType } from "./types/gridItemType";
import { items } from "./data/items";
import { GridItem } from "./components/GridItem";
import { formatTimeElapsed } from "./utils/formatTimeElapsed";

export function App() {
  const [playing, setPlaying] = useState<boolean>(false);
  const [timeElapsed, setTimeElapsed] = useState<number>(0);
  const [moveCount, setMoveCount] = useState<number>(0);
  const [shownCount, setShownCount] = useState<number>(0);
  const [gridItems, setGridItems] = useState<GridItemType[]>([]);

  useEffect(() => {
    handleRestart();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      if (playing) {
        setTimeElapsed(timeElapsed + 1);
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [playing, timeElapsed]);

  useEffect(() => {
    if (
      playing &&
      gridItems.length > 0 &&
      gridItems.every((item) => item.permanentShown)
    ) {
      setPlaying(false);
    }
  }, [playing, gridItems]);

  function handleRestart() {
    setTimeElapsed(0);
    setMoveCount(0);
    setShownCount(0);

    setPlaying(true);
    let tmpGrid: GridItemType[] = [];

    for (let i = 0; i < items.length * 2; i++) {
      tmpGrid.push({
        item: null,
        shown: false,
        permanentShown: false,
      });
    }

    for (let w = 0; w < 2; w++) {
      for (let i = 0; i < items.length; i++) {
        let pos = -1;
        while (pos < 0 || tmpGrid[pos].item !== null) {
          pos = Math.floor(Math.random() * (items.length * 2));
        }
        tmpGrid[pos].item = i;
      }
    }

    setGridItems(tmpGrid);
  }

  function handleItemClicked(index: number) {
    if (playing && index !== null && shownCount < 2) {
      let tmpGrid = [...gridItems];

      if (
        tmpGrid[index].permanentShown === false &&
        tmpGrid[index].shown === false
      ) {
        tmpGrid[index].shown = true;
        setShownCount(shownCount + 1);
      }

      setGridItems(tmpGrid);

      if (shownCount === 1) {
        const opened = tmpGrid.filter((item) => item.shown === true);
        if (opened.length === 2) {
          if (opened[0].item === opened[1].item) {
            let tmpGrid = [...gridItems];
            for (let i in tmpGrid) {
              if (tmpGrid[i].shown) {
                tmpGrid[i].permanentShown = true;
                tmpGrid[i].shown = false;
              }
            }
            setGridItems(tmpGrid);
            setShownCount(0);
          } else {
            setTimeout(() => {
              let tmpGrid = [...gridItems];
              for (let i in tmpGrid) {
                if (tmpGrid[i].shown) {
                  tmpGrid[i].shown = false;
                }
              }
              setGridItems(tmpGrid);
              setShownCount(0);
            }, 1000);
          }
        }
        setMoveCount(moveCount + 1);
      }
    }
  }
  return (
    <C.Container>
      <C.Info>
        <C.LogoLink>
          <FaBrain size={34} />
          <h1>
            Dev<strong>Memory</strong>
          </h1>
        </C.LogoLink>

        <C.InfoArea>
          <InfoItem label="Tempo" value={formatTimeElapsed(timeElapsed)} />
          <InfoItem label="Movimentos" value={moveCount.toString()} />
        </C.InfoArea>

        <Button
          label="Reiniciar"
          onClick={handleRestart}
          icon={<MdRestartAlt size={25} />}
        />
      </C.Info>

      <C.GridArea>
        <C.Grid>
          {gridItems.map((item, index) => (
            <GridItem
              key={index}
              item={item}
              onClick={() => handleItemClicked(index)}
            />
          ))}
        </C.Grid>
      </C.GridArea>
    </C.Container>
  );
}
