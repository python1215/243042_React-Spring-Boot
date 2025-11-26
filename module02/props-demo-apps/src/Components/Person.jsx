import React from 'react'

export default function Person(props) {
  return (
    <div>
    <h3>person details </h3>
    <p>First Name: {props.fistName}</p>
    <p>Last Name: {props.lastName}</p>
    <p>Age: {props.age}</p>
    
    </div>
  )
}
