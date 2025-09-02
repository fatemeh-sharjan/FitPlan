export default async function fetchData(url, method = "GET", body = null) {
  const options = {
    method,
    headers: { "Content-Type": "application/json" },
  };

  if (body) options.body = JSON.stringify(body);

  const response = await fetch(url, options);

  if (!response.ok) throw new Error("خطا در ارتباط با سرور");

  return await response.json();
}
