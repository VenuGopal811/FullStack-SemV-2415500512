import { useState } from 'react'

function Button(){
    const [count, setCount] = useState(0)
    const handleBtnClick = () => setCount((count) => count + 1)
    
    return (
        <>
         <button
          type="button"
          className="counter"
          onClick={handleBtnClick}
        >
          Count is {count}
        </button>
        </>
    );
}

export default Button