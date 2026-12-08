// Who the customer is buying from. Shown in the footer, /contact, /why-look-here, /terms and /privacy.
// ⚠ OWNER: fill these in with the exact registered details. Anything left empty is simply not shown.
export const BUSINESS = {
  legalName: "", // as registered (proprietor's name, LLP or company)
  address: "", // full postal address with pincode
  gstin: "", // leave empty if not GST registered
  grievanceName: "", // the person who handles complaints
};

export const GRIEVANCE_PHONE = "+91 93806 70901";

/** [label, value] rows for whatever has been filled in */
export const businessRows = (): [string, string][] =>
  (
    [
      ["Legal name", BUSINESS.legalName],
      ["Address", BUSINESS.address],
      ["GSTIN", BUSINESS.gstin],
    ] as [string, string][]
  ).filter(([, v]) => v);
