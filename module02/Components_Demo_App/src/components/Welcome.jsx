import React from 'react'

export default function Welcome() {

    const firstName="John";
    const age = 25;
  return (
    <div style={{minHeight:300}}>
        <p>Walking with functional components</p>
        <p>first Name: {firstName} and  age: {age}</p>
    </div>
  )
}
