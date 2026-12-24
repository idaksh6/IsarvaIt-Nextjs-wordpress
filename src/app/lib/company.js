export const COMPANY = {
  foundedYear: 2009,
  stats: {
    projects: 1000,
    projectsLabel: "1,000+",
    clients: 500,
    clientsLabel: "500+",
    employees: 200,
    employeesLabel: "200+",
  },
  hoursShort: "Mon–Fri from 9:30 AM to 6:30 PM",
  hoursDisplay: "Monday–Friday: 9:30 AM–6:30 PM",
  openingHours: {
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "09:30",
    closes: "18:30",
  },
};

export const yearsInBusiness = () =>
  new Date().getFullYear() - COMPANY.foundedYear;

export const yearsInBusinessLabel = () => `${yearsInBusiness()}+`;
