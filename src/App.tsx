import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

const style={
  table:{
    border: "1px solid black",
    borderCollapse:"collapse"
  }
}

function App() {
  const array = [];

  while(true){
    let name = prompt("이름을 입력하시오")
    if(name==='') break;
    let gender = prompt("성별을 입력하시오")
    let number = prompt("번호를 입력하시오")

    array.push({name:name, gender: gender, number:number})
}
  


    



  return (
    <div>
      <h1 style={{backgroundColor:"blue", color:"white"}}>리액트 안녕</h1>
      <table>
        <thead>
          <tr>
            <th style={{border:"1px solid balck", borderCollapse:"collapse"}}>이름</th>
            <th style={{border:"1px solid balck", borderCollapse:"collapse"}}>성별</th>
            <th style={{border:"1px solid balck", borderCollapse:"collapse"}}>번호</th>
          </tr>
        </thead>
        <tbody>
          {
            array.map((p, x) => <tr key = {x}>
              <td style={{border:"1px solid balck", borderCollapse:"collapse"}}>{p.name}</td>
              <td style={{border:"1px solid balck", borderCollapse:"collapse"}}>{p.gender}</td>
              <td style={{border:"1px solid balck", borderCollapse:"collapse"}}>{p.number}</td>
            </tr> )
          }     
        </tbody>
        
      </table>
      
    </div>
     
    
  )
}  
export default App
