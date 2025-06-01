import type { JSX } from 'react';

const App = () => {
  const Header = ({ courseName }: { courseName: string }): JSX.Element => (
    <h1>{courseName}</h1>
  );

  const Content = ({
    name,
    exerciseCount,
  }: {
    name: string;
    exerciseCount: number;
  }): JSX.Element => (
    <p>
      {name} {exerciseCount}
    </p>
  );

  const Total = ({ totalExercises }: { totalExercises: number }): JSX.Element => (
    <p>Number of excercises {totalExercises}</p>
  );

  const courseName = 'Half Stack application development';
  const courseParts = [
    {
      name: 'Fundamentals',
      exerciseCount: 10,
    },
    {
      name: 'Using props to pass data',
      exerciseCount: 7,
    },
    {
      name: 'Deeper type usage',
      exerciseCount: 14,
    },
  ];

  const totalExercises = courseParts.reduce((sum, part) => sum + part.exerciseCount, 0);

  return (
    <div>
      <Header courseName={courseName} />
      <Content name={courseParts[0].name} exerciseCount={courseParts[0].exerciseCount} />
      <Content name={courseParts[1].name} exerciseCount={courseParts[1].exerciseCount} />
      <Content name={courseParts[2].name} exerciseCount={courseParts[2].exerciseCount} />
      <Total totalExercises={totalExercises} />
    </div>
  );
};

export default App;
