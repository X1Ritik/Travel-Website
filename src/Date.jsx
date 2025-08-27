import React, { useState } from 'react';

const DateManipulation = () => {
  // State variables
  const [currentDate, setCurrentDate] = useState(new Date());
  

  // Function to format date as string
  const formatDate = (date) => {
    return `${date.getFullYear()}-${padZero(date.getMonth() + 1)}-${padZero(date.getDate())} `
  };

  // Function to pad zeros
  const padZero = (num) => {
    return num.toString().padStart(2, '0');
  };

  return (
    <div>
      <div>
        <p>{formatDate(currentDate)}</p>
      </div>
    </div>
  );
};

export default DateManipulation;
