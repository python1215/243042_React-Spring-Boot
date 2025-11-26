import React from 'react'

export default function FriendsList() {

    const friends =['Alice', 'Bob', 'Charlie', 'David'];

  return (
    <div>Friends List
    {
        friends.map((name, index) => <p key={index}>{name}</p> )
    }
    
</div>
  )
}
