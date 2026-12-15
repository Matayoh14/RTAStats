import { NavLink, Navigate, Route, Routes } from 'react-router-dom'
import HeroAdmin from './HeroAdmin.jsx'
import MatchAdmin from './MatchAdmin.jsx'
import '../AdminPage.css'

function AdminPage() {
    return (
      <div className="admin-page">
        <div className="admin-subnav" role="navigation" aria-label="Admin sections">
          <NavLink to="/admin/heroes">Heroes</NavLink>
          <NavLink to="/admin/matches">Matches</NavLink>
        </div>

        <Routes>
          <Route index element={<Navigate to="/admin/heroes" replace />} />
          <Route path="heroes" element={<HeroAdmin />} />
          <Route path="matches" element={<MatchAdmin />} />
        </Routes>
      </div>
    );
}

export default AdminPage
