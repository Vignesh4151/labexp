import React from 'react';
import UserCard from './UserCard';

function App() {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', marginTop: '50px' }}>
      <UserCard
        name="Vignesh"
        age={18}
        bio="I am vignesh from KL University studying CSE."
      />
    </div>
  );
}

export default App;