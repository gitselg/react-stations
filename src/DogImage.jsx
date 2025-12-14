// @ts-check
// to define the type need to use jsdoc like below
/**
 * define func input and output
 * @param {props} param0 because in this func uses destructuring method, needs to define type of parameter object property like this 
 * 修正 1 (強調解構的必要性):

"Because this function uses the destructuring method, the parameter object properties must be explicitly typed, as shown below." (由於這個函式使用了解構方法，參數物件的屬性必須明確地指定類型，如下所示。)

修正 2 (強調需要定義結構):

"Since the function utilizes destructuring, you need to define the type of the parameter object properties, as detailed below." (由於該函式利用了參數解構，你需要定義參數物件屬性的類型，詳情如下所述。)
 * @typedef {object} props
 * @property {string} imageUrl
 * @returns {JSX.Element}
 */

export const DogImage = ({ imageUrl }) => {
  return (
    <>
      <img src={imageUrl} style={{ width: '150px', height: '150px', objectFit: 'cover' }} />
    </>
  )
}

export default DogImage

/*
Pitfall
Don’t miss the pair of { and } curlies inside of ( and ) when declaring props:

function Avatar({ person, size }) {
  // ...
}
This syntax is called “destructuring” and is equivalent to reading properties from a function parameter:

function Avatar(props) {
  let person = props.person;
  let size = props.size;
  // ...
}
  */