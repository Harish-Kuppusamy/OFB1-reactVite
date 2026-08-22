import { useEffect, useRef, useState } from "react";
import axios from "axios";

function App() {
  const [userId, setUserId] = useState("")
  const [user, setUser] = useState(null)
  const [isLoading, setisLoading] = useState(false)
  const inputRef = useRef(null)

  // handleInputChange
  const handleChange = (e) => {
    setUserId(e.target.value)
  }

  //handleClick
  const handleClick = (e) => {
    e.preventDefault()
    setUserId("")
  }

  //toFetchTheData
  const handleFetch = async (e) => {
    e.preventDefault()
    setisLoading(true)
    try {
      // used axios for fetch the data
      const { data } = await axios.get(`https://jsonplaceholder.typicode.com/users/${userId}`)
      setUser(data)
      setisLoading(false)
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {

    //fetchApiWhilePageInitialRender
    //  const fetcUser =  async ( ) => {
    //    const { data } = await axios.get(`https://jsonplaceholder.typicode.com/users/${userId}`)
    //    setUser(data)
    //    console.log(data);
    //  }
    //   fetcUser()

    //focusTheInput for Initial Loading
    inputRef.current.focus()
    console.log(inputRef.current);
  }, [])

  return (
    <>
      <h1>fetch User Details </h1>
      <>
        <form>
          {/* controlled Inputs */}
          <input
            ref={inputRef}
            value={userId}
            type="number"
            placeholder='enter numbet between ( 1 - 10 )'
            onChange={handleChange}
          />
          {/* fetchUser */}
          <button onClick={handleFetch}>Fetch User</button>
          {/* reseT */}
          <button onClick={handleClick}>reset</button>
          <p>user id {userId}</p>

          {/* conditional rendering only renders if isLoading is true means */}
          {isLoading && <p>fetching user is loading please wait </p>}
          {/* if user Fetched means show data or fallback p tag */}
          {user ? <div>
            <h1>userName: {user.name}</h1>
            <h2>userEmail;{user.email}</h2>
          </div> : <p>No users Found</p>}
        </form>
      </>
    </>
  )
}
export default App
