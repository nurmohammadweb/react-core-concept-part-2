import Counter from './counter'
import Batsman from './batsman'
import './App.css'

function App() {
  // normal function
  function handleClick() {
    alert('I am called')
  }

  // arrow function-sys-03-easy-most useful
  const handleClick3 = () => {
    alert('called 3')
  }
 // function diye jokhon parameter patano hoy
  const handleClick5 = (num) => {
    const result = num + 5;
    alert(result);
   }
   
  return (
    <>
      <h1>React + Practice</h1>
      <Batsman> </Batsman>
      <Counter></Counter>

      {/* <button onclick="handleClick()">Click me</button> //---- normal systeam */}

      {/* onclick korar systeam-1 */}
      <button onClick={handleClick}>Click me</button>

      {/* sys-02 */}
      <button onClick={function handleClick() {
           alert('called 2')        
      }}>Click me 2</button>

       {/* sys-03-easy-most useful */}
      <button onClick={handleClick3}>click me 3</button>

      {/* sys-04-esay */}
      <button onClick={() => alert('called 4')}>click me 4</button>
      
      {/* function diye jokhon parameter patano hoy */}
      <button onClick={()=>handleClick5(9)}>click me 5</button>
    </>
  )
}

export default App
