import Welcome from './Welcome';
import Student from './Student';

const App = () => {
  return (
    <div className="container">
      <h1 className="main-title">Welcome to React Lab</h1>
      <Welcome name="Student" />
      <hr />
      <h2>Lab Exercise: Student Component</h2>
      <Student name="Faisal Khan" course="Web Development" />
    </div>
  );
};

export default App;
