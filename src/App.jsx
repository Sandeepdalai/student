import Firstpage from "./Component/mainpage/Firstpage"
import FoodSection from "./Component/mainpage/FoodSection"
import Navbar from "./Component/Navbar"
import "./index.css"

const App = () => {
return (
    <div id="app">
 <Navbar/>
<Firstpage/>
<FoodSection/>
    </div>
)
    
}

export default App