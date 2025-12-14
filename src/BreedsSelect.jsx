// @ts-check
import React from "react";
/**
 * @typedef {object} breedprops
 * @property {object} breeds
 * @property {React.Dispatch<React.SetStateAction<string>>} selected
 * @property {string} value
 * @param {breedprops} props
 * @returns {JSX.Element}
 */


export const BreedsSelect = ({ breeds, selected, value }) => {
  const breedslist = Object.keys(breeds).map((breed) => {
    return <option key={breed} value={breed}>{breed}</option>
  });
  /**
   * @param {React.ChangeEvent<HTMLSelectElement>} event
   */
  const handleChange = (event) => {
    selected(event.target.value);
  }
  return (
    <>
      <select onChange={handleChange} value={value}>
        <option value="" disabled>-- please select breed --</option>
        {breedslist}
      </select>
    </>
  )
}

export default BreedsSelect
