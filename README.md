<p align="center">
  <img src="assets/banner.svg" alt="Denis Lopukhov — Gupkagrop" width="100%" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Focus-AI%20Systems%20%26%20Software%20Architecture-1E293B?style=flat-square&labelColor=090D16" alt="Focus" />
  <img src="https://img.shields.io/badge/Primary%20Stack-Python%203.12%2B%20%7C%20FastAPI%20%7C%20PySide6%20%7C%20Flutter-0F172A?style=flat-square&labelColor=090D16" alt="Primary Stack" />
  <img src="https://img.shields.io/badge/Inference-CUDA%2012%20%7C%20CTranslate2%20%7C%20Qwen2.5--VL-1E293B?style=flat-square&labelColor=090D16" alt="Inference" />
  <img src="https://img.shields.io/badge/Verification-1%2C200%2B%20Tests%20%7C%20Mypy%20Strict-0F172A?style=flat-square&labelColor=090D16" alt="Verification" />
  <a href="mailto:denislopuhov3@gmail.com"><img src="https://img.shields.io/badge/Contact-denislopuhov3%40gmail.com-1E293B?style=flat-square&labelColor=090D16" alt="Contact" /></a>
</p>

<p align="center">
  <a href="#профиль--overview">Overview</a> •
  <a href="#ключевые-проекты--selected-engineering-projects">Projects</a> •
  <a href="#архитектура-и-стандарты-качества--system-architecture--engineering-standards">Architecture</a> •
  <a href="#технологический-стек--technical-stack">Stack</a> •
  <a href="#контакты--contact">Contact</a>
</p>

---

## Профиль / Overview

**RU:** Разработка автономных локальных ИИ-систем, низколатентных десктопных приложений для Windows 11, распределенных клиент-серверных систем реального времени и строго типизированных библиотек без внешних зависимостей.

**EN:** Engineering autonomous local-first AI systems, low-latency Windows 11 desktop applications, real-time client-server architectures, and strictly-typed zero-dependency libraries.

---

## Ключевые проекты / Selected Engineering Projects

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <h3><a href="https://github.com/Gupkagrop/GupkaCommander">GupkaCommander</a></h3>
      <p><i>Autonomous Windows 11 AI Operator &amp; Command Center</i></p>
      <p><b>Stack:</b> <code>Python 3.12+</code> · <code>PySide6 (Qt 6)</code> · <code>Win32 / Microsoft UIA</code> · <code>Qwen2.5-VL-3B</code> · <code>Faster-Whisper</code> · <code>Piper TTS</code></p>
      <p><b>Architecture:</b> 4-уровневая система управления ОС: детерминированный <code>Tier 0 Fast-Path (&lt; 20 ms)</code> через реестр и системные протоколы, семантическая автоматизация <code>Tier 1 UIA (~50-150 ms)</code>, браузерный мост <code>Tier 2 CDP</code> и визуальный контур <code>Tier 3 VLM</code>.</p>
      <p><b>Metrics &amp; Quality:</b> Полностью офлайн-речевой контур на CPU (<code>0 MB VRAM</code>), автономная сборка и инсталлятор Inno Setup, <b>570 автоматических тестов</b>, <code>mypy --strict</code>, <code>ruff</code>.</p>
    </td>
    <td width="50%" valign="top">
      <h3><a href="https://github.com/Gupkagrop/gupkapy-toolkit">GupkaPy Toolkit</a></h3>
      <p><i>Zero-Dependency Data Structures, Algorithms &amp; Resilience Library</i></p>
      <p><b>Stack:</b> <code>Pure Python 3.12 / 3.13</code> · <code>Standard Library Only</code> · <code>Generics / TypeVar</code> · <code>Pytest</code> · <code>GitHub Actions CI</code></p>
      <p><b>Architecture:</b> 8 изолированных модулей (<code>structures</code>, <code>algorithms</code>, <code>decorators</code>, <code>functional</code>, <code>strings</code>, <code>data</code>, <code>cli</code>, <code>system</code>), объединяющих более <b>60 компонентов</b>: структуры <code>O(1)</code> / <code>O(log n)</code>, алгоритмы сжатия и графов, <code>CircuitBreaker</code>, <code>RateLimiter</code>, безопасный AST-вычислитель и атомарный ввод-вывод.</p>
      <p><b>Metrics &amp; Quality:</b> <b>0 внешних зависимостей</b>, строгая типизация (<code>0 Any</code>), <b>623 модульных теста</b> (выполнение сьюта &lt; 1.5 сек).</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3><a href="https://github.com/Gupkagrop/gupkascribe">GupkaScribe Studio</a></h3>
      <p><i>Multimodal Lecture Transcription &amp; Knowledge Graph Engine</i></p>
      <p><b>Stack:</b> <code>Python 3.12+</code> · <code>NVIDIA CUDA 12 / cuDNN 9</code> · <code>CTranslate2 (faster-whisper)</code> · <code>FFmpeg</code> · <code>CustomTkinter</code> · <code>Obsidian Canvas</code></p>
      <p><b>Architecture:</b> Двухуровневый конвейер: аппаратная GPU-транскрибация и детекция смены слайдов (<code>FFmpeg Scene Detection</code>) в сочетании с автоматической сборкой графа знаний Zettelkasten, конспектов с формулами KaTeX и визуальных карт <code>.canvas</code>.</p>
      <p><b>Metrics &amp; Quality:</b> Скорость инференса в <b>4–8x быстрее реального времени</b>, автоматический fallback на CPU (<code>INT8</code>), детерминированный линтер целостности ссылок (<code>Zero Broken Links</code>).</p>
    </td>
    <td width="50%" valign="top">
      <h3><a href="https://github.com/Gupkagrop/quete">QUETE</a></h3>
      <p><i>Real-Time Multiplayer Trivia Platform with Structured LLM Generation</i></p>
      <p><b>Stack:</b> <code>FastAPI</code> · <code>PostgreSQL 16</code> · <code>SQLModel / Alembic</code> · <code>Redis 7 Pub/Sub</code> · <code>Flutter 3 / Riverpod 2</code> · <code>Gemini 1.5 Flash</code></p>
      <p><b>Architecture:</b> Асинхронный WebSocket/REST бэкенд с синхронизацией игровых комнат через <code>Redis Pub/Sub</code>, генерацией верифицированных JSON-раундов (<code>Structured Outputs</code>) и кроссплатформенным клиентом на <code>Flutter</code>.</p>
      <p><b>Metrics &amp; Quality:</b> Нечеткая валидация ответов по расстоянию Левенштейна (<code>&gt;80%</code>), мгновенное восстановление состояния сессии при обрыве связи, <code>bcrypt</code> + JWT ротация с Grace Period и Redis Rate Limiting.</p>
    </td>
  </tr>
