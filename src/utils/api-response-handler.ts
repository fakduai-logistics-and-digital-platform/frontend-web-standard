import { ResponseStandard } from "@/models";

export const responseHandler = async (data: any, response : Response | null) => {
  const responseNot200 = response?.status === 200 ? undefined : (await response?.json())
  const result: ResponseStandard = {
    ok: response?.status === 200 ? data.value.ok : responseNot200.ok,
    data:
      response?.status === 200 ? (data.value.data as any) : undefined,
    error:
      response?.status !== 200
        ? responseNot200.error
        : undefined,
  };

  return result;
}
