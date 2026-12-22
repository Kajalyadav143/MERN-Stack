import React from "react";
import Layouts from "./components/Layouts";
export const App = () => {
  return (
    <div>
      {/*Home Layout*/}
      <Layouts title="Welcome page">
        <h1>Welcome to Javascript</h1>
        <p>This is basic React layout using reusable components.</p>
        <p>You can use this layout for any kind of web application</p>
      </Layouts>
      {/*Services*/}
      <Layouts>
        <h1>Our Services</h1>
        <ul>
          <li>Web Development</li>
          <li>UI/IX Design</li>
          <li>Mobile App Solutions</li>
        </ul>
      </Layouts>
    </div>
  );
};
export default App;
