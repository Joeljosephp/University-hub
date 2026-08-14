
function UserGreetings(props) {
    
    const isLoggedIn = props.isLoggedIn;
    return (
        <div>
        {/* 1 ternary operator */}
            <h1>
                {isLoggedIn ? 'Welcome back!' : 'Please sign up.'}
            </h1>
            {/* 2 logic & example */}
            {isLoggedIn && <button>Logout</button>}
            {!isLoggedIn && <button>Register Now</button>}
        </div>
    );
}
export default UserGreetings;