import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from './AuthContext.jsx'

// A "layout route": wrap other routes with it and they render only if the visitor is allowed.
//   <Route element={<RequireAuth />}>                 any logged-in user
//   <Route element={<RequireAuth role="ADMIN" />}>    admins only
//
// This is a convenience for the user, not security: the backend enforces the same rules on every request.
function RequireAuth({ role }) {
    const { user, checking } = useAuth()
    const location = useLocation()

    // A stored token is still being verified, so don't redirect (or show admin pages) on a guess
    if (checking) return <p>Checking your session...</p>

    // Not logged in: go to the login page, and come back here afterwards (AuthForm reads state.from)
    if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />

    if (role && user.role !== role) {
        return <p role="alert">You don't have permission to view this page.</p>
    }

    return <Outlet />
}

export default RequireAuth
