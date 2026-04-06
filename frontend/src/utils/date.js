import dayjs from "dayjs";

export const formatDateTime = (value) => {
  if (!value) return "-";
  return dayjs(value).format("DD MMM YYYY, HH:mm");
};

export const toDateTimeLocal = (value) => {
  if (!value) return "";
  return dayjs(value).format("YYYY-MM-DDTHH:mm");
};

export const isDeadlineOverdue = (value) => {
  if (!value) return false;
  return dayjs(value).isBefore(dayjs());
};
