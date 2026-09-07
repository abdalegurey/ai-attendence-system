export const tools = [
  {
    name: "get_employees",
    description: "Get all employees from database",
    parameters: {
      type: "object",
      properties: {},
    },
  },

  {
    name: "get_employee_by_id",
    description: "Get single employee by ID",
    parameters: {
      type: "object",
      properties: {
        employeeId: { type: "string" },
      },
      required: ["employeeId"],
    },
  },

  {
    name: "create_attendance",
    description: "Create attendance for employee",
    parameters: {
      type: "object",
      properties: {
        employeeId: { type: "string" },
        checkIn: { type: "string" },
        checkOut: { type: "string" },
        status: {
          type: "string",
          enum: ["PRESENT", "ABSENT", "LATE", "HOLIDAY"],
        },
      },
      required: ["employeeId"],
    },
  },

  {
    name: "get_attendance",
    description: "Get attendance records",
    parameters: {
      type: "object",
      properties: {},
    },
  },

  {
    name: "update_attendance",
    description: "Update attendance by ID",
    parameters: {
      type: "object",
      properties: {
        id: { type: "string" },
        checkIn: { type: "string" },
        checkOut: { type: "string" },
        status: {
          type: "string",
          enum: ["PRESENT", "ABSENT", "LATE", "HOLIDAY"],
        },
      },
      required: ["id"],
    },
  },
];
