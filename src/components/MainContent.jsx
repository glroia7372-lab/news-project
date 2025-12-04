import { useContext, useState, useEffect } from "react";
import NewsCard from "./NewsCard/NewsCard";
import { StatusContext } from "../store/status-context";
export default function MainContent({ query }) {
  const { callStatus } = useContext(StatusContext);
  useEffect(() => {
    fetchNews();
  }, [callStatus, query]);

  async function fetchNews() {
    const key = import.meta.env.VITE_NEWS_API_KEY;
    const country = "us";
    let api_url = `https://newsapi.org/v2/${callStatus}`;

    if (callStatus === "top-headlines") {
      api_url += `?country=${country}&apiKey=${key}`;
    } else {
      api_url += `?q=${query}
            &sortBy=popularity
            &apiKey=${key}`;
    }

    const response = await fetch(api_url);
    const data = await response.json();
    console.log(data.articles);

    setNews(data.articles);
  }
  const [news, setNews] = useState([]);
  return (
    <main className="mt-12 flex-1">
      <section className="grid gap-6 xl:grid-cols-3 sm:grid-cols-2">
        {news.map((article) => (
          <NewsCard key={article.url} {...article} />
        ))}
      </section>
    </main>
  );
}