</table>

---

## Архитектура и стандарты качества / System Architecture & Engineering Standards

```mermaid
flowchart LR
    subgraph AI["Local AI & Multimodal"]
        AI1["CUDA 12 / CTranslate2"]
        AI2["Qwen2.5-VL (GGUF)"]
        AI3["Faster-Whisper + Silero VAD + Piper TTS"]
    end

    subgraph DESKTOP["OS & Desktop Runtime"]
        D1["Windows 11 Win32 / Microsoft UIA"]
        D2["PySide6 (Qt 6) / CustomTkinter"]
        D3["Tier-0 Fast-Path (< 20 ms) & Inno Setup"]
    end

    subgraph BACKEND["Distributed Backend & Client"]
        B1["FastAPI + WebSockets"]
        B2["Flutter 3 / Dart 3 / Riverpod"]
        B3["PostgreSQL 16 + Redis 7 Pub/Sub"]
    end

    subgraph QUALITY["Verification & Core CS"]
        Q1["Pure Python 3.12+ (Zero-Deps)"]
        Q2["Mypy Strict (0 Any) & Ruff"]
        Q3["1,200+ Automated Tests & CI/CD"]
    end

    AI --> P1["GupkaCommander"]
    DESKTOP --> P1
    AI --> P2["GupkaScribe Studio"]
    DESKTOP --> P2
    BACKEND --> P3["QUETE"]
    AI --> P3
    QUALITY --> P4["GupkaPy Toolkit"]
    QUALITY -.-> P1 & P2 & P3
```

### Engineering Invariants

| Инвариант | Реализация |
| :--- | :--- |
| **Strict Static Typing** | 100% типизация всех интерфейсов и сигнатур (`mypy --strict`, `0 Any`, Pydantic v2, Dart Sound Null Safety). |
| **Hardware & Latency Discipline** | Приоритет детерминированных алгоритмов (`< 20 ms`) над избыточными вызовами LLM; строгий контроль бюджета VRAM/RAM. |
| **Deterministic Verification** | Разделение написания кода и контроля качества: > 1 200 автоматических тестов (`pytest`, `unittest`, `flutter test`), статический анализ `Ruff` и CI-пайплайны. |
| **Minimal Dependency Footprint** | Плоский код с ранними возвратами (вложенность <= 3), модульная изоляция и отказ от лишних сторонних пакетов. |

