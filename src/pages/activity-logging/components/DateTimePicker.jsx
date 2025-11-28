import React from 'react';
import Input from '../../../components/ui/Input';

const DateTimePicker = ({ date, time, onDateChange, onTimeChange, dateError, timeError }) => {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="Date"
          type="date"
          value={date}
          onChange={(e) => onDateChange(e?.target?.value)}
          error={dateError}
          required
          className="text-lg"
        />
        <Input
          label="Time"
          type="time"
          value={time}
          onChange={(e) => onTimeChange(e?.target?.value)}
          error={timeError}
          required
          className="text-lg"
        />
      </div>
    </div>
  );
};

export default DateTimePicker;