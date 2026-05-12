import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import profile from "./assets/picture.JPG";

function ChildButton({ onButtonClick }) {
  return <button onClick={onButtonClick}>자식 버튼</button>;
}

function Home() {
  const [message, setMessage] = useState("아직 버튼 안 누르심.");

  const handleClick = () => {
    setMessage("자식 컴포넌트의 버튼이 눌려서 부모 텍스트가 바뀌었어요!");
  };

  return (
    <div>
      <h1>4주차</h1>
      <p>{message}</p>
      <ChildButton onButtonClick={handleClick} />
    </div>
  );
}

function About() {
  return (
    <div>
      <h1>자기소개!_!</h1>
      <p>안녕하세요. 저는 최혜영입니다.</p>
      <p>20살 같은 슴두살.</p>
      <p>컴퓨터공학부 학생인데 리엑트 넘 어려워요.</p>
      <img src={profile} alt="프로필" width="200" />
      
    </div>
  );
}

function ApiList() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((response) => response.json())
      .then((data) => setPosts(data))
      .catch((error) => console.log("에러 발생:", error));
  }, []);

  return (
    <div>
      <h1>API 게시글 목록</h1>
      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            <h3>{post.title}</h3>
            <p>{post.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link> |{" "}
        <Link to="/about">About</Link> |{" "}
        <Link to="/api">API List</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/api" element={<ApiList />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;