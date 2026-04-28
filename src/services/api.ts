const BASE_URL = "http://127.0.0.1:8000/health";

export const fetchDoctors = async () => {
  const res = await fetch(`${BASE_URL}/all`);
  if (!res.ok) throw new Error("Failed to fetch doctors");
  return res.json();
};