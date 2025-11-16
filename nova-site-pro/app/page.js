'use client'; 
import { useState } from 'react';
import Header from './components/Header';
import TaskInput from './components/TaskInput'; 
import TaskList from './components/TaskList';   
import './styles/style.css' ;
import './images/delete.png'; 

import React from 'react'

const page = () => {
  return (
    <div>
        <Header/>
        <TaskList/>
    </div>
  )
}

export default page
