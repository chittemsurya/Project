import { useState } from "react"

function App(){
  let [count,setCount]=useState(0);
return(
  <diV>
    <h1>Count:{count}</h1>
    <button onClick={() => setCount(count = count + 1)}>Click</button>
  </diV>
)
}
export default App