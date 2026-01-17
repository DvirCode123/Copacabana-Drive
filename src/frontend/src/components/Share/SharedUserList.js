import React from 'react';
import SharedUserItem from './SharedUserItem';

function SharedUserList({ users, onUpdatePermission, onDeletePermission}) {
    if (!users || users.length === 0) {
        return <div className="text-center text-muted small my-4">Not shared with anyone yet.</div>;
    }

    return (
        <div className="shared-users-scroll mt-3" style={{ maxHeight: '250px', overflowY: 'auto', paddingRight: '5px' }}>
            <label className="small text-muted fw-bold mb-3 d-block">People with access</label>
            {users.map(user => (
                <SharedUserItem 
                    key={user.id} 
                    user={user} 
                    onUpdatePermission={onUpdatePermission} 
                    onDeletePermission={onDeletePermission}
                />
            ))}
        </div>
    );
}

export default SharedUserList;