/** An organisation that has agreed to have its logo on the website. */
export interface ApprovedOrganization {
  /** Also the logo's alternative text. */
  name: string;
  /** Path under `public/`, such as `/images/organizations/<name>.svg`. */
  logoSource: string;
  logoWidth: number;
  logoHeight: number;
  /** The day the organisation agreed, as `YYYY-MM-DD`, for the record. */
  agreedOn: string;
}
