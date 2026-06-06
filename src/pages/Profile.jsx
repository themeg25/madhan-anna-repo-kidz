import { useState } from "react";

function Profile() {
  const [photo, setPhoto] =
    useState(null);

  const [name, setName] =
    useState("Hari");

  const [age, setAge] =
    useState("10");

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#ff9a9e,#fad0c4)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "30px",
          borderRadius: "20px",
          width: "400px",
          textAlign: "center",
        }}
      >
        <h1>
          👤 My Profile
        </h1>

        <img
          src={
            photo
              ? URL.createObjectURL(photo)
              : "https://via.placeholder.com/150"
          }
          alt="profile"
          style={{
            width: "150px",
            height: "150px",
            borderRadius: "50%",
            objectFit: "cover",
          }}
        />

        <br />
        <br />

        <input
          type="file"
          onChange={(e) =>
            setPhoto(
              e.target.files[0]
            )
          }
        />

        <br />
        <br />

        <input
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
          style={inputStyle}
        />

        <input
          value={age}
          onChange={(e) =>
            setAge(e.target.value)
          }
          style={inputStyle}
        />

        <button
          style={{
            background: "#ff6b6b",
            color: "white",
            border: "none",
            padding: "12px",
            width: "100%",
            borderRadius: "10px",
          }}
        >
          Save Profile
        </button>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: "10px",
};

export default Profile;