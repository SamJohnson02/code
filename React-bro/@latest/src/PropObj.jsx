import propTypes from 'prop-types'

function PropObject(props) {
  return (
    <div className="card">
      <img className="card-image" src={props.img} alt="Image" />
      <h2>{props.name}</h2>
      <p>Is cool: {props.isCool ? "Yes" : "No"}</p>
    </div>
  );
}

PropObject.propTypes = {
  img: propTypes.string,
  name: propTypes.string,
  isCool: propTypes.bool
}

PropObject.defaultProps = {
  img: null,
  name: "Noob",
  isCool: false
}

export default PropObject;