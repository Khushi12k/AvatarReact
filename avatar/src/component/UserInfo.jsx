import React from 'react'

const UserInfo = ({ setShowUserInfo, input, setInput, getFirstLetter }) => {
  return (
    <div id="userInfo">
      <span onClick={() => setShowUserInfo(false)}>&times;</span>

      <div className="content">
        <input
          type="text"
          placeholder="Enter Your Name"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button
          className="cancel"
          onClick={() => setShowUserInfo(false)}
        >
          Cancel
        </button>

        <button
          className="confirm"
          onClick={getFirstLetter}
        >
          Confirm
        </button>
      </div>
    </div>
  )
}

export default UserInfo
