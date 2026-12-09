import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';
import { AppState } from 'react-native';
import { SUPABASE_KEY, SUPABASE_URL } from '../constants/supabase';

// Limpia lo que se haya pegado de más: espacios, diagonales finales o /rest/v1.
const url = SUPABASE_URL.trim().replace(/\/(rest|auth|realtime)\/v1.*$/, '').replace(/\/+$/, '');
const key = SUPABASE_KEY.trim();

// ¿Ya pegaste tu URL y tu clave en constants/supabase.ts?
export const configured = url.startsWith('https://') && !key.includes('PEGA');

// La sesión se guarda en el teléfono: el alumno no tiene que iniciar sesión cada vez.
export const supabase = createClient(
  configured ? url : 'https://placeholder.supabase.co',
  configured ? key : 'placeholder-key',
  { auth: { storage: AsyncStorage, autoRefreshToken: true, persistSession: true, detectSessionInUrl: false } },
);

// Solo renueva la sesión mientras la app está abierta.
AppState.addEventListener('change', state => {
  if (state === 'active') supabase.auth.startAutoRefresh();
  else supabase.auth.stopAutoRefresh();
});