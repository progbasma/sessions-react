import React ,{ useEffect } from 'react';
import { useNavigate } from 'react-router';
const Protectedroute = ({children}) => {
const navigate = useNavigate();

  const user =JSON.parse( localStorage.getItem("user"));
  console.log(user);

  if (user.role=="user") {
    return <h1>not  authenticated</h1>
  }
  else if(!user){
    return navigate("/login");
  }

   return children;
}
 
export default Protectedroute;