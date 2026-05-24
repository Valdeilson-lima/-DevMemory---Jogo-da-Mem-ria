import styled from "styled-components";

// Localize o Container no topo do seu App.styles.ts
export const Container = styled.div`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  gap: 20px;
  padding: 50px 0; 
  padding-bottom: 50px; 

  @media (max-width: 750px) {
    flex-direction: column;
    padding-bottom: 10px; 
  }
`;

export const Info = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-bottom: 20px;

`;

export const LogoLink = styled.a`
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  color: #333;

  h1 {
    font-size: 32px;
    margin-right: 10px;
  }

  strong {
    color: #007bff;
  }
`;

export const InfoArea = styled.div`
  width: 100%;
  text-align: center;
  @media (max-width: 750px) {
    margin: 10px 0;
    text-align: center;
  }
`;

export const GridArea = styled.div`
  flex: 1;
  display: flex;
  justify-content: flex-end;
  margin-bottom: 50px; /* Aumente este valor conforme necessário */
  
  @media (max-width: 750px) {
    justify-content: center;
    margin-bottom: 50px; /* Garante o respiro no mobile também */
  }
`;

export const Grid = styled.div`
  width: 100%;
  max-width: 700px;
  min-height: 400px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
  

  @media (max-width: 750px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 15px;
    padding: 0 20px;
  }
`;