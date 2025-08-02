const Hello = (props) => {
  console.log(props)
  console.log("hi")

  return (
    <div>
      <p>Hello {props.name}, you are {props.age} years old</p>
    </div>
  )
}

const App = () => {
  const name ='Peter';
  const age = 10;
  return (
    <div>
      <h1>Greetings</h1>

      <Hello name='mohamed' age = {12}/>
      <Hello name={name} age={age} />
    </div>
  )
}
export default App;