export interface UserLoginRequestBody {
  email: string;
  password: string;
}

export interface UserLoggedInData {
  email: string;
  token: string;
}

export interface UserGetRequestParam {
  page: number;
  pageSize: number;
  filterBy: string;
  filterValue: string;
}

export interface UserGetResponseData{
  totalPages: number;
  totalRows: number;
  users: UserGetResponseDataItem[];
}

export interface UserGetResponseDataItem{
  ID: string
  Username: string
  Email: string
  RoleID: string
  Roles: UserGetResponseDataRoleItem
}

export interface UserGetResponseDataRoleItem{
  ID: string
  Name: string
  Description: string
}
