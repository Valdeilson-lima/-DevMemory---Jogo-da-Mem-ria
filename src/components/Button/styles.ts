import styled from "styled-components";

export const Container = styled.div`

  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 50px;
  gap: 15px;
  color: #fff;
  background-color: #007bff;
  border-radius: 5px;
  cursor: pointer;
  transition: background-color 0.3s;

  &:hover {
    background-color: #0056b3;
  }
`;

export const IconArea = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 5px;
`;

export const Label = styled.div`
  font-size: 18px;
  color: #fff;
  font-weight: bold;
`;  