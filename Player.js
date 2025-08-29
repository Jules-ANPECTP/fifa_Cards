// src/Player.js
import React from "react";
import { Card } from "react-bootstrap";

const Player = ({ name, team, nationality, number, age, imageUrl }) => {
  const cardStyle = {
    width: "18rem",
    margin: "15px",
    boxShadow: "0px 4px 6px rgba(0,0,0,0.2)",
    borderRadius: "10px",
    textAlign: "center"
  };

  return (
    <Card style={cardStyle}>
      <Card.Img variant="top" src={imageUrl} alt={name} />
      <Card.Body>
        <Card.Title>{name}</Card.Title>
        <Card.Text>
          <strong>Équipe :</strong> {team} <br />
          <strong>Nationalité :</strong> {nationality} <br />
          <strong>Numéro :</strong> {number} <br />
          <strong>Âge :</strong> {age}
        </Card.Text>
      </Card.Body>
    </Card>
  );
};

// Valeurs par défaut
Player.defaultProps = {
  name: "Joueur inconnu",
  team: "Sans équipe",
  nationality: "Inconnue",
  number: 0,
  age: 0,
  imageUrl: "https://via.placeholder.com/150"
};

export default Player;
