
import * as React from 'react';

interface TaskAssignedEmailProps {
  taskDescription: string;
}

const TaskAssignedEmail: React.FC<Readonly<TaskAssignedEmailProps>> = ({
  taskDescription,
}) => (
  <div>
    <h1>You have a new task!</h1>
    <p>
      An administrator has assigned a new task to you in the Tinkerers Hub.
    </p>
    <h2>Task Details:</h2>
    <p>
      <strong>Task:</strong> {taskDescription}
    </p>
    <p>
      You can view and manage this task in your{' '}
      <a href="https://studio-9111926019-d35bb.web.app/dashboard">dashboard</a>.
    </p>
    <p>
      Thank you,
      <br />
      The Tinkerers Hub Team
    </p>
  </div>
);

export default TaskAssignedEmail;
