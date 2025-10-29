import logo from './logo.svg';
import './App.css';
import Home from './Components/Home/Home';
import Signin from './Components/Signin/Signin' ;
import Singup from  './Components/Signup/Signup';
import { Route , Routes} from 'react-router-dom';

function App() {
  return (
    <>    
  <Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/signin" element={<Signin/>}/>
    <Route path="/signup" element={<Singup/>}/>
  </Routes>
</>

  );
}

export default App;
