export interface ModalCustomerTypeModel {
  data?: any;
}

export interface ModalCustomerTypeResult {
  customerType: CustomerType;
}

export enum CustomerType {
  Wholesaler = 'Wholesaler',
  Retailer = 'Retailer',
}
