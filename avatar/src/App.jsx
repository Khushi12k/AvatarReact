import React, { useState } from 'react'
import UserInfo from './component/UserInfo'
import Avatar from './component/Avatar'

const App = () => {
  const [showUserInfo, setShowUserInfo] = useState(false)
  const [showAvatar, setShowAvatar] = useState(false)
  const [input, setInput] = useState("")
  const [avatars, setAvatars] = useState([])

  function getFirstLetter() {
    const firstLetter = input.slice(0, 1).toUpperCase()
    setAvatars([...avatars, { id: Date.now(), avatar: firstLetter }])
    setInput("")
    setShowAvatar(true)
    setShowUserInfo(false)
  }
 const removeAvatar = (id) => {
setAvatars((e) => e.filter((avatar) => avatar.id !== id));
};

  console.log(avatars)

  return (
    <div id="userAvatar">
      {!showUserInfo && (
        <button onClick={() => setShowUserInfo(true)}>+</button>
      )}

      {showUserInfo && (
        <UserInfo
          setShowUserInfo={setShowUserInfo}
          input={input}
          setInput={setInput}
          getFirstLetter={getFirstLetter}
        />
      )}

      {showAvatar && <Avatar avatars={avatars} setShowAvatar={setShowAvatar} removeAvatar={removeAvatar} />}
    </div>
  )
}

export default App
