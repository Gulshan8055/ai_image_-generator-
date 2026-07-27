import { useState, useEffect } from "react";
import styled, { ThemeProvider } from "styled-components";
import { darkThems, lightThems } from "./utils/Thems";

import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/Nabar";
import Home from "./pages/Home/Home";
import CreatePost from "./pages/Createpost/Createpost";

const Container = styled.div`
  width: 100%;
  height: 100vh;
  display: flex;
  background: ${({ theme }) => theme.bg};
  color: ${({ theme }) => theme.text_primary};
  overflow-x: hidden;
  overflow-y: hidden;
  transition: all 0.2s ease;
`;

const Wrapper = styled.div`
  height: 100%;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  flex: 3;
`;

function App() {
  // useEffect(() => {
  //   const [data, setData] = useState(" ");
  //   fetch("http://localhost/api/post/")
  //     .then((res) => res.json())
  //     .then((result) => setData(result.data));
  // }, []);

  return (
    <ThemeProvider theme={darkThems}>
      <Container>
        <Wrapper>
          <BrowserRouter>
            <Navbar />
            <Routes>
              <Route path="/" exact element={<Home />} />
              <Route path="/post" exact element={<CreatePost />} />
            </Routes>
          </BrowserRouter>
        </Wrapper>
      </Container>
    </ThemeProvider>
  );
}

export default App;
