export function validateLogin(data) {
  const errors = {};

  if (!data.email) {
    errors.email = "Email is required";
  } else if (!/\S+@\S+\.\S+/.test(data.email)) {
    errors.email = "Invalid email format";
  }

  if (!data.password) {
    errors.password = "Password is required";
  } else if (data.password.length < 6) {
    errors.password = "Password must be at least 6 characters";
  }

  return errors;
}

export function validateRegister(data) {
  const errors = {};

  if (!data.name) errors.name = "Name is required";
  else if (data.name.length < 2) errors.name = "Name must be at least 2 characters";

  if (!data.email) errors.email = "Email is required";
  else if (!/\S+@\S+\.\S+/.test(data.email)) {
    errors.email = "Invalid email format";
  }

  if (!data.password) errors.password = "Password is required";
  else if (data.password.length < 6) {
    errors.password = "Password must be at least 6 characters";
  }

  return errors;
}

export function validateTask(task) {
  const errors = {};

  if (!task.title) errors.title = "Task title is required";
  if (!task.priority) errors.priority = "Priority is required";

  return errors;
}
