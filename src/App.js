import React from "react";
import Avatar from "./Avatar";
function App(props){
return (
    <div className="card">
    <div className="top">
    <h1>{props.name}</h1>
    <Avatar
    images={props.img}
    />
    </div>
    <div className="bottom">
    <p>{props.ph}</p>
    <p>{props.email}</p>
    </div>
    </div>
)
}

export default App;