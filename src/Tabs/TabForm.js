//import React, { Component } from 'react'
import Profile from "./Profile";
import Interests from "./Interests";
import Settings from "./Settings";
import { useState } from "react";

const TabForm = () => {
  const [data, setData] = useState({
    name: "Adi",
    age: "29",
    email: "adi@gmail.com",
    interests: ["coding", "music"],
    theme: "dark",
  });



  const [activeTab, setActiveTab] = useState(0);
  const tabs = [
    {
      name: "Profile",
      Component: Profile,
    },
    {
      name: "Interests",
      Component: Interests,
    },
    {
      name: "Settings",
      Component: Settings,
    },
  ];

  const ActiveTabComponent = tabs[activeTab].Component;

  const handlePrevClick = () => {
    setActiveTab((prev) => prev - 1);
  };
  const handleNextClick = () => {
    setActiveTab((prev) => prev + 1);
  };
  const handleSubmitClick = () => {
    console.log(data);
  };
  return (
    <div>
      <div className="flex m-2 ">
        {tabs.map((t, index) => (
          <div
            key={index}
            className="mt-2 p-2 border border-black cursor-pointer"
            onClick={() => setActiveTab(index)}
          >
            {t.name}
          </div>
        ))}
      </div>

      <div className="mt-2 p-2 border border-black h-64 w-96">
        <ActiveTabComponent data={data} setData={setData}  />
      </div>

      <div>
        {activeTab > 0 && <button onClick={handlePrevClick}>Prev</button>}
        {activeTab < tabs.length - 1 && (
          <button onClick={handleNextClick}>Next</button>
        )}
        {activeTab === tabs.length - 1 && (
          <button onClick={handleSubmitClick}>Submit</button>
        )}
      </div>
    </div>
  );
};

export default TabForm;
