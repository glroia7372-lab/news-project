import { useState, useEffect, useRef } from "react";
import NewsCard from "./components/NewsCard/NewsCard";
import { mockNewsData } from "./mock_data";
import MainHeader from "./components/MainHeader";
import { StatusContext, StatusProvider } from "./store/status-context";
import MainContent from "./components/MainContent";
function App() {
  const [query, setQuery] = useState("고양이");
  console.log(query);
  const inputRef = useRef();
  function handleSearch(e) {
    e.preventDefault();

    setQuery(inputRef.current.value);
  }
  return (
    <StatusProvider>
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-6 py-12">
        <MainHeader onSearch={handleSearch} inputRef={inputRef} />
        <MainContent query={query} />
      </div>
    </StatusProvider>
  );
}

export default App;
