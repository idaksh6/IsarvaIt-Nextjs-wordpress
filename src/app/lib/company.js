export const COMPANY = {
  foundedYear: 2009,
};

export const yearsInBusiness = () =>
  new Date().getFullYear() - COMPANY.foundedYear;

export const yearsInBusinessLabel = () => `${yearsInBusiness()}+`;
