import { format } from "date-fns";

export const formatService = {
  capitalizeWords(input: string): string {
    return input
      .toLowerCase()
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  },
  formatPrice(value: number): string {
    return value.toLocaleString("vi-VN") + " đ/tháng";
  },

  formatDate(dateString: string): string {
    if (!dateString) return "";
    try {
      return format(new Date(dateString), "dd/MM/yyyy");
    } catch {
      return "";
    }
  },
};
