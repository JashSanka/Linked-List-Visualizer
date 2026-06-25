import {useState} from 'react'

import Header from "./components/header/Header"
import Code from "./components/code/Code"
import Visualiser from './components/visualiser/Visualiser'
function App() {
  const [code,setCode]=useState(`
    
class Node:
    def __init__(self, data):   # data -> value stored in node
        self.data = data
        self.next = None


def detectCycle(head):
  `)

  return (
    <div>
      <Header/>
      <Code code={code} setCode={setCode}/>
      <Visualiser code={code}/>
    </div>
  )
}

export default App
