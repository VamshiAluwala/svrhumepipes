/** True when the request was sent by a page of this website. */
export function sameSite(req: Request) {
  const origin = req.headers.get("origin");
  return !!origin && URL.canParse(origin) && new URL(origin).host === req.headers.get("host");
}
