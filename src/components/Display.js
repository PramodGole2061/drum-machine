import React from 'react'

export default function Display(props) {
  return (
    <div className='p-3 my-3' style={{width: "300px", height: "60px", backgroundColor: "#949698ff", borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "2rem", color: 'white', boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)"}}>
        {props.display}
    </div>
  )
}
