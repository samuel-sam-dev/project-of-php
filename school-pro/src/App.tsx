
import './App.css';

function MyButton() {
  return (
    <button>
      I'm a button
    </button>

  );
}
function MyAp(){
  return(
    <ol>
      <li>names</li>
      <li> hello</li>
    </ol>
  );
}

export default function MyApp() {
  return (
    <div>
      <h1 className="word">Welcome to my app</h1>
      <MyButton />
      <MyAp />
    </div>
  );
}


