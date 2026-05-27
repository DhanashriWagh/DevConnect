import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Explore from "../pages/Explore";
import Dashboard from "../pages/Dashboard";
import Bookmarks from "../pages/Bookmarks";
import Profile from "../pages/Profile";
import ProfileForm from "../components/profile/ProfileForm/ProfileForm"
import EditProfile from "../pages/EditProfile";
const AppRoutes = () => {
    return(
        <Routes>
            <Route path="/" element={<Home />} />

        <Route
            path="/explore"
            element={<Explore />}
        />

        <Route
            path="/dashboard"
            element={<Dashboard />}
        />

        <Route
            path="/bookmarks"
            element={<Bookmarks />}
        />

        <Route
            path="/profile/:id"
            element={<Profile />}
        />

        <Route
            path="/create-profile"
            element={<ProfileForm />}
        />

        <Route
            path="/edit-profile/:id"
            element={<EditProfile />}
            />
        </Routes>
        

        
    )
}

export default AppRoutes;