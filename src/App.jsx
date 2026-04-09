import "./App.css";

// Parent Component
function App() {
  const name = "Jaswanth";
  const age = 22;

  return (
    <>    
      <div>
        <Child name={name} age={age} />
      </div>  
    </>

  );
}

// Child Component
function Child(props) {
  return (
    <>
      <div>        
        <GrandChild name={props.name} age={props.age} />
      </div>  
    </>
  );
}

// GrandChild Component
function GrandChild(props) {
  return (
    <>
      <div>
        <h2>Hello World</h2>
      <p>Name: {props.name}</p>
      <p>Age: {props.age}</p>
      </div>
    </>
  );
}

export default App;