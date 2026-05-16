import { NextResponse } from "next/server";

export type ApiSuccess<T = undefined> = {
  success: true;
  message: string;
  data?: T;
};

export type ApiError = {
  success: false;
  message: string;
  errors?: Record<string, string>;
};

export function jsonSuccess(message: string, status = 200) {
  return NextResponse.json<ApiSuccess>({ success: true, message }, { status });
}

export function jsonError(
  message: string,
  status = 400,
  errors?: Record<string, string>,
) {
  return NextResponse.json<ApiError>(
    { success: false, message, errors },
    { status },
  );
}
