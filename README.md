
# **Global Solution 2026.1 — FIAP**  
Integrantes: Vitor Augusto (RM 555469) · Lucas Henzo (RM 555845)

# K-0 Weather 🛰️

Aplicativo mobile de monitoramento climático desenvolvido em React Native com Expo, como parte do projeto **K-0 Space Connect** da Global Solution FIAP 2026.

O app consome dados reais da **OpenWeatherMap API** e apresenta informações meteorológicas com contexto espacial — mostrando como as condições atmosféricas locais afetam operações de satélites em órbita baixa (LEO).

---

## Telas

| Tela | Descrição |
|------|-----------|
| **Home** | Busca climática por cidade com contexto orbital e botão de favoritar |
| **Explorar** | Lista de bases de lançamento espacial com busca livre de cidades |
| **Favoritos** | Cidades salvas com carregamento rápido do clima atual |
| **Configurações** | Unidade de temperatura (°C / °F), cidade padrão e tema |

---

## Pré-requisitos

- Node.js 18+
- Expo CLI (`npm install -g expo-cli`)
- App **Expo Go** no celular (iOS ou Android) ou emulador configurado

---

## Instalação e execução

```bash
# 1. Entrar na pasta do projeto
cd K0Mobile

# 2. Instalar dependências
npm install

# 3. Configurar a chave da API
# Abra src/services/weatherService.ts e substitua o valor de API_KEY
# pela sua chave da OpenWeatherMap: https://openweathermap.org/api

# 4. Iniciar o servidor de desenvolvimento
npm start

# 5. Escanear o QR code com o Expo Go ou pressionar:
#    a → emulador Android
#    i → simulador iOS
```

---

## Configuração da API Key

No arquivo `src/services/weatherService.ts`, substitua a constante `API_KEY`:

```ts
const API_KEY = 'sua_chave_aqui';
```

A chave é gratuita e pode ser obtida em [openweathermap.org](https://openweathermap.org/api).

---

## Estrutura do projeto

```
K0Mobile/
├── App.tsx                         # Ponto de entrada — providers e navegação
├── app.json                        # Configuração Expo
├── src/
│   ├── assets/
│   │   └── icon.png
│   ├── components/
│   │   └── WeatherCard.tsx         # Card reutilizável de dados climáticos
│   ├── contexts/
│   │   └── SettingsContext.tsx     # Contexto global de configurações
│   ├── hooks/
│   │   ├── useFavorites.ts         # Gerenciamento de cidades favoritas
│   │   └── useWeather.ts           # Busca de dados climáticos
│   ├── navigation/
│   │   └── AppNavigator.tsx        # Navegação por abas (bottom tabs)
│   ├── screens/
│   │   ├── HomeScreen.tsx          # Tela principal
│   │   ├── ExploreScreen.tsx       # Explorar bases de lançamento
│   │   ├── FavoritesScreen.tsx     # Cidades favoritas
│   │   └── SettingsScreen.tsx      # Configurações
│   ├── services/
│   │   └── weatherService.ts       # Integração com OpenWeatherMap API
│   ├── storage/
│   │   └── index.ts                # Persistência local com AsyncStorage
│   ├── theme/
│   │   └── index.ts                # Cores, espaçamentos e tipografia
│   └── types/
│       └── index.ts                # Interfaces TypeScript
```

---

## Tecnologias

| Tecnologia | Versão | Uso |
|---|---|---|
| React Native | 0.83.6 | Framework mobile |
| Expo | ~55.0.0 | Toolchain e build |
| TypeScript | ^5.3.3 | Tipagem estática |
| React Navigation | ^6 | Navegação entre telas |
| Axios | ^1.7.2 | Requisições HTTP |
| AsyncStorage | 2.2.0 | Persistência local de favoritos |
| OpenWeatherMap API | v2.5 | Dados climáticos em tempo real |

---

## Funcionalidades

- Busca de clima por nome de cidade ou coordenadas geográficas
- Exibição de temperatura, sensação térmica, umidade, vento, pressão e visibilidade
- Suporte a Celsius e Fahrenheit
- Favoritos persistidos localmente entre sessões
- Cidade padrão configurável
- Lista de bases de lançamento espacial (Cape Canaveral, Baikonur, Kourou etc.)
- Contexto orbital: coordenadas da cidade e informação sobre drag atmosférico em LEO