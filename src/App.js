import Header from './components/header';
import Image from './components/image';
import Articles from './components/articles';
import Tutorial from './components/tutorial';  
import Subscription from './components/subscription';  
import Footer from './components/footer';

function App() {
  return (
    <div className="App">
      <Header />
      <Image />
      <Articles />
      <Tutorial />
      <Subscription />
      <Footer />
    </div>
  );
}

export default App;
