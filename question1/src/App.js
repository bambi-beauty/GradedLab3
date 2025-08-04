import React, { useState } from 'react';
import ProfileCard from './ProfileCard';
import Latonye from './Latonye.jpg';
import Lucas from './Lucas.jpg';


function App() {
  const [profiles, setProfiles] = useState([
    {
      id: 1,
      name: "Latonye",
      title: "Data Analyst",
      bio: " Fueled by coffee , curiosity and data .",
      image:Latonye
    },
    {
      id: 2,
      name: "Lucas",
      title: "Cybersecurity Analyst",
      bio: "Just a random guy who loves nature.",
      image:Lucas
    }
  ]);

  return (
    <div className="app">
      <h1>Our Team</h1>
      <div className="cards-container">
        {profiles.map(profile => (
          <ProfileCard
            key={profile.id}
            name={profile.name}
            title={profile.title}
            bio={profile.bio}
            image={profile.image}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
