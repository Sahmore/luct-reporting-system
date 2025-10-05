// src/components/RecentActivity/RecentActivity.js
import React from 'react';
import { Card } from 'react-bootstrap';

const RecentActivity = ({ user }) => {
  const activities = [
    { id: 1, action: 'Logged into system', time: 'Just now', type: 'login' },
    { id: 2, action: 'Viewed dashboard', time: '2 minutes ago', type: 'view' },
    { id: 3, action: 'Updated profile', time: '1 hour ago', type: 'update' },
  ];

  return (
    <Card>
      <Card.Header>
        <h5 className="card-title mb-0">Recent Activity</h5>
      </Card.Header>
      <Card.Body>
        <div className="activity-list">
          {activities.map(activity => (
            <div key={activity.id} className="activity-item border-bottom py-2">
              <div className="d-flex justify-content-between align-items-start">
                <div>
                  <div className="fw-medium">{activity.action}</div>
                  <small className="text-muted">{activity.time}</small>
                </div>
                <span className={`badge bg-${
                  activity.type === 'login' ? 'success' : 
                  activity.type === 'view' ? 'info' : 'warning'
                }`}>
                  {activity.type}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Card.Body>
    </Card>
  );
};

export default RecentActivity;