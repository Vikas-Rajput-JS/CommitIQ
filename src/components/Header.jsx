import React from 'react'
import { User, LogOut } from 'lucide-react'

const Header = ({ view, setView, fetchAnalytics, user, handleLogout }) => {
    return (
        <header className="main-header w-full">
            <div className="logo-section flex items-end gap-4 justify-between w-full">
                <div>
                    <p className='!text-yellow-500 text-2xl font-bold uppercase tracking-tighter'>CommitIQ</p>
                    <h1 className='d-flex'> AI {view === "coordinator" ? "Lead Dashboard" : view === "analytics" ? "Analytics Dashboard" : view === "history" ? "Work History" : view === "dashboard" ? "Project Dashboard" : "Status Builder"}</h1>
                </div>
                <nav className="main-nav">
                    <a
                        className={view === 'generate' ? 'nav-link active' : 'nav-link'}
                        onClick={() => setView('generate')}
                    >Generate</a>
                    <a
                        className={view === 'history' ? 'nav-link active' : 'nav-link'}
                        onClick={() => setView('history')}
                    >History</a>
                    <a
                        className={view === 'analytics' ? 'nav-link active' : 'nav-link'}
                        onClick={() => { setView('analytics'); fetchAnalytics(); }}
                    >Analytics</a>
                    <a
                        className={view === 'dashboard' ? 'nav-link active' : 'nav-link'}
                        onClick={() => setView('dashboard')}
                    >Dashboard</a>
                    <a
                        className={view === 'coordinator' ? 'nav-link active' : 'nav-link'}
                        onClick={() => setView('coordinator')}
                    >Lead View</a>
                </nav>
            </div>
            <div className="user-section">
                <div className="user-info cursor-pointer hover:bg-white/5 p-2 rounded-lg transition-colors" onClick={() => setView('settings')}>
                    <User size={18} />
                    <span>{user.username}</span>
                </div>
                <button onClick={handleLogout} className="logout-btn">
                    <LogOut size={18} />
                </button>
            </div>
        </header>
    )
}

export default Header
