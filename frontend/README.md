# Colectiva - Plataforma DAO de Compras Colectivas

**Democratizamos el acceso a precios mayoristas para pequeños comerciantes en Perú**

## 📋 Descripción

Colectiva es una plataforma DAO que permite a pequeños comerciantes acceder a precios mayoristas mediante compras colectivas. Utilizamos:
- 🤖 **Inteligencia Artificial** para negociación automática con proveedores
- 🔐 **Smart Contracts** en Stellar (Soroban) para transparencia total y seguridad
- 🗳️ **Votación DAO** para decisiones democráticas de la comunidad
- 📍 **Centros de acopio comunitarios** para logística eficiente

## 🚀 Características

- ✅ Ahorro de 25-40% vs retail tradicional
- ✅ Sistema de votación democrática (1 saco = 1 voto)
- ✅ Pagos seguros en USDC (Stellar)
- ✅ Smart contracts con escrow automático
- ✅ Reembolsos automáticos si no se alcanza la meta
- ✅ Timeline completo del ciclo de cada campaña
- ✅ Sistema de comentarios y comunidad
- ✅ Múltiples categorías: Alimentos, Limpieza, Construcción, Textil, etc.

## 🛠️ Stack Tecnológico

- **Frontend**: React 18 + TypeScript + Vite
- **UI**: Tailwind CSS + Shadcn/ui
- **Routing**: React Router v6
- **State Management**: React Hooks
- **Blockchain**: Stellar (Soroban)
- **Tokens**: USDC en Stellar

## 📦 Instalación

### Prerrequisitos
- Node.js 18+ instalado
- npm o yarn

### Pasos

1. Clona el repositorio:
```bash
git clone https://github.com/tu-usuario/colectiva-uni.git
cd colectiva-uni
```

2. Instala las dependencias:
```bash
npm install
```

3. Inicia el servidor de desarrollo:
```bash
npm run dev
```

4. Abre tu navegador en `http://localhost:8080`

## 📝 Scripts Disponibles

```bash
npm run dev         # Inicia el servidor de desarrollo
npm run build       # Construye para producción
npm run build:dev   # Construye en modo desarrollo
npm run lint        # Ejecuta el linter
npm run preview     # Vista previa de la build de producción
```

## 🏗️ Estructura del Proyecto

```
colectiva-uni/
├── src/
│   ├── components/        # Componentes reutilizables
│   │   ├── ui/           # Componentes de UI (Shadcn)
│   │   ├── CampaignCard.tsx
│   │   ├── HeroIllustration.tsx
│   │   └── ...
│   ├── pages/            # Páginas principales
│   │   ├── Landing.tsx   # Página de inicio
│   │   ├── Dashboard.tsx # Dashboard principal
│   │   ├── CampaignDetail.tsx # Detalle de campaña
│   │   ├── CreateCampaign.tsx # Crear nueva campaña
│   │   └── Profile.tsx   # Perfil de usuario
│   ├── hooks/            # Custom hooks
│   ├── lib/              # Utilidades
│   └── App.tsx           # Componente principal
├── public/               # Archivos estáticos
└── ...
```

## 🎯 Flujo de Uso

1. **Explorar Campañas**: Navega por las campañas activas en el dashboard
2. **Unirse a Campaña**: Selecciona cantidad y deposita USDC en el smart contract
3. **Meta Alcanzada**: Cuando se completa el objetivo, inicia la votación
4. **Fase 1 - Votar Centro**: La comunidad vota por el centro de acopio
5. **Fase 2 - Votar Proveedor**: La IA negocia y la comunidad elige el proveedor
6. **Entrega**: Retira tu pedido en el centro seleccionado
7. **Completada**: Campaña finalizada exitosamente

## 💰 Sistema de Wallet

- Conecta tu wallet Stellar (Freighter)
- Compra USDC con:
  - 💳 Tarjeta de crédito/débito (2.9% fee)
  - 🏦 Transferencia bancaria (0.5% fee)
  - ₿ Swap desde otras cryptos (0.3% fee)
  - 📱 Yape/Plin (1.5% fee)

## 🗳️ Sistema DAO

- **1 saco = 1 voto**: Poder de voto proporcional
- **Decisiones democráticas**: Centro de acopio y proveedor
- **Transparencia total**: Todo registrado on-chain
- **Smart contracts**: Stellar Soroban

## 🔐 Seguridad

- ✅ Smart contracts auditados
- ✅ Escrow automático
- ✅ Reembolsos garantizados
- ✅ Transacciones rápidas en Stellar (~5 seg)
- ✅ Transacciones verificables en Stellar Expert

## 🌟 Casos de Uso

### Pequeños Comerciantes
- Ahorro del 25-40% vs retail
- Acceso a precios mayoristas sin mínimos altos
- Sin intermediarios que aumenten precios
- Comunidad de comerciantes verificados

### Proveedores Mayoristas
- Ventas garantizadas en volumen
- Pago inmediato en USDC
- Una sola entrega vs múltiples pequeñas
- Clientes recurrentes

### Coordinadores Locales
- Ingreso extra (2% comisión)
- Sin inversión de inventario
- Impacto en su comunidad
- Reputación on-chain

## 📄 Licencia

Este proyecto está bajo la Licencia MIT.

## 🤝 Contribuir

Las contribuciones son bienvenidas. Por favor:
1. Haz fork del proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📧 Contacto

- Twitter: [@colectiva_pe](https://twitter.com/colectiva_pe)
- Email: hola@colectiva.pe
- Website: https://colectiva.pe

---

**Hecho con ❤️ para los pequeños comerciantes de Perú 🇵🇪**
