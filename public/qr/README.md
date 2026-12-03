# QR images

Put your own account QR images in this folder — one file per platform:

- `wechat.png`
- `douyin.png`
- `xiaohongshu.png`
- `weibo.png`

Then set the matching `qrImage` field in `src/data/profile.ts`, e.g.:

```ts
{ platform: "WeChat", type: "qr", qrImage: "/qr/wechat.png", ... }
```

Do NOT generate a QR code from a URL: these platforms require the
account's own QR image supplied by the account owner. Until an image is
configured, the site shows an "add your QR image" placeholder.
