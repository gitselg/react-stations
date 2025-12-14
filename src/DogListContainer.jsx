// @ts-check
import { useState, useEffect } from "react";
import BreedsSelect from "./BreedsSelect";
import DogImage from "./DogImage";

export const DogListContainer = () => {
  const [breeds, setBreeds] = useState({});
  const [selectedBreed, setSelectedBreed] = useState('affenpinscher');
  const [imgUrls, setImgUrls] = useState([]);
  // 1. 修正 useEffect 異步操作，使用 IIFE (立即調用函式) 並處理清理
  useEffect(() => {
    let isMounted = true; // 用於追蹤元件是否已掛載

    const fetchBreeds = async () => {
      try {
        const response = await fetch('https://dog.ceo/api/breeds/list/all');
        const data = await response.json();

        if (isMounted && data.status === 'success') {
          setBreeds(data.message);
        }
      } catch (error) {
        console.error("Error fetching breeds:", error);
      }
    };

    fetchBreeds();

    // 清理函式：在元件卸載時設置 isMounted 為 false
    return () => {
      isMounted = false;
    };
  }, []);

  const handleClick = async () => {
    if (!selectedBreed) {
      return;
    }
    try {
      const dogbybreed = await fetch(`https://dog.ceo/api/breed/${selectedBreed}/images/random/4`);
      const data = await dogbybreed.json();

      if (data.status === 'success') {
        // 💡 最佳實踐：只將 URL 列表存儲到狀態
        setImgUrls(data.message);
      }
    } catch (error) {
      console.error("Error fetching images:", error);
    }
  }

  const dogImageList = imgUrls.map((url) => (
    // 2. 修正：將 key 設置在列表的頂層元素 <li> 上
    <li key={url}>
      <DogImage imageUrl={url} />
    </li>
  ));

  return (
    <>
      <BreedsSelect breeds={breeds} selected={setSelectedBreed} value={selectedBreed} />
      <button onClick={handleClick}>表示</button>
      <ul>{dogImageList}</ul>
    </>
  )
}

export default DogListContainer
