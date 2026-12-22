const App = () => {
  //!Example 1: Basic jsx with variables
  const name = "React Learner";
  const greeting = "Welcome to JSX";
  //!Example 2: JSX with expressions

  const num1 = 10;
  const num2 = 5;
  //!Example 3: JSX with conditional rendering
  const isLoggedIn = true;
  //!Example 4: JSX with lists
  const fruits = ["Apple", "Banana", "Cherry"];

  return (
    <div>
      <h1>JSX Example</h1>
      {/*!Example 1:Basic jsx with variables*/}
      <section>
        <h2>1. Basic jsx with variables</h2>
        {greeting},{name}
        <p>
          JSX lets you insert JavaScript expressions inside curly braces {"{}"}
        </p>
      </section>
      <section>
        {/*Example 2 :JSX with expressions*/}
        {num1} +{num2} = {num1 + num2}
      </section>
      <section>
        {/*Example 3 :JSX with consitional rendering*/}
        {/* <p>
        {isLoggedIn && <span>Welcome Back!</span> }
        </p> */}
        <p>
          {isLoggedIn ? (
            <span>Welcome Back!</span>
          ) : (
            <span> Please login again!</span>
          )}
        </p>
      </section>
      <section>
        {/*Example 2 :JSX with lists*/}

        <h1>SX with lists</h1>
        <ul>
          {fruits.map((fruit) => {
            return <li key="{index}">{fruit}</li>;
          })}
        </ul>
      </section>
    </div>
  );
};

export default App;
