import React from 'react'

const Avatar = ({ avatars, setAvatars,removeAvatar}) => {

 
  return (
    <div id="avatars">

      {avatars.map((obj) => (
        <p key={obj.id}>
        {
            <>
            <span>{obj.avatar}</span>
            <span onClick={() => removeAvatar(obj.id)} style={{ cursor: "pointer"}}>&times;</span>
            

            {/* <div className="sureBox">
              <h4>Are you sure to delete this account?</h4>
             <button>cancel</button>
             <button>sure</button>
            </div> */}
        
            </>
        }
            </p>
      ))}
    </div>
  )
}

export default Avatar
