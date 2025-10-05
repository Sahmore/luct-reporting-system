// src/components/StatsCard/StatsCard.js
import React from 'react';
import { Card } from 'react-bootstrap';

const StatsCard = ({ title, value, icon, trend, trendUp, description }) => {
  return (
    <Card className="stats-card h-100">
      <Card.Body>
        <div className="d-flex justify-content-between align-items-center">
          <div>
            <h6 className="card-title text-muted mb-1">{title}</h6>
            <h2 className={`text-${trendUp ? 'success' : 'danger'} mb-1`}>{value}</h2>
            <small className="text-muted">{description}</small>
            <div className={`trend ${trendUp ? 'text-success' : 'text-danger'}`}>
              <small>{trend} from last month</small>
            </div>
          </div>
          <div className="icon-circle bg-primary text-white">
            {icon}
          </div>
        </div>
      </Card.Body>
    </Card>
  );
};

export default StatsCard;