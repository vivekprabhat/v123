# Vivek Prabhat Gautam — website (React + Vite + Supabase)

## 1. Run on your PC
    npm install
    copy .env.example to .env   (then fill the 3 values)
    npm run dev

## 2. Photos (Facebook links expire, so save them in your project)
Download each photo from Facebook and put it in `public/images/` with these names:
logo.jpg, vivek-host.jpg, about.jpg, podcast-banner.jpg, ebook-cover.jpg
(If a file is missing the site shows a neat placeholder, never a broken image.)

## 3. Supabase (backend)
1. supabase.com -> New project -> copy Project URL and anon public key into `.env`
2. SQL Editor -> paste `supabase/schema.sql` -> Run (creates messages, episodes, ebooks, orders)
3. Authentication -> Providers -> Email: turn OFF "Allow new users to sign up"
4. Authentication -> Users -> Add user (your email + password). Only you can open the admin.
5. Open `yoursite.in/#admin` to read contact messages and ebook buyers.
Add a new podcast episode: Table Editor -> episodes -> Insert row (youtube_id = the part after v= in the link).

## 4. Deploy (Vercel)
Push to GitHub -> Vercel redeploys. In Vercel -> Settings -> Environment Variables add
VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY, VITE_EBOOK_PAY_URL.

## 5. Razorpay later
Today "Buy now" saves the buyer in `orders`, then opens your Instamojo link (VITE_EBOOK_PAY_URL).
The `orders` table already has razorpay_order_id / razorpay_payment_id columns.
When ready: add a Vercel serverless function (api/create-order.js) that creates the Razorpay order with your
secret key, and another (api/razorpay-webhook.js) that marks the order `paid` and emails the PDF.
Never put the Razorpay secret key in the React code.
