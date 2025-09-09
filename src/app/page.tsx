"use client";

import { useEffect, useState } from "react";

export default function HomePage() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("/api/hello")
      .then((res) => res.json())
      .then((data) => setMessage(data.message));``
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold">Next.js Demo</h1>
      <p className="mt-4 text-green-700">{message}</p>
    </div>
  );
}