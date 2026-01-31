from app.sessions.active_sessions import sessions

def get_session(session_id):
    return sessions.get(session_id)
