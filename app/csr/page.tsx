"use client";

import React, { useState, useEffect } from "react";

export default function Page() {
  const [pikachu, setPikachu] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch("https://pokeapi.co/api/v2/pokemon/pikachu");
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const result = await response.json();
      const sprite = result?.sprites?.front_default;
      setPikachu(sprite);
    };

    fetchData().catch((e) => {
      // handle the error as needed
      console.error("An error occurred while fetching the data: ", e);
    });
  }, []);

  return (
    pikachu && (
      <img
        src={pikachu}
        height={500}
        width={500}
        alt="picture of Pikachu"
      ></img>
    )
  );
}
