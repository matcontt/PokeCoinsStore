# 🎮 PokeCoinsStore

**PokeCoinsStore** es una plataforma móvil multiplataforma desarrollada en **React Native**, diseñada como una alternativa de cambio de Pokémons del juego *Pokémon Go*. Su objetivo principal es formalizar el intercambio de criaturas digitales entre jugadores, integrando un sistema de monetización seguro y logística de encuentro in-game.

---

## 🏗️ Arquitectura de Funcionamiento

La aplicación opera bajo tres pilares fundamentales que garantizan una experiencia de usuario fluida y segura:

### 💰 1. Sistema de Economía *In-App*

Para garantizar la sostenibilidad del servicio y la seriedad de los intercambios, la plataforma utiliza una **moneda virtual exclusiva**. Los jugadores adquieren estos créditos mediante microtransacciones con dinero real. Cada transacción de intercambio requiere el uso de estos activos para ser procesada.

### 🔒 2. Protocolo de Confirmación Segura

Una vez que dos jugadores acuerdan un intercambio, el sistema **bloquea los activos involucrados**. Tras validar que el saldo de monedas es suficiente, el contrato de intercambio se confirma, asegurando que ambas partes estén comprometidas antes de proceder a la fase final.

### 📍 3. Logística de Encuentro *(Matchmaking de Ubicación)*

Una vez finalizada la transacción financiera, la aplicación despliega un **módulo de selección de ubicación**. Dado que el intercambio ocurre dentro del juego entre amigos, la app permite a los usuarios coordinar el punto de encuentro exacto dentro del mapa de *Tikimons* para concretar la transferencia física de las criaturas.

---

> Desarrollado con ❤️ en React Native
