const Header = (params) => {
  return (
    <>
      <h1> {params.course} + Header</h1>
    </>
  )
}

const Content = (params) => {
  return(
    <p> {params.part} {params.exercise} + Content</p>
  )
}

const Total = params => {
  return (
    <p>Number of exercises {params.first + params.second + params.thrid} + Total</p>
  )
}

const App = () => {
  const course = 'Half Stack application development'
  const part1 = 'Fundamentals of React'
  const exercises1 = 10
  const part2 = 'Using props to pass data'
  const exercises2 = 7
  const part3 = 'State of a component'
  const exercises3 = 14

  return (
    <div>
      <Header course={course}/>
      <Content part={part1} exercise={exercises1} />
      <Content part={part2} exercise={exercises2} />
      <Content part={part3} exercise={exercises3} />
      <Total first={exercises1} second={exercises2} thrid={exercises3} />
    </div>
  )
}

export default App