import Counter from './Counter';
import Batsman from './Batsman';
import './App.css'

function App() {

  function handleClick(){
    alert('I am clicked');
  }


  return (
    <> 
     <Batsman></Batsman> 
    <Counter></Counter>
   
     
      <button onClick={handleClick}>Click me</button>
    
    </>
  )
}

export default App
