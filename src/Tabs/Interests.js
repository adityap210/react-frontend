import React from "react";

const Interests = ({ data, setData , error }) => {
  const { interests } = data;

  const handleDataChange = (e, name) => {
    setData((prevState) => ({
      ...prevState,
      interests: e.target.checked
        ? [...prevState.interests, e.target.name]
        : prevState.interests.filter((i) => i !== e.target.name),
    }));
  };
console.log(interests)
  return (
    <div>
      <div>
        <label>
          <input
            type="checkbox"
            name="coding"
            checked={interests.includes("coding")}
            onChange={handleDataChange}
          />
          Coding
        </label>
      </div>

      <div>
        <label>
          <input
            type="checkbox"
            name="music"
            checked={interests.includes("music")}
            onChange={handleDataChange}
          />
          Music
        </label>
      </div>

      <div>
        <label>
          <input
            type="checkbox"
            name="javaScript"
            checked={interests.includes("javaScript")}
            onChange={handleDataChange}
          />
          JavaScript
        </label>
      </div>
      {error.interests && <span className="color-red block font-small" >{error.interests}</span>}
    </div>
  );
};

export default Interests;
