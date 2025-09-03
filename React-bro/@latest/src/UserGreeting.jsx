import propTypes from 'prop-types'

function UserGreeting(props) {

  const welc = <h2 className="inLog">Welcome {props.username}</h2>;
  const logg = <h2 className="outLog">Please Log In</h2>;

  return(props.isLoggedIn ? welc : logg)

}

UserGreeting.propTypes = {
  isLoggedIn: propTypes.bool,
  username: propTypes.string
}
UserGreeting.defaultProps = {
  isLoggedIn: false,
  username: "Guest"
}
export default UserGreeting