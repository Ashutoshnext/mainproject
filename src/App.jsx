import { useState } from "react"


function App() {
  const [count, setCount] = useState(0)

  return (
   <>
    <div className="container" style={{width:'100%',height:'100vh' , backgroundColor:'black',color:'white'}}>
      <h1>{count}</h1>
      <button onClick={()=>setCount(count+1)}>➕</button>
      <button onClick={()=>setCount(count-1)}>➖</button>
    </div>
   </>
  )
}

export default App
