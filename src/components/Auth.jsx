import React from 'react'
import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react'

const Auth = ({
    isRegistering,
    setIsRegistering,
    username,
    setUsername,
    password,
    setPassword,
    handleLogin,
    handleRegister,
    loading,
    error,
    setError,
    success,
    setSuccess
}) => {
    return (
        <div className="container login-container">
            <div className="glass-card login-card">
                <h1>{isRegistering ? 'Create Account' : 'Welcome Back'}</h1>
                <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
                    {isRegistering ? 'Join the Boffin Status AI platform' : 'Login to manage your work status'}
                </p>

                {error && <div className="error-msg"><AlertCircle size={16} /> {error}</div>}
                {success && <div className="success-msg"><CheckCircle2 size={16} /> {success}</div>}

                <form onSubmit={isRegistering ? handleRegister : handleLogin}>
                    <div className="input-group">
                        <label>Username</label>
                        <input value={username} onChange={(e) => setUsername(e.target.value)} required />
                    </div>
                    <div className="input-group">
                        <label>Password</label>
                        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                    </div>
                    <button type="submit" disabled={loading} style={{ width: '100%', marginTop: '1rem' }}>
                        {loading ? <Loader2 className="animate-spin" /> : null}
                        {isRegistering ? 'Register' : 'Login'}
                    </button>
                </form>

                <p style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.9rem' }}>
                    {isRegistering ? 'Already have an account?' : "Don't have an account?"}{' '}
                    <span
                        className="link"
                        onClick={() => { setIsRegistering(!isRegistering); setError(''); setSuccess(''); }}
                    >
                        {isRegistering ? 'Login here' : 'Register here'}
                    </span>
                </p>
            </div>
        </div>
    )
}

export default Auth
