-- LIMS Complete Schema Definition for Supabase Postgres
-- Copy and paste this into the Supabase SQL Editor to initialize your database.

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. ENUMS
CREATE TYPE request_status AS ENUM ('pending', 'collected', 'processing', 'completed', 'rejected');
CREATE TYPE result_flag AS ENUM ('normal', 'high', 'low', 'critical_high', 'critical_low');
CREATE TYPE payment_status AS ENUM ('unpaid', 'partial', 'paid');
CREATE TYPE stock_transaction_type AS ENUM ('receive', 'consume', 'return', 'adjustment', 'auto_deduct');

-- 3. USERS & ROLES
-- In Supabase, the public.users table is usually a profile table linked to auth.users.
-- We'll just define roles in our own schema logic.
CREATE TABLE public.roles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(50) UNIQUE NOT NULL, -- 'admin', 'reception', 'lab_staff', 'billing', 'dispatch'
    description TEXT
);

CREATE TABLE public.user_roles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    role_id UUID NOT NULL REFERENCES public.roles(id) ON DELETE CASCADE,
    assigned_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, role_id)
);

-- Default Roles Insertion
INSERT INTO public.roles (name, description) VALUES 
('admin', 'Full system access including catalog and pricing'),
('reception', 'Patient registration and lab request intake'),
('lab_staff', 'Sample collection and results entry'),
('billing', 'Invoicing and payment processing'),
('dispatch', 'Viewing and dispatching final results to patients/doctors');

-- 4. DEPARTMENTS & TESTS
CREATE TABLE public.departments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(100) UNIQUE NOT NULL,
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- E.g., Hematology, Biochemistry

CREATE TABLE public.tests (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    department_id UUID REFERENCES public.departments(id) ON DELETE SET NULL,
    code VARCHAR(20) UNIQUE NOT NULL,
    name VARCHAR(200) NOT NULL,
    description TEXT,
    sample_type VARCHAR(100) NOT NULL, -- Custom free-form or linked enum e.g., 'Blood (EDTA)'
    price DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    tat_minutes INTEGER, -- Turn-Around Time (SLA) in minutes
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE public.test_parameters (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    test_id UUID NOT NULL REFERENCES public.tests(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL, -- e.g., WBC, RBC, Glucose
    unit VARCHAR(50),
    reference_low DECIMAL(10, 2),
    reference_high DECIMAL(10, 2),
    is_numeric BOOLEAN DEFAULT TRUE,
    options TEXT[], -- Added for non-numeric (e.g., ['Negative', 'Positive'])
    sort_order INTEGER DEFAULT 0
);

-- 5. STOCK & INVENTORY
CREATE TABLE public.stock_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    item_code VARCHAR(50) UNIQUE NOT NULL,
    name VARCHAR(200) NOT NULL,
    category VARCHAR(100), -- 'Reagent', 'Consumable'
    unit VARCHAR(50), -- 'pieces', 'ml', 'bottles'
    current_quantity DECIMAL(10, 2) DEFAULT 0,
    min_alert_level DECIMAL(10, 2) DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE public.stock_transactions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    item_id UUID NOT NULL REFERENCES public.stock_items(id),
    transaction_type stock_transaction_type NOT NULL,
    quantity DECIMAL(10, 2) NOT NULL,
    reference_id UUID, -- Optional link to test or patient UUID if auto-deducted
    notes TEXT,
    performed_by UUID REFERENCES auth.users(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Rules mapping tests to stock usage (e.g., 1 Urinalysis test deducts 1 urine bottle, 2 gloves)
CREATE TABLE public.test_stock_rules (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    test_id UUID NOT NULL REFERENCES public.tests(id) ON DELETE CASCADE,
    stock_item_id UUID NOT NULL REFERENCES public.stock_items(id),
    quantity_deducted DECIMAL(10, 2) NOT NULL,
    description TEXT -- e.g. "Gloves per patient"
);

-- 6. PATIENTS
CREATE TABLE public.patients (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    patient_id VARCHAR(50) UNIQUE NOT NULL, -- External Human-Readable ID format like 'PAT-0001'
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    dob DATE NOT NULL,
    gender VARCHAR(20) NOT NULL,
    phone VARCHAR(50),
    email VARCHAR(150),
    address TEXT,
    registered_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    registered_by UUID REFERENCES auth.users(id)
);

-- 7. LAB REQUESTS & SAMPLES
CREATE TABLE public.lab_requests (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    patient_id UUID NOT NULL REFERENCES public.patients(id),
    request_number VARCHAR(50) UNIQUE NOT NULL, -- Format like 'REQ-20261021-001'
    status request_status DEFAULT 'pending',
    priority VARCHAR(50) DEFAULT 'routine', -- 'routine', 'urgent', 'stat'
    clinical_notes TEXT,
    referring_physician VARCHAR(150),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    created_by UUID REFERENCES auth.users(id)
);

CREATE TABLE public.requested_tests (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    request_id UUID NOT NULL REFERENCES public.lab_requests(id) ON DELETE CASCADE,
    test_id UUID NOT NULL REFERENCES public.tests(id),
    status request_status DEFAULT 'pending',
    sample_collected_at TIMESTAMP WITH TIME ZONE,
    target_completion_time TIMESTAMP WITH TIME ZONE, -- Created by trigger based on SLA
    completed_at TIMESTAMP WITH TIME ZONE,
    notes TEXT
);

-- 8. RESULTS
CREATE TABLE public.results (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    requested_test_id UUID NOT NULL REFERENCES public.requested_tests(id) ON DELETE CASCADE,
    parameter_id UUID NOT NULL REFERENCES public.test_parameters(id),
    value VARCHAR(255),
    numeric_value DECIMAL(10, 2),
    flag result_flag DEFAULT 'normal',
    entered_by UUID REFERENCES auth.users(id),
    entered_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    verified_by UUID REFERENCES auth.users(id),
    verified_at TIMESTAMP WITH TIME ZONE
);

-- 9. BILLING
CREATE TABLE public.invoices (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    request_id UUID NOT NULL REFERENCES public.lab_requests(id),
    patient_id UUID NOT NULL REFERENCES public.patients(id),
    invoice_number VARCHAR(50) UNIQUE NOT NULL,
    subtotal DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    discount DECIMAL(10, 2) DEFAULT 0.00,
    tax DECIMAL(10, 2) DEFAULT 0.00,
    total DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    amount_paid DECIMAL(10, 2) DEFAULT 0.00,
    status payment_status DEFAULT 'unpaid',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    created_by UUID REFERENCES auth.users(id)
);

CREATE TABLE public.payments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    invoice_id UUID NOT NULL REFERENCES public.invoices(id) ON DELETE CASCADE,
    amount DECIMAL(10, 2) NOT NULL,
    payment_method VARCHAR(50) NOT NULL, -- 'cash', 'card', 'mobile_money', 'insurance'
    reference_number VARCHAR(100),
    recorded_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    recorded_by UUID REFERENCES auth.users(id)
);

-- 10. SYSTEM CONFIG & AUTO DEDUCTION LOGIC / NOTIFICATIONS
CREATE TABLE public.system_alerts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(200) NOT NULL,
    message TEXT NOT NULL,
    alert_type VARCHAR(50), -- 'sla_breach', 'low_stock'
    is_read BOOLEAN DEFAULT FALSE,
    target_role VARCHAR(50), -- e.g., 'admin', 'lab_staff' 
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security (RLS) optionally for production.
-- For now, relying on Backend API validation using Service Role key.
