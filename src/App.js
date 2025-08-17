import './App.css';
import Footer from './customer/Components/Footer/Footer';
import Navigation from './customer/Components/Navigation/Navigation';
import HomePage from './customer/pages/homepage/HomePage';

function App() {
  return (
    <div className="">
      <Navigation/>
     <div>
    <HomePage/>
     </div>
     <Footer/>
    </div>
  );
}

export default App;
