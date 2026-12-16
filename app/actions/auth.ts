'use server';

import { LoginFormSchema, SignupFormSchema, FormState } from '@/app/lib/definitions';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';

function getAppUrl() {
    if (process.env.NEXT_PUBLIC_SITE_URL) {
        return process.env.NEXT_PUBLIC_SITE_URL;
    }

    if (process.env.VERCEL_URL) {
        return `https://${process.env.VERCEL_URL}`;
    }

    return 'http://localhost:3000';
}

export async function signup(state: FormState, formData: FormData) {
    const validatedFields = SignupFormSchema.safeParse({
        name: formData.get('name'),
        email: formData.get('email'),
        password: formData.get('password'),
    });

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
        };
    }

    const { name, email, password } = validatedFields.data;
    const supabase = await createClient();

    const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
            emailRedirectTo: new URL('/auth/callback', getAppUrl()).toString(),
            data: {
                full_name: name,
            },
        },
    });

    if (error) {
        return {
            message: error.message,
        };
    }

    // Supabase returns no session when email confirmation is enabled.
    // In that case, let the customer know to verify their email first.
    if (!data.session) {
        redirect('/login?registered=true');
    }

    redirect('/store');
}

export async function login(state: FormState, formData: FormData) {
    const validatedFields = LoginFormSchema.safeParse({
        email: formData.get('email'),
        password: formData.get('password'),
    });

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
        };
    }

    const { email, password } = validatedFields.data;
    const supabase = await createClient();

    const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
    });

    if (error) {
        return {
            message: error.message,
        };
    }

    redirect('/store');
}

export async function adminLogin(state: FormState, formData: FormData) {
    const validatedFields = LoginFormSchema.safeParse({
        email: formData.get('email'),
        password: formData.get('password'),
    });

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
        };
    }

    const { email, password } = validatedFields.data;
    const supabase = await createClient();

    const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
    });

    if (error || !data.user) {
        return {
            message: error?.message || 'Invalid credentials',
        };
    }

    const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', data.user.id)
        .single();

    if (profileError || profile?.role !== 'admin') {
        await supabase.auth.signOut();
        return {
            message: 'Access denied: you do not have admin permissions.',
        };
    }

    redirect('/admin/dashboard');
}
