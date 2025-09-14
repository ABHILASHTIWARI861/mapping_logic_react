import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import contacts from "./contact";
import Avatar from "./Avatar";

function item(contact){
  return(
    <App
    key={contact.id}
    name={contact.name}
    img={contact.img}
    ph={contact.ph}
    email={contact.email}
    />
  )
}

const root=ReactDOM.createRoot(document.getElementById("root"))
root.render(
    <div className="container">
    <div className="box">
    <h1>My Contacts</h1>
    <Avatar
    images="https://imgs.search.brave.com/i-lUsZk3hEUhYskwFTw4sLD9Bou31EezCM266wp8sP0/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9taXJv/Lm1lZGl1bS5jb20v/djIvMSo4T2tkTHB3/XzdWb2ttU3J6d1hM/bmJnLmpwZWc"
    />
    {contacts.map(item)}   
    {/* <App
     name={contact[0].name}
     img={contact[0].img}
     ph={contact[0].ph}
     email={contact[0].email}
   />
   <App
     name={contact[1].name}
     img={contact[1].img}
     ph={contact[1].ph}
     email={contact[1].email}   
   />
   <App
     name={contact[2].name}
     img={contact[2].img}
     ph={contact[2].ph}
     email={contact[2].email}
   /> */}
    </div>
</div>
)