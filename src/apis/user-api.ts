import {
  ResponseStandard,
  UserGetRequestParam,
  UserLoginRequestBody
} from "@/models";
import { responseHandler } from "@/utils/api-response-handler";

export const postUserLogin = async (
  requestData: UserLoginRequestBody
): Promise<ResponseStandard | undefined> => {
  const requestBody = requestData;
  const { data, response } = await useApi("/user/login", {
    method: "POST",
    body: JSON.stringify(requestBody),
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + import.meta.env.VITE_API_AUTH_KEY,
    },
  });

  const result: ResponseStandard = await responseHandler(data, response.value);
  return result;
};

export const getUsers = async (
  request: UserGetRequestParam,
  token: string
): Promise<ResponseStandard> => {
  const queryParams = new URLSearchParams({
    page: request.page.toString(),
    pageSize: request.pageSize.toString(),
  });
  const { data, response } = await useApi(`/v1/users?${queryParams}`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + token,
    },
  });

  const result: ResponseStandard = await responseHandler(data, response.value);
  return result;
};
