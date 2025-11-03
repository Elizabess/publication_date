import React from 'react';
import moment from 'moment';

const DateTimePretty = (WrappedComponent) => {
  return function EnhancedComponent({ date, ...props }) {
    const formattedDate = moment(date).fromNow();
    return <WrappedComponent date={formattedDate} {...props} />;
  };
};

export default DateTimePretty;
