// @ts-check
import { useState, useEffect } from "react";
import BreedsSelect from "./BreedsSelect";
import DogImage from "./DogImage";

export const DogListContainer = () => {
  const [breeds, setBreeds] = useState({});
  const [selectedBreed, setSelectedBreed] = useState('');
  const [imglist, setImglist] = useState([]);
  useEffect(() => {
    foruseeffect();
    return () => {
      setBreeds({});
    }
  }, []);
  const foruseeffect = async () => {
    const breedslist = await fetch('https://dog.ceo/api/breeds/list/all');
    setBreeds((await breedslist.json()).message);
  }

  const handleClick = async () => {
    const dogbybreed = await fetch(`https://dog.ceo/api/breed/${selectedBreed}/images/random/4`);
    const dogimg = (await dogbybreed.json()).message;
    setImglist(dogimg.map(img => <li key={img}><DogImage imageUrl={img} /></li>)
)  }


  return (
    <>
      <BreedsSelect breeds={breeds} selected={setSelectedBreed} value={selectedBreed} />
      <button onClick={handleClick}>表示</button>
      <ul>{imglist}</ul>
    </>
  )
}

export default DogListContainer
