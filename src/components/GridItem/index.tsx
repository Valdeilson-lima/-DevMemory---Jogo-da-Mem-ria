import type { GridItemType } from "../../types/gridItemType";
import * as C from "./styles";
import { items } from "../../data/items";
import { FaQuestion } from "react-icons/fa6"; 

type Props = {
  item: GridItemType;
  onClick: () => void;
};

export function GridItem({ item, onClick }: Props) {
  // Capturamos o componente do ícone para renderizá-lo
  const IconComponent = item.item !== null ? items[item.item].icon : null;

  return (
    <C.Container 
      onClick={onClick} 
      showBackground={item.permanentShown || item.shown}
    >
      {/* Se o item estiver escondido, mostra a interrogação */}
      {!item.permanentShown && !item.shown && 
        <FaQuestion size={40} color="#CCC" />
      }

      {/* Se o item estiver visível, mostra o ícone correspondente */}
      {(item.permanentShown || item.shown) && IconComponent &&
        <IconComponent size={40} color="#FFF" />
      }
    </C.Container>
  );
}
