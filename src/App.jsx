import './App.css'
import Dis from './components/display'
import Head from './components/header'
import { Gives } from './store/main-content'
function App() {
  return <Gives>
    <div className='main'>
    <Head/>
    <Dis/>
    </div>
  </Gives>
  

}

export default App
