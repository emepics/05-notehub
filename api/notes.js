import axios from "axios";

export default async function handler(req, res) {
  const { id, page, perPage = 12, search, tag } = req.query;
  if (!["GET", "POST", "DELETE"].includes(req.method))
    return res.status(405).end();
  if (
    id !== undefined &&
    (typeof id !== "string" || !/^[a-zA-Z0-9_-]+$/.test(id))
  )
    return res.status(400).end();
  if ((req.method === "DELETE" && !id) || (req.method === "POST" && id))
    return res.status(400).end();
  const token = process.env.NOTEHUB_TOKEN;
  if (!token)
    return res.status(503).json({ error: "NoteHub is not configured" });

  try {
    const { data, status } = await axios({
      url: "https://notehub-public.goit.study/api/notes" + (id ? "/" + id : ""),
      method: req.method,
      headers: { Authorization: "Bearer " + token },
      params:
        req.method === "GET" && !id
          ? { page, perPage, search, tag }
          : undefined,
      data: req.method === "POST" ? req.body : undefined,
      maxRedirects: 0,
      timeout: 10000,
    });
    res.setHeader("Cache-Control", "no-store");
    return res.status(status).json(data);
  } catch (error) {
    return res
      .status(error.response?.status || 502)
      .json({ error: "Note request failed" });
  }
}
