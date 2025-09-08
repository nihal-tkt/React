const Hello = (props) => {
  console.log(props)
  return (
    <div>
      <p>
        Hello {props.name}!, you are {props.age} years old 
      </p>
    </div>
  )
}

const App = () => {
  const name = 'Peter'
  const age = 10

  return (
    <div>
      <h1>Greetings</h1>
      <Hello name={name} age={age} />
      <Hello name='Nihal' age={20} />
    </div>
  )
}
export default App

