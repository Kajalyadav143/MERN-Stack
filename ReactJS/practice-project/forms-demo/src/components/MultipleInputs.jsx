import React, { useState } from "react";

const MultipleInputs = () => {
  //!State for each input type
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [favouriteFruit, setFavouriteFruit] = useState("");
  const [comments, setComments] = useState("");

  //!Separate handlers
  const handleNameChange = (e) => {
    setName(e.target.value);
  };
  const handleEmailChange = (e) => {
    setEmail(e.target.value);
  };
  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
  };
  const handleAgeChange = (e) => {
    setAge(e.target.value);
  };
  const handleGenderChange = (e) => {
    setGender(e.target.value);
  };
  const handleAcceptedTermsChange = (e) => {
    setAcceptedTerms(e.target.value);
  };
  const handleFavouriteFruitChange = (e) => {
    setFavouriteFruit(e.target.value);
  };
  const handleCommentsChange = (e) => {
    setComments(e.target.value);
  };
  //!handle submit
  const handleSubmit = (e) => {
    e.preventDefault();

    console.log({
      name,
      email,
      password,
      age,
      gender,
      acceptedTerms,
      favouriteFruit,
      comments,
    });
  };
  return (
    <form onSubmit={handleSubmit}>
      <h2>React Form with multiple input types</h2>
      <div>
        <label htmlFor="">
          Name:
          <input value={name} onChange={handleNameChange} type="text" />
        </label>
      </div>
      <br />
      <div>
        <label htmlFor="">
          Email:
          <input value={email} onChange={handleEmailChange} type="email" />
        </label>
      </div>
      <br />
      <div>
        <label htmlFor="">
          Password:
          <input
            value={password}
            onChange={handlePasswordChange}
            type="password"
          />
        </label>
      </div>
      <br />
      <div>
        <label htmlFor="">
          Age:
          <input value={age} onChange={handleAgeChange} type="number" />
        </label>
      </div>
      <br />
      <div>
        <label htmlFor="">
          Gender:
          <input
            value="male"
            onChange={handleGenderChange}
            type="radio"
            checked={gender === "male"}
          />
          Male
        </label>
      </div>
      <div>
        <label htmlFor="">
          <input
            value="female"
            onChange={handleGenderChange}
            checked={gender === "female"}
            type="radio"
          />
          Female
        </label>
      </div>
      <br />
      <div>
        <label htmlFor="">
          <input
            value={acceptedTerms}
            onChange={handleAcceptedTermsChange}
            type="checkbox"
          />
          I accept the terms and conditions
        </label>
      </div>
      <br />
      <div>
        <label htmlFor="">
          Favourite Fruits:
          <select value={favouriteFruit} onChange={handleFavouriteFruitChange}>
            <option value="">------Choose-----</option>
            <option value="apple">Apple</option>
            <option value="mango">Mango</option>
            <option value="grapes">Grapes</option>
            <option value="cherry">Cherry</option>
          </select>
        </label>
      </div>
      <br />
      <div>
        <label htmlFor="">
          Comment:
          <textarea value={comments} onChange={handleCommentsChange} rows="4" />
        </label>
      </div>
      <div>
        <button type="submit" onChange={handleSubmit}>
          Submit
        </button>
      </div>
    </form>
  );
};

export default MultipleInputs;
