import { useState, useEffect } from 'react';

function UserCard() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://randomuser.me/api/')
      .then(response => response.json())
      .then(data => {
        setUser(data.results[0]);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '20px' }}>
        Loading...
      </div>
    );
  }

  return (
    <div
      style={{
        border: '1px solid #ccc',
        borderRadius: '8px',
        padding: '20px',
        maxWidth: '300px',
        margin: '20px auto',
        textAlign: 'center',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
      }}
    >
      <img
        src={user.picture.large}
        alt="User Profile"
        style={{
          borderRadius: '50%',
          width: '100px',
          height: '100px'
        }}
      />

      <h2 style={{ margin: '10px 0 5px 0' }}>
        {user.name.first} {user.name.last}
      </h2>

      <p
        style={{
          color: '#666',
          fontSize: '14px',
          margin: '0'
        }}
      >
        {user.email}
      </p>
    </div>
  );
}

export default UserCard;
