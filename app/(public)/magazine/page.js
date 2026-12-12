import MagazineArticles from "@/components/public/magazine/MagazineArticles";
import { cacheLife } from "next/cache";
import React from "react";

const page = async () => {
  "use cache";
  cacheLife("max");

  return (
    <div>
      <MagazineArticles></MagazineArticles>
    </div>
  );
};

export default page;
