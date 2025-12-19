import React, { useEffect, useState } from "react";
import { getArticles } from "../api";

export default function KnowledgeHub() {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const res = await getArticles();
        setArticles(res.data);
      } catch (err) {
        console.error("Error fetching articles:", err);
      }
    };
    fetchArticles();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">📚 Knowledge Hub</h2>
      <div className="space-y-4">
        {articles.length > 0 ? (
          articles.map((article) => (
            <div
              key={article.id}
              className="p-4 border rounded shadow bg-white"
            >
              <h3 className="text-xl font-semibold">{article.title}</h3>
              <p className="text-gray-700">{article.content}</p>
            </div>
          ))
        ) : (
          <p>No articles found.</p>
        )}
      </div>
    </div>
  );
}

