import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export default function useProduct() {
  function allProducts() {
    return axios.get("https://ecommerce.routemisr.com/api/v1/products");
  }

  const res = useQuery({
    queryKey: ["getAllProduct"],
    queryFn: allProducts,
  });
  return res;
}
