import React from 'react'
import Layout from './Layout'
import { createContext } from 'react';

export const Usercontext=createContext();
export const Themecontext=createContext();

const user={name:"ahmed"};
const theme={name:"darkmode"};

function Page2() {
  return (
    <Themecontext.Provider value={theme}>
    <Usercontext.Provider value={user}>
      <Layout/>
    </Usercontext.Provider>
    </Themecontext.Provider>
  )
}

export default Page2