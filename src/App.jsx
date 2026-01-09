import {useState,useEffect} from 'react'

function App(){

  const[password,setPassword] = useState("ABCSHB")
  const[length,setLength] = useState(20)
  const[number,setNumber] = useState(false)
  const[character,setCharacter] = useState(false)

  function GeneratePassword(){
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if(number)
      str+= "1234567890"

    if(character)
      str+="!@#$$%^&*({}"
    

    let pass = "";
    for(let i=0;i<length;i++){
      pass =pass + str[Math.floor(Math.random()*str.length)]

     
    }
     setPassword(pass)
  }

  useEffect(()=>{
    GeneratePassword();
  },[length,number,character])


  return (
    <div style={{paddingTop:"20px",fontSize:"20px", height:"320px", width:"1000px", border:"3px solid black", backgroundColor:"azure", margin:"auto", marginTop:'200px', textAlign:"center"}}>
    <h1>{password}</h1>
    <input type="range" min={5} max={50} value={length} onChange={(e)=>setLength(e.target.value)}></input>
    <label>Length {length}</label>
    <input type="checkbox"  onChange={()=>setNumber(!number)}></input>
    <label>Number</label>
    <input type="checkbox"  onChange={()=>setCharacter(!character)}></input>
    <label>characters</label>
    
    </div>
  )
}

export default App;