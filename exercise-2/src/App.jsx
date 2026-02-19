import React from "react";
import { userData } from "../../exercise-1/src/App";

export const vinhData = {
  firstName: "Vinh",
  lastName: "Hoang Nhu",
  title: "PN Training Manager",
};

export const myData = {
  firstName: "My",
  lastName: "Ngo",
  title: "PN Trainer",
};

// TODO Edit the User component code to be able to display DIFFERENT users !
export function User(Data) {
  return (
    <div id="user" data-testid="user">
      <h2> {Data.firstName} {Data.lastName}</h2>
      <p>{Data.title}</p>
    </div>
  );
}

function App() {
  return (
    <div id="app">
      <h1>PNV React Team !!</h1>
      <p>Here are some PNV React masters, do you know them?</p>
      <User {...myData} />
      <User {...vinhData}/>
       {/* This line needs some changes*/}
    </div>
  );
}

export default App;
