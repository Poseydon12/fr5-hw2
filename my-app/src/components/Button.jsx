import "./Button.jsx";

export const Button = ({ onclick }) => {
  return (
    <>
      <button onClick={onClick}>Натисніть мене!</button>
    </>
  );
};
