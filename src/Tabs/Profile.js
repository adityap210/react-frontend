import React from "react";

const Profile = ({ data, setData , error }) => {
  const { name, age, email } = data;

  const handleDataChange = (e, item) => {
    //  const value = item === "age" ? Number(e.target.value) : e.target.value;
    setData((prevState) => ({
      ...prevState,
      [item]: e.target.value,
    }));
  };

  return (
    <div>
      <div>
        <div>
          <label>Name :</label>
          <input
            type="text"
            value={name}
            onChange={(e) => handleDataChange(e, "name")}
          />
  {error.name && <span className="text-red-500 block text-sm" >{error.name}</span>}
        </div>

        <div>
          <label>Age :</label>
          <input
            type="number"
            value={age}
            onChange={(e) => handleDataChange(e, "age")}
          />
          {error.age && <span className="text-red-500 block text-sm" >{error.age}</span>}
        </div>

        <div>
          <label>Email :</label>
          <input
            type="email"
            value={email}
            onChange={(e) => handleDataChange(e, "email")}
          />
          {error.email && <span className="color-red block font-small" >{error.email}</span>}
        </div>
      </div>
    </div>
  );
};

export default Profile;
