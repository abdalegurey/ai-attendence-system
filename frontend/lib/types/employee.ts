export interface employeRegister{

     fullName: string;
  email: string;
  phone: string;
  address?: string;
  salary?: number;
  roleId:string;
  userId: string;


}

export interface employee{
    _id: string;
    id: string;
    fullName: string;
  email: string;
  phone: string;
  address?: string;
  salary?: number;
  roleId:string;
  userId: string;
  createdAt: Date;
  updatedAt: Date;


}  



export interface employeResponse{
     employee: employee

}