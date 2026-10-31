import React, { Component } from "react";
import Home from "./CustomComponents/home";
import Category from "./CustomComponents/category";
// import Books from "./CustomComponents/Books"; // Ensure the path is correct
import Rating from "./CustomComponents/Rating";
import SignupView from "./CustomComponents/SignupView";
import LoginView from "./CustomComponents/LoginView";
import LogOutView from "./CustomComponents/LogOutView";
import axios from "axios";
import { API_URL } from "./Utils/Configuration";

class App extends Component {
  constructor(props) {
    super(props);
    // Initialize component state with default page and user state
    this.state = {
      CurrentPage: 'LOGIN', // Default page to show initially
      user: null // Track user login state
    };
  }

  componentDidMount() {
    this.checkSession();
  }

  // Check if the user session is still valid
  checkSession = async () => {
    try {
      const response = await axios.get(`${API_URL}/session`, { withCredentials: true });
      if (response.data.logged_in) {
        this.setState({ user: response.data.user, CurrentPage: 'HOME' });
      }
    } catch (error) {
      console.error("Error checking session:", error);
    }
  };

  // Handle user logout
  handleLogout = () => {
    this.setState({ CurrentPage: 'LOGOUT' }); // Switch to logout page
  };

  // Handle successful logout and redirect to home page
  handleLogoutSuccess = () => {
    this.setState({ user: null, CurrentPage: 'HOME' });
  };

  // Set the logged-in user and redirect to the home page
  QSetLoggedIn = (user) => {
    this.setState({ user }, () => {
      this.setState({ CurrentPage: 'HOME' });
    });
  };

  // Update the current view based on the selected page
  QSetView = (obj) => {
    this.setState({
      CurrentPage: obj.page
    });
  };

  // Determine which component to render based on the current page
  QGetView() {
    const { CurrentPage } = this.state;
    switch (CurrentPage) {
      case 'CATEGORY':
        return <Category />;
      case 'BOOKS':
        return <Rating />; // Ensure this reflects the correct component
      case 'SIGNUP':
        return <SignupView QUserFromChild={this.QSetLoggedIn} />;
      case 'LOGIN':
        return <LoginView QUserFromChild={this.QSetLoggedIn} />;
      case 'LOGOUT':
        return <LogOutView onLogoutSuccess={this.handleLogoutSuccess} />;
      default:
        return <Home />;
    }
  }

  render() {
    const { user } = this.state;
    return (
      <div
        id="APP"
        className="container"
        style={{
          backgroundImage: `url(${process.env.PUBLIC_URL}/libraryBooks2.jpg)`,
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'center',
          minHeight: '100vh'
        }}
      >
        {/* Navigation bar */}
        <nav className="navbar navbar-expand-lg navbar-dark" style={{ backgroundColor: '#003f5c' }}>
          <div className="container-fluid">
            <button type="button" onClick={() => this.QSetView({ page: 'HOME' })} className="navbar-brand btn btn-link">
              Home
            </button>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarSupportedContent">
              <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                {user ? (
                  <>
                    {/* Navigation links for logged-in users */}
                    <li className="nav-item">
                      <button type="button" onClick={() => this.QSetView({ page: 'CATEGORY' })} className="nav-link btn btn-link">
                        Category
                      </button>
                    </li>
                    <li className="nav-item">
                      <button type="button" onClick={() => this.QSetView({ page: 'BOOKS' })} className="nav-link btn btn-link">
                        Rating
                      </button>
                    </li>
                    <li className="nav-item">
                      <button type="button" onClick={this.handleLogout} className="nav-link btn btn-link">
                        Log out
                      </button>
                    </li>
                  </>
                ) : (
                  <>
                    {/* Navigation links for unauthenticated users */}
                    <li className="nav-item">
                      <button type="button" onClick={() => this.QSetView({ page: 'SIGNUP' })} className="nav-link btn btn-link">
                        Sign up
                      </button>
                    </li>
                    <li className="nav-item">
                      <button type="button" onClick={() => this.QSetView({ page: 'LOGIN' })} className="nav-link btn btn-link">
                        Log in
                      </button>
                    </li>
                  </>
                )}
              </ul>
            </div>
          </div>
        </nav>
        {/* Main content area */}
        <div id="viewer" className="row container">
          {this.QGetView()} {/* Render the appropriate component based on state */}
        </div>
      </div>
    );
  }
}

export default App;