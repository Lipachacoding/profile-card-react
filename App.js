//profile card
import React from '.react';
import './profilecard.css';

const profileCard = ({image, name, jobtitle, bio}) => {
  return (
    <div className="profile-card">
      <img src={image} alt={name} className="profile-image"/>
    </div>
  );
};

export default profileCard;

//app.js
import React from `react`;
import profileCard from `./profileCard`;

const App = ()=> {
  const profiles = [ 
    {
      image: "https://example.com/image1.jpg",
      name: "John Smith",
      jobTitle: "Frontend Developer",
      bio: "Enjoy to develop web applications",
    },
  ];

return (
  <div className="app">
    <h1>Team Profiles</h1>
  </div>
);
};


export default App;
