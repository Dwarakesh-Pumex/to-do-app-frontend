const dateOffset = (offset) => {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  return date.toISOString().slice(0, 10);
};

export const projects = [
  { id: "p1", name: "Website redesign", color: "indigo", description: "Refresh the company website and improve the customer journey." },
  { id: "p2", name: "Mobile app launch", color: "violet", description: "Prepare the mobile app for its first public release." },
  { id: "p3", name: "Brand guidelines", color: "amber", description: "Document the visual system and brand voice." },
  { id: "p4", name: "Q3 planning", color: "emerald", description: "Align teams around goals and priorities for next quarter." },
];

export const initialTasks = [
  { id: "t1", title: "Finalize homepage wireframes", projectId: "p1", status: "IN_PROGRESS", priority: "HIGH", dueDate: dateOffset(0), assignee: "Olivia Martin" },
  { id: "t2", title: "Review product photography", projectId: "p1", status: "TODO", priority: "MEDIUM", dueDate: dateOffset(1), assignee: "Phoenix Baker" },
  { id: "t3", title: "Set up app store listings", projectId: "p2", status: "COMPLETED", priority: "HIGH", dueDate: dateOffset(-1), assignee: "Lana Steiner" },
  { id: "t4", title: "Draft onboarding emails", projectId: "p2", status: "IN_PROGRESS", priority: "MEDIUM", dueDate: dateOffset(2), assignee: "Demi Wilkinson" },
  { id: "t5", title: "Update typography system", projectId: "p3", status: "TODO", priority: "LOW", dueDate: dateOffset(4), assignee: "Candice Wu" },
  { id: "t6", title: "Prepare launch checklist", projectId: "p2", status: "IN_PROGRESS", priority: "HIGH", dueDate: dateOffset(3), assignee: "Olivia Martin" },
  { id: "t7", title: "Audit current brand assets", projectId: "p3", status: "COMPLETED", priority: "LOW", dueDate: dateOffset(-2), assignee: "Natali Craig" },
  { id: "t8", title: "Map key user journeys", projectId: "p1", status: "IN_PROGRESS", priority: "MEDIUM", dueDate: dateOffset(5), assignee: "Phoenix Baker" },
  { id: "t9", title: "Collect team priorities", projectId: "p4", status: "TODO", priority: "HIGH", dueDate: dateOffset(7), assignee: "Demi Wilkinson" },
  { id: "t10", title: "Build component library", projectId: "p1", status: "COMPLETED", priority: "MEDIUM", dueDate: dateOffset(-1), assignee: "Lana Steiner" },
  { id: "t11", title: "Write release notes", projectId: "p2", status: "COMPLETED", priority: "LOW", dueDate: dateOffset(6), assignee: "Candice Wu" },
  { id: "t12", title: "Schedule stakeholder review", projectId: "p4", status: "IN_PROGRESS", priority: "MEDIUM", dueDate: dateOffset(1), assignee: "Natali Craig" },
];

export const getProject = (id) => projects.find((project) => project.id === id);
