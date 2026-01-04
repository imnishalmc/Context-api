import{BrowserRouter,Routes,Route} from "react-router-dom"
import HomePage from "./pages/homePage"
import SinglePage from "./pages/singlePage"
import EditPage from "./pages/EditPage"
import CreatePage from "./pages/createPage"
import Contextapi_item from "./Contextapi_item"
import Cart from "./components/Cart"
import { CartProvider } from "./context/cartContect"


function App() {

  return (
  //  <BrowserRouter>
  //  <Routes>
  //   <Route path='/home' element={<HomePage/>}  />
  //   <Route path ='/singlepage/:id' element={<SinglePage/>}/>
  //   <Route path ='/editpage/:id' element ={<EditPage/>}/>
  //   <Route path ='/createpage' element ={<CreatePage/>}/>

  //  </Routes>
  //  </BrowserRouter>
  <CartProvider>
    <p className='text-3xl text-center mt-10 '> I am making the add to cart functionality and add the items in the cart</p>
      
      
    

    <Contextapi_item name= " Book" price={200}/>
    <Contextapi_item name= " Laptop" price={90000} />
    <Contextapi_item  name= " Watch" price={2780}/>
    <Contextapi_item name= " Table" price={8000}/>
    <Contextapi_item name= " Jacket" price={200000}/>
    <Cart/>
  </CartProvider>
  )
}

export default App
