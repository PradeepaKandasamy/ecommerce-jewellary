-- LUSTRA HAUTE JOAILLERIE - DATABASE SCHEMA
-- Execute this script inside your Supabase SQL Editor to initialize all tables, RLS policies, and seed mock inventory.

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. USERS TABLE
CREATE TABLE IF NOT EXISTS public.users (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    address TEXT,
    phone TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS for Users
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public select on users" ON public.users 
    FOR SELECT USING (true);

CREATE POLICY "Allow individual insert/update on users" ON public.users 
    FOR ALL USING (auth.uid() = id);

-- 3. PRODUCTS TABLE
CREATE TABLE IF NOT EXISTS public.products (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    tagline TEXT,
    description TEXT,
    price NUMERIC(10, 2) NOT NULL CHECK (price >= 0),
    image TEXT NOT NULL,
    category TEXT NOT NULL CHECK (category IN ('rings', 'necklaces', 'earrings', 'bracelets')),
    stock INT NOT NULL DEFAULT 0 CHECK (stock >= 0),
    material TEXT,
    weight TEXT,
    is_featured BOOLEAN DEFAULT false,
    is_trending BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS for Products
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public select on products" ON public.products 
    FOR SELECT USING (true);

CREATE POLICY "Allow full admin control on products" ON public.products 
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM public.admins 
            WHERE admins.email = auth.jwt()->>'email'
        )
    );

-- 4. ADMINS TABLE
CREATE TABLE IF NOT EXISTS public.admins (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email TEXT NOT NULL UNIQUE,
    role TEXT NOT NULL DEFAULT 'admin' CHECK (role IN ('admin', 'super-admin')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS for Admins
ALTER TABLE public.admins ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read on admins" ON public.admins 
    FOR SELECT USING (true);

-- 5. ORDERS TABLE
CREATE TABLE IF NOT EXISTS public.orders (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    total_amount NUMERIC(10, 2) NOT NULL,
    payment_status TEXT NOT NULL DEFAULT 'Paid' CHECK (payment_status IN ('Pending', 'Paid', 'Refunded')),
    delivery_status TEXT NOT NULL DEFAULT 'Confirmed' CHECK (delivery_status IN ('Confirmed', 'Packed', 'Shipped', 'Out for Delivery', 'Delivered', 'Canceled')),
    shipping_address JSONB NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS for Orders
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow authenticated reads on own orders" ON public.orders 
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Allow own insert on orders" ON public.orders 
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Allow full admin control on orders" ON public.orders 
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM public.admins 
            WHERE admins.email = auth.jwt()->>'email'
        )
    );

-- 6. ORDER ITEMS TABLE
CREATE TABLE IF NOT EXISTS public.order_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_id UUID REFERENCES public.orders(id) ON DELETE CASCADE,
    product_id UUID REFERENCES public.products(id) ON DELETE SET NULL,
    quantity INT NOT NULL CHECK (quantity > 0),
    price NUMERIC(10, 2) NOT NULL,
    selected_size TEXT,
    selected_material TEXT
);

-- Enable RLS for Order Items
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow read on own order items" ON public.order_items 
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM public.orders 
            WHERE orders.id = order_items.order_id AND orders.user_id = auth.uid()
        )
    );

CREATE POLICY "Allow insert on own order items" ON public.order_items 
    FOR INSERT WITH CHECK (
        EXISTS (
            SELECT 1 FROM public.orders 
            WHERE orders.id = order_items.order_id AND orders.user_id = auth.uid()
        )
    );

-- 7. WISHLIST TABLE
CREATE TABLE IF NOT EXISTS public.wishlist (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    product_id UUID NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    UNIQUE(user_id, product_id)
);

-- Enable RLS for Wishlist
ALTER TABLE public.wishlist ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow read own wishlist" ON public.wishlist 
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Allow insert own wishlist" ON public.wishlist 
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Allow delete own wishlist" ON public.wishlist 
    FOR DELETE USING (auth.uid() = user_id);

-- 8. REVIEWS TABLE
CREATE TABLE IF NOT EXISTS public.reviews (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    product_id UUID REFERENCES public.products(id) ON DELETE CASCADE,
    author_name TEXT NOT NULL,
    rating INT NOT NULL CHECK (rating BETWEEN 1 AND 5),
    comment TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS for Reviews
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read on reviews" ON public.reviews 
    FOR SELECT USING (true);

CREATE POLICY "Allow public insert on reviews" ON public.reviews 
    FOR INSERT WITH CHECK (true);


-- 9. SEED SEVEN MOCK PRODUCTS
INSERT INTO public.products (name, tagline, description, price, image, category, stock, material, weight, is_featured, is_trending) VALUES
('Aura Solitaire Ring', '18k Yellow Gold and Brilliant-Cut Diamond', 'The Aura Solitaire Ring is a masterpiece of timeless sophistication. Featuring a majestic, conflict-free, brilliant-cut diamond suspended gracefully in a solid 18-karat yellow gold band.', 3450.00, 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&auto=format&fit=crop&q=80', 'rings', 10, 'Yellow Gold', '4.8 grams', true, true),
('Elysian Pendant Necklace', 'Rose Gold Celestial Emerald Drop', 'Suspended from a delicate 18-karat rose gold chain, the Elysian Pendant showcases a captivating pear-shaped Colombian emerald of the finest grade.', 4200.00, 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&auto=format&fit=crop&q=80', 'necklaces', 8, 'Rose Gold', '6.2 grams', true, false),
('Lumine Pearl Drop Earrings', 'White Gold, South Sea Pearl, and Baguette Diamonds', 'Lumine Earrings pair the soft, iridescent luster of perfectly round South Sea pearls with the modern geometry of vertical baguette diamonds.', 2850.00, 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&auto=format&fit=crop&q=80', 'earrings', 15, 'White Gold', '5.1 grams', false, true),
('Helios Diamond Cuff', '18k Yellow Gold Structured Chevron Bracelet', 'The Helios Diamond Cuff is a bold statement of architectural luxury. Inspired by rays of the sun, this structured bracelet is crafted from solid 18k yellow gold.', 5900.00, 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&auto=format&fit=crop&q=80', 'bracelets', 5, 'Yellow Gold', '18.5 grams', true, true);


-- 10. SEED FIRST ADMINISTRATOR
INSERT INTO public.admins (email, role) VALUES ('admin@lustra.com', 'admin') ON CONFLICT DO NOTHING;
