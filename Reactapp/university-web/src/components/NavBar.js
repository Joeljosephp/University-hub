import { Link } from 'react-router-dom';
import {useContext} from 'react';
import { AuthContext } from "../context/AuthContext";
function Navbar() {
const { user, logout } = useContext(AuthContext);
return (
<nav>

<Link to="/">Home</Link> |
<Link to="/contact">Contact</Link> |
<Link to="/students">Students</Link> |
<Link to="/courses">Courses</Link> |
<Link to="/about">About</Link>|
{/* ConditionalUI */}
{user ? (
    <>
        <span>Welcome, {user?.username}</span>
        <button onClick={logout}>Logout</button>
    </>
    ) : (
      <Link to="/login">Login</Link>
    )}
</nav>
);
}
export default Navbar;