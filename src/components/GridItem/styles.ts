import styled from "styled-components";

type ContainerProps = {
  showBackground: boolean;
};

export const Container = styled.div<ContainerProps>`
  background-color: ${(props) =>
    props.showBackground ? "#1571FF" : "#E2E3E3"};
  height: 135px;
  border-radius: 20px;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  transition: all ease 0.3s;
 


  &:hover {
    opacity: ${(props) => (props.showBackground ? 1 : 0.8)};
  }
`;
