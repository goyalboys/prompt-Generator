# 🤖 Prompt Generator

A powerful AI-powered prompt generation tool designed to help users create **high-quality, structured, and optimized prompts** for better AI responses.

The application allows users to define their **AI role/persona, task, output format, and other requirements**, then generates an improved prompt using the **Google Gemini API**.

## ✨ Features

* 🎯 **Structured Prompt Generation** — Create prompts using predefined frameworks.
* 💬 **Chat Refine** — Uses the Gemini API to analyze and improve user prompts.
* 🔄 **Multiple Prompt Versions**

  * V1 — Simple CRITIC
  * V2 — System Prompt
  * V3 — Advanced Universal
* 👁️ **Live Preview** — See the generated prompt in real time.
* 📋 **Copy Prompt** — Easily copy the generated prompt.
* 💾 **Save Prompts** — Save prompts for future use.
* 📦 **Templates** — Use predefined prompt templates.
* 📤 **Export** — Export generated prompts.
* 🎨 Modern dark-themed UI.

## 🧠 AI Prompt Optimization

The **Gemini API** is used as an intelligent prompt optimization layer.

Instead of simply sending the user's raw question to an AI model, the application analyzes the user's requirements and generates a more **specific, structured, and context-aware prompt**.

### Workflow

```text
User Input
    ↓
Prompt Generator
    ↓
Gemini API
    ↓
Prompt Analysis & Enhancement
    ↓
Optimized Prompt
    ↓
AI Model
    ↓
Better Quality Output
```

### Example

#### User Input

```text
I need to prepare for an interview as I have 4.5 years of
experience as a software developer.
```

#### Generated Prompt

```text
You are an interviewer.

## Task

Prepare an interview plan for a software developer with
4.5 years of professional experience.

## Output Format

JSON

## Enhancement - Specificity

Be specific and detailed. Cover relevant technical,
system design, coding, and behavioral interview areas.

## Enhancement - Formatting

Use clear sections, bullet points, and structured output.

## Enhancement - Edge Cases

Include potential interview scenarios, follow-up questions,
and difficulty progression.

## Enhancement - Audience

Tailor the interview preparation to a developer with
4.5 years of professional experience.
```

This approach transforms a **simple user question into a detailed AI-ready prompt**, helping downstream AI models produce more relevant and consistent results.

## 🚀 Prompt Framework

The application supports different prompt-generation strategies:

| Version | Framework          | Purpose                                        |
| ------- | ------------------ | ---------------------------------------------- |
| V1      | Simple CRITIC      | Quick prompt enhancement                       |
| V2      | System Prompt      | Creates structured system-level instructions   |
| V3      | Advanced Universal | Generates highly detailed and reusable prompts |

## 🏗️ Core Concept

```text
                ┌──────────────────┐
                │    User Input    │
                └────────┬─────────┘
                         ↓
                ┌──────────────────┐
                │ Prompt Generator │
                └────────┬─────────┘
                         ↓
                ┌──────────────────┐
                │   Gemini API     │
                │ AI Optimization  │
                └────────┬─────────┘
                         ↓
                ┌──────────────────┐
                │ Optimized Prompt │
                └────────┬─────────┘
                         ↓
                ┌──────────────────┐
                │    AI Model      │
                └────────┬─────────┘
                         ↓
                ┌──────────────────┐
                │  Better Output   │
                └──────────────────┘
```

## 🎯 Goal

The goal of this project is to make **prompt engineering easier for everyone** by converting simple user requirements into structured, detailed, and AI-optimized prompts.


![alt text](image.png)