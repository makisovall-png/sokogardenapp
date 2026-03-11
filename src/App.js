import './App.css';
import { BrowserRouter as Router, Routes, Route, Link  } from 'react-router-dom';
import Get_products from './components/Get_products';
import Add_products from './components/Add_products';
import Signup from './components/Signup';
import Signin from './components/Signin';
import Notfound from './components/Notfound';

function App() {
  return (
   <Router>
     <div className="App">
      <header className="App-header">
        <h1>Welcome to sokogarden</h1>
      </header>
      {/* Below are our different routes togeher with he different components  */}
      <Routes>
        <Route path = '/' element = {<Get_products />} />
        <Route path = '/addproducts' element = {<Add_products/>} />
        <Route path = '/signup' element = {<Signup/>} />
        <Route path = '/signin' element = {<Signin/>} />
        <Route path = '*' element = {<Notfound/>} />
      </Routes>
    </div>
   </Router>
  );
}

export default App;
