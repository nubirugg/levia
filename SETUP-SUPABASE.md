# 🦋 Lévia App - Configuração Supabase

## 📋 Checklist de Configuração

### 1️⃣ Executar o SQL no Supabase

1. Acesse: **SQL Editor** no dashboard do Supabase
2. Copie todo o conteúdo de `supabase-setup.sql`
3. Execute o script
4. Verifique se não houve erros

**Tabelas que serão criadas/atualizadas:**
- `user_profiles` - Perfis de usuário (unifica users + profiles)
- `ebooks` - Adiciona colunas novas
- `frequencies` - Adiciona colunas novas
- `user_habits` - Hábitos do usuário
- `habit_completions` - Completions de hábitos
- `user_checkins` - Check-ins diários
- `user_progress` - Progresso geral
- `pearl_transactions` - Histórico de pérolas

---

### 2️⃣ Configurar Autenticação

#### Google OAuth:

1. Vá em **Authentication > Providers > Google**
2. Habilite o provider
3. Adicione:
   - **Client ID**: do Google Cloud Console
   - **Client Secret**: do Google Cloud Console
4. No Google Cloud Console:
   - Adicione URL de redirect: `https://[seu-projeto].supabase.co/auth/v1/callback`

#### Apple OAuth:

1. Vá em **Authentication > Providers > Apple**
2. Habilite o provider
3. Configure com suas credenciais da Apple Developer

#### Email (Magic Link):

1. Vá em **Authentication > Email Templates**
2. Personalize os templates se quiser
3. O magic link já funciona por padrão

---

### 3️⃣ Configurar Storage (já deve estar ok)

Buckets necessários:
- `ebooks` - Para e-books gratuitos
- `premium-content` - Para conteúdo premium

---

### 4️⃣ Verificar RLS (Row Level Security)

O script SQL já configura as políticas, mas verifique em cada tabela se RLS está **habilitado**.

---

### 5️⃣ Testar Login

1. Rode o app: `npm run dev`
2. Acesse `/login`
3. Tente criar uma conta
4. Verifique se o perfil foi criado no Supabase

---

## 🔑 Variáveis de Ambiente

Já configuradas no `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://ownfdojwikvjeyvoircn.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOi...
NEXT_PUBLIC_GEMINI_API_KEY=AIzaSyA7x4w...
```

---

## 🎮 Modo Admin de Teste

O app tem um modo admin para testes. Em `components/auth-provider.tsx`:

```typescript
const DEV_ADMIN_MODE = true // Mude para false em produção
```

Quando `true`:
- Sem sessão = usa mock admin
- Premium = true
- Todas as features desbloqueadas

**IMPORTANTE:** Mude para `false` antes de ir para produção!

---

## 📱 Fluxo de Autenticação

```
┌─────────────────────────────────────────────┐
│                  /login                      │
│  ┌─────────────┐  ┌──────────────────────┐  │
│  │ Email/Senha │  │ Google / Apple       │  │
│  └──────┬──────┘  └──────────┬───────────┘  │
│         │                    │               │
│         ▼                    ▼               │
│  ┌─────────────────────────────────────┐    │
│  │     Supabase Auth                    │    │
│  └──────────────┬──────────────────────┘    │
│                 │                            │
│                 ▼                            │
│  ┌─────────────────────────────────────┐    │
│  │   Trigger: handle_new_user()        │    │
│  │   - Cria user_profiles              │    │
│  │   - Cria user_progress              │    │
│  │   - Dá 50 pérolas de boas-vindas    │    │
│  └──────────────┬──────────────────────┘    │
│                 │                            │
│                 ▼                            │
│  ┌─────────────────────────────────────┐    │
│  │     Redireciona para Home (/)       │    │
│  └─────────────────────────────────────┘    │
└─────────────────────────────────────────────┘
```

---

## 🐛 Troubleshooting

### "Tabela não existe"
- Execute o SQL novamente
- Verifique se está no schema `public`

### "Permission denied"
- Verifique RLS policies
- Verifique se usuário está autenticado

### "Email não confirmado"
- No Supabase, vá em **Authentication > Users**
- Clique no usuário e confirme manualmente para testes

### Google login não funciona
- Verifique redirect URL no Google Cloud Console
- Verifique se as credenciais estão corretas

---

## 📊 Estrutura do Banco

```
user_profiles (1:1 com auth.users)
├── id (uuid, PK, FK → auth.users)
├── email
├── name
├── role (user/admin)
├── is_premium
├── subscription_status
├── total_pearls
├── current_streak
├── max_streak
├── theme_id
└── ...

user_progress (1:1 com user)
├── user_id (FK → auth.users)
├── current_streak
├── max_streak
├── last_activity_date
├── total_spins
├── last_spin_date
└── ...

user_habits (1:N com user)
├── id
├── user_id (FK)
├── name
├── emoji
├── category
└── ...

pearl_transactions (histórico)
├── id
├── user_id (FK)
├── amount (+/-)
├── type (welcome/spin/habit/chat/purchase)
└── description
```

---

## 🚀 Próximos Passos

1. ✅ Executar SQL no Supabase
2. ✅ Configurar Google OAuth
3. ✅ Testar login
4. ⏳ Integrar onboarding guiado
5. ⏳ Conectar webhook Cakto → Premium
6. ⏳ Deploy em produção
