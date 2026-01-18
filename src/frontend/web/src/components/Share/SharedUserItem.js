import React from 'react';

function SharedUserItem({ user, onUpdatePermission, onDeletePermission }) {
    return (
        <div className="d-flex align-items-center justify-content-between mb-3 shared-user-row">
            <div className="d-flex align-items-center gap-3 text-truncate">
                <img
                    src={user.image || '/default-avatar.png'}
                    alt={user.userName}
                    className="shared-user-avatar"
                />
                <div className="text-truncate">
                    <div className="fw-bold small text-truncate text-dark">{user.firstName} {user.lastName}</div>
                    <div className="text-muted text-truncate" style={{ fontSize: '0.75rem' }}>{user.userName}</div>
                </div>
            </div>

            <div className="dropdown ms-2">
                <button
                    className="btn btn-sm btn-outline-secondary dropdown-toggle permission-btn"
                    type="button"
                    data-bs-toggle="dropdown"
                    data-bs-display="static"
                    data-bs-boundary="window"
                    aria-expanded="false"
                >
                    {user.permission.charAt(0).toUpperCase() + user.permission.slice(1).toLowerCase()}
                </button>
                <ul className="dropdown-menu dropdown-menu-end shadow-sm border-0">
                    <li><button className="dropdown-item small" onClick={() => onUpdatePermission(user.userId, 'VIEWER')}>Viewer</button></li>
                    <li><button className="dropdown-item small" onClick={() => onUpdatePermission(user.userId, 'EDITOR')}>Editor</button></li>
                    <li><hr className="dropdown-divider" /></li>
                    <li><button className="dropdown-item small text-danger" onClick={() => onDeletePermission(user.userId)}>Remove access</button></li>
                    <li><button className="dropdown-item small text-primary" onClick={() => onUpdatePermission(user.userId, 'OWNER')}>Transfer owner</button></li>
                </ul>
            </div>
        </div>
    );
}

export default SharedUserItem;