



export interface employeRoleRegister{
    name:string,
    description:string,
    userId:string
}


export interface employeRole {
    _id: string;
    id: string;
      name:string,
    description:string,
    userId:string


}  

export interface employeRoleResponse{
    employeRole:employeRole
}