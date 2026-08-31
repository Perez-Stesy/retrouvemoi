// Domain: Declaration
// Declare lost/found documents

export type CreateDeclarationInput = {
  type: string;
  documentType: string;
  fullName: string;
  documentNumber?: string;
  city: string;
  phone: string;
  description?: string;
};