---

## Технологический стек / Technical Stack

| Категория | Стек технологий |
| :--- | :--- |
| **Languages** | ![Python](https://img.shields.io/badge/Python_3.12_%2F_3.13-1E293B?style=flat-square) ![Dart](https://img.shields.io/badge/Dart_3-1E293B?style=flat-square) ![SQL](https://img.shields.io/badge/SQL-1E293B?style=flat-square) ![PowerShell](https://img.shields.io/badge/PowerShell-1E293B?style=flat-square) ![HTML5](https://img.shields.io/badge/HTML5_%2F_CSS3-1E293B?style=flat-square) |
| **Local AI & Inference** | ![CUDA](https://img.shields.io/badge/NVIDIA_CUDA_12-0F172A?style=flat-square) ![cuDNN](https://img.shields.io/badge/cuDNN_9-0F172A?style=flat-square) ![CTranslate2](https://img.shields.io/badge/CTranslate2-0F172A?style=flat-square) ![Faster-Whisper](https://img.shields.io/badge/Faster--Whisper-0F172A?style=flat-square) ![Qwen2.5-VL](https://img.shields.io/badge/Qwen2.5--VL_(llama.cpp_%2F_GGUF)-0F172A?style=flat-square) ![Silero VAD](https://img.shields.io/badge/Silero_VAD-0F172A?style=flat-square) ![Piper TTS](https://img.shields.io/badge/Piper_TTS_(ONNX)-0F172A?style=flat-square) ![Gemini](https://img.shields.io/badge/Google_Gemini_API-0F172A?style=flat-square) |
| **Desktop & Windows Internals** | ![PySide6](https://img.shields.io/badge/PySide6_(Qt_6)-1E293B?style=flat-square) ![CustomTkinter](https://img.shields.io/badge/CustomTkinter-1E293B?style=flat-square) ![Win32](https://img.shields.io/badge/Win32_API-1E293B?style=flat-square) ![UIA](https://img.shields.io/badge/Microsoft_UIA-1E293B?style=flat-square) ![PyInstaller](https://img.shields.io/badge/PyInstaller-1E293B?style=flat-square) ![Inno Setup](https://img.shields.io/badge/Inno_Setup-1E293B?style=flat-square) |
| **Backend, Cross-Platform & Data** | ![FastAPI](https://img.shields.io/badge/FastAPI-0F172A?style=flat-square) ![Flutter](https://img.shields.io/badge/Flutter_3-0F172A?style=flat-square) ![Riverpod](https://img.shields.io/badge/Riverpod_2-0F172A?style=flat-square) ![PostgreSQL](https://img.shields.io/badge/PostgreSQL_16-0F172A?style=flat-square) ![SQLModel](https://img.shields.io/badge/SQLModel_%2F_SQLAlchemy_2.0-0F172A?style=flat-square) ![Alembic](https://img.shields.io/badge/Alembic-0F172A?style=flat-square) ![Redis](https://img.shields.io/badge/Redis_7-0F172A?style=flat-square) ![SQLite WAL](https://img.shields.io/badge/SQLite_WAL_(FTS5)-0F172A?style=flat-square) ![WebSockets](https://img.shields.io/badge/WebSockets-0F172A?style=flat-square) |
| **Tooling, DevOps & Verification** | ![uv](https://img.shields.io/badge/uv_(Astral)-1E293B?style=flat-square) ![Ruff](https://img.shields.io/badge/Ruff-1E293B?style=flat-square) ![Mypy](https://img.shields.io/badge/Mypy_(Strict)-1E293B?style=flat-square) ![Pytest](https://img.shields.io/badge/Pytest-1E293B?style=flat-square) ![Docker](https://img.shields.io/badge/Docker_Compose-1E293B?style=flat-square) ![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-1E293B?style=flat-square) ![Git](https://img.shields.io/badge/Git-1E293B?style=flat-square) |

---

## Контакты / Contact

- **GitHub:** [github.com/Gupkagrop](https://github.com/Gupkagrop)
- **Email:** [denislopuhov3@gmail.com](mailto:denislopuhov3@gmail.com)
