// TripsContext.js
import { useFlagsmith } from "flagsmith/react";
import { createContext, useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";

const LoginContext = createContext();

export default LoginContext;

// Continue in TripsContext.js
export const LoginProvider = ({ children }) => {
  const flagsmith = useFlagsmith();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState({});
  const [email, setEmail] = useState({});
  const [enrolledInLaunchClub, setEnrolledInLaunchClub] = useState(false);
  const [launchClubStatus, setLaunchClubStatus] = useState("economy");

  const loginUser = async (user, email) => {
    console.log("loginUser", user, email);
    setIsLoggedIn(true);
    setUser(user);
    setEmail(email);

    // En Flagsmith, identify() reemplaza la identidad activa por completo
    // (a diferencia de context.user.* en LaunchDarkly, que mutaba el objeto).
    flagsmith.identify(email, { name: user, email });
  };

  const logoutUser = async () => {
    setIsLoggedIn(false);
    setUser("anonymous");
    setEnrolledInLaunchClub(false);
    flagsmith.identify("anonymous");
  };

  const setPlaneContext = async (plane) => {
    console.log("Plane context registered for trip as - " + plane);
    flagsmith.setTrait("airplane", plane);
  };

  const upgradeLaunchClub = async (status) => {
    setLaunchClubStatus(status);
    console.log("User upgraded to " + status + " status");
    flagsmith.setTrait("launchclub", status);
  };

  return (
    <LoginContext.Provider
      value={{
        user,
        email,
        setUser,
        isLoggedIn,
        setIsLoggedIn,
        enrolledInLaunchClub,
        upgradeLaunchClub,
        setPlaneContext,
        setEnrolledInLaunchClub,
        launchClubStatus,
        setLaunchClubStatus,
        loginUser,
        logoutUser,
      }}
    >
      {children}
    </LoginContext.Provider>
  );
};
