// Cloudflare Pages Function → POST /api/contact
import { handleContact, jsonResponse } from "../../src/contact.js";

export const onRequestPost = ({ request, env }) => handleContact(request, env);

export const onRequest = () => jsonResponse(405, { error: "method_not_allowed" });
