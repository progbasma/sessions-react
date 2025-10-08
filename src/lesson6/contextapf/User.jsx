import React, { useContext } from 'react'
import { Usercontext } from './Page2'
import { Themecontext } from './Page2'



function User() {

const user=useContext(Usercontext);
const theme=useContext(Themecontext);
  return (
    <>
      <div>{user.name} from use context</div>
      <div>{theme.name} from use context</div>
   </>
  )
}

export default User