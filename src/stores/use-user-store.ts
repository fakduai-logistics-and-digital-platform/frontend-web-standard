import {
  getUsers,
  postUserLogin
} from "@/apis/user-api";

import type {
  UserGetRequestParam,
  UserGetResponseData,
  UserLoggedInData,
  UserLoginRequestBody
} from "@/models";
import { defineStore } from "pinia";

export const useUserStore = defineStore("UserStore", {
  state: () => ({
    loginUser: {} as UserLoginRequestBody,
    loggendInUser: {} as UserLoggedInData,
    errorLogin: "" as string | undefined,
    getUserParam: {} as UserGetRequestParam,
    dataUsers: {} as UserGetResponseData | undefined,
    errorGetUsers: "" as string | undefined
  }),
  persist:true,
  actions: {
    async userLogin() {
      this.errorLogin = undefined;
      const apiResponse = await postUserLogin(this.loginUser);
      if (apiResponse !== undefined) {
        if(apiResponse.ok === true){
          this.loggendInUser = {
            email: this.loginUser.email,
            token: apiResponse.data
          } as UserLoggedInData
        } else {
          this.errorLogin = apiResponse.error
        }
      }
    },
    async userGers() {
      const apiResponse = await getUsers(this.getUserParam, this.loggendInUser.token);
      if (apiResponse !== undefined) {
        if(apiResponse.ok === true){
          this.dataUsers = apiResponse.data as UserGetResponseData
        } else {
          this.errorGetUsers = apiResponse.error
        }
      }
    },
  },
});
