# Your own users

If you build a product on Corent, send your user's id as `customer_id` on every request.

<!-- POST /v1/images/generate -->
```json
{ "prompt": "a lighthouse at dusk", "max_cost_cents": 20, "customer_id": "user_42" }
```

It is kept on the job and the receipt. Then ask what that user cost you:

```bash
curl "https://api.corent.tech/v1/account/usage?customer_id=user_42" -H "Authorization: Bearer $CORENT_API_KEY"
```

- 1 to 128 characters from `A-Z a-z 0-9 . _ : @ -`. Use your own internal id, not an email address or a name.
- It works on images, videos, speech, chat, image tools, films, uploads and batches. On chat the OpenAI `user` field does the same.
- Usage covers the most recent 100 jobs. For a full invoice, page through `GET /v1/requests`.
- Keep the key on your server and check your own user's allowance before you send the request.
