import React from 'react';
import './MainContent.css'

function Breadcrumbs({ history, onNavigate }) {
    const rootIcon = history.length > 0 ? history[0].icon : 'bi-folder';

    return (
        <nav aria-label="breadcrumb">
            <i className={`bi ${rootIcon} me-2 breadcrumb-root-icon`} style={{ fontSize: '1.2rem' }}></i>

            <ol className="breadcrumb mb-0 section-title">
                {history.map((folder, index) => (
                    <li
                        key={folder.id}
                        className={`breadcrumb-item ${index === history.length - 1 ? 'active' : ''}`}
                        aria-current={index === history.length - 1 ? 'page' : undefined}
                    >
                        {index === history.length - 1 ? (
                            <span className="section-title">{folder.name}</span>
                        ) : (
                            <button
                                className="breadcrumb-btn"
                                onClick={() => onNavigate(folder.id, index)}
                            >
                                {folder.name}
                            </button>
                        )}
                    </li>
                ))}
            </ol>
        </nav>
    );
}

export default Breadcrumbs;