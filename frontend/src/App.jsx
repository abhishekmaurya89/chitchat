import { useState } from 'react'
import User from './pages/User'
import UserContext from './context/context';
import Chat from './pages/Chat';
function App() {
   const [name, setName] = useState("");
  return (
    <UserContext.Provider value={{name,setName}}>
    {name?<Chat/>:<User/>}
    </UserContext.Provider>
  )
}

export default App
