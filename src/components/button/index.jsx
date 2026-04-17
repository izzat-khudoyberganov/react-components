import "./button.css";
function Button({ text, type }) {
  let btnStyle = type == "violet" ? "btn" : "btn__light";
  return (
    <button className={btnStyle} type="button">
      {text}
    </button>
  );
}

export default Button;
