# paystack-webhook-forwarder

The Paystack dashboard takes one webhook URL per mode. This small Node.js server receives each event once and sends a copy to several of your own servers, keeping the raw body and Paystack's signature headers so each one can verify it.

Paystack is also piloting [webhook endpoints](https://paystack.com/docs/payments/webhooks/), which send events to several URLs without a forwarder. Check whether your account has access first.

## Run it

Needs Node.js 18 or newer.

1. Edit `targets` in `forwarder.js`.
2. Install and start:

   ```bash
   npm install
   npm start
   ```

3. Put the public address of this server, ending in `/paystack`, into Paystack's webhook URL field.

## What it lacks

This is a starting point, not production code. It has:

- **no storage**: an event is lost if the process stops after replying to Paystack;
- **no retries**: a server that is down or returns an error misses the event;
- no delivery log;
- no signature check of its own, so **every receiving server must verify the signature** before giving value.

## More

- Guide: [How to send Paystack webhooks to multiple URLs](https://www.relayhooks.dev/guides/paystack-webhook-multiple-urls)
- Verifying signatures: [Node.js, PHP and Python](https://www.relayhooks.dev/guides/verify-webhook-signature)
- [Relay](https://www.relayhooks.dev) is a hosted forwarder that stores events. I built it.

Not affiliated with Paystack.
