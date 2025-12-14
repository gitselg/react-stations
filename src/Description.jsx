// @ts-check
import { useState } from 'react';
import DogImage from './DogImage';

export const Description = () => {
   const [dogUrl, setDogUrl] = useState('https://images.dog.ceo/breeds/finnish-lapphund/img_3801.jpg');
  return (
    <>
      <p>hihihi</p>
      <DogImage imageUrl={dogUrl} />
      <button onClick={async () => {
        let dogfetch = await fetch('https://dog.ceo/api/breeds/image/random');
        let dog = await dogfetch.json();
        setDogUrl(dog.message)
      }}>update</button>
    </>
  )
}

export default Description
