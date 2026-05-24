import type React from "react";
import * as C from "./styles";

type Props = {
  label: string;
  icon?: React.ReactNode;
  onClick: React.MouseEventHandler<HTMLDivElement>;
};

export function Button({ label, icon, onClick }: Props) {
  return (
    <C.Container onClick={onClick}>
      <C.IconArea>{icon}</C.IconArea>
      <C.Label>{label}</C.Label>
    </C.Container>
  );
}
