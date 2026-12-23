# React JSX Flow

[![build](https://github.com/ismailcherri/react-jsx-flow/actions/workflows/build.yml/badge.svg)](https://github.com/ismailcherri/react-jsx-flow/actions/workflows/build.yml)
[![npm](https://img.shields.io/npm/v/react-jsx-flow)](https://www.npmjs.com/package/react-jsx-flow)
[![size](https://img.shields.io/bundlephobia/minzip/react-jsx-flow)](https://bundlephobia.com/result?p=react-jsx-flow)
[![Quality Gate Status](https://sonarcloud.io/api/project_badges/measure?project=ismailcherri_react-jsx-flow&metric=alert_status)](https://sonarcloud.io/summary/new_code?id=ismailcherri_react-jsx-flow)

A collection of React JSX flow control components. Highly inspired by [SolidJS flow components](https://github.com/solidjs/solid/blob/main/packages/solid/src/render/flow.ts)

## Introduction

This package provides some components which make JSX flow control easier and more declarative. Memoization support is provided out of the box when possible, and, fallback is used when provided.
They include `<For>`, `<ForIf>`, `<Show>`, `<Hide>` and `<Switch>`/`<Match>`

## Install

This package requires some peer dependencies, which you need to install by yourself.

```bash
yarn add react-jsx-flow react react-dom
```

or

```bash
npm i react-jsx-flow react react-dom
```

For React Native users:

```bash
yarn add react-jsx-flow react react-native
```

or

```bash
npm i react-jsx-flow react react-native
```

## Usage

The following are the available components

### `<For>` and `<ForMemo>`

They are basically the same components except that `ForMemo` supports memoization using `React.memo` under the hood.

#### `<For>`

It accepts an array which will be mapped according to the provided mapping function and a JSX template. And an optional `fallback` when the array is empty, null or undefined.

```jsx
import { For } from 'react-jsx-flow'

const Component = () => {
  const array = ['a', 'b', 'c']
  return (
    <For each={array} fallback={<>Loading...</>}>
      {(item, index) => <div key={index}>{item}</div>}
    </For>
  )
}
```

For the mapping function, the index can be omitted in case it is available from the object, for example:

```jsx
import { For } from 'react-jsx-flow'

const Component = () => {
  const array = [
    { id: 1, title: 'Item 1' },
    { id: 2, title: 'Item 2' },
  ]
  return (
    <For each={array} fallback={<>Loading...</>}>
      {(item) => <div key={item.id}>{item.title}</div>}
    </For>
  )
}
```

#### `<ForMemo>`

Same as `For`, however, in order to benefit from memoization, you need to use `useCallback` so that the mapping function is not recreated each time with every re-render. The array and the `fallback` must be stable too: define them outside the component, or wrap them in `useMemo`.

```jsx
import { useCallback } from 'react'
import { ForMemo } from 'react-jsx-flow'

// Defined outside the component, so they are the same on every render
const array = ['a', 'b', 'c']
const fallback = <>Loading...</>

const Component = () => {
  const mappingFunction = useCallback(
    (item, index) => <div key={index}>{item}</div>,
    []
  )

  return (
    <ForMemo each={array} fallback={fallback}>
      {mappingFunction}
    </ForMemo>
  )
}
```

### `<ForIf>` and `<ForIfMemo>`

Same as `For` but also support filtering.
They are basically the same components except that `ForIfMemo` supports memoization using `React.memo` under the hood.

#### `<ForIf>`

It accepts an array which will be mapped according to the provided mapping function. A filter function should also be provided.
An optional `fallback` when the array is empty, null or undefined.

```jsx
import { ForIf } from 'react-jsx-flow'

const Component = () => {
  const array = ['a', 'b', 'c']
  return (
    <ForIf
      each={array}
      when={(item) => item !== 'a'}
      fallback={<>Loading...</>}
    >
      {(item, index) => <div key={index}>{item}</div>}
    </ForIf>
  )
}
```

The mapping function also receives the index of the item in the original array, as a third argument:

```jsx
<ForIf each={['a', 'b', 'c']} when={(item) => item !== 'a'}>
  {(item, index, originalIndex) => (
    // index is 0 for 'b', originalIndex is 1
    <div key={originalIndex}>{item}</div>
  )}
</ForIf>
```

#### `<ForIfMemo>`

Same as `ForIf`, however, in order to benefit from memoization, you need to use `useCallback` so that the mapping function and the filter function are not recreated each time with every re-render. The array and the `fallback` must be stable too: define them outside the component, or wrap them in `useMemo`.

```jsx
import { useCallback } from 'react'
import { ForIfMemo } from 'react-jsx-flow'

// Defined outside the component, so they are the same on every render
const array = ['a', 'b', 'c']
const fallback = <>Loading...</>

const Component = () => {
  const filterFunction = useCallback((item) => item !== 'a', [])
  const mappingFunction = useCallback(
    (item, index) => <div key={index}>{item}</div>,
    []
  )

  return (
    <ForIfMemo each={array} when={filterFunction} fallback={fallback}>
      {mappingFunction}
    </ForIfMemo>
  )
}
```

### `<Show>`

It shows the provided JSX when the condition is truthy, and the optional `fallback` when it is falsy (`false`, `null`, `undefined`, `0`, `NaN` or an empty string).

```jsx
import { Show } from 'react-jsx-flow'

const Component = () => {
  const shouldShow = true

  return (
    <Show when={shouldShow} fallback={<>Loading...</>}>
      <div>Desired Content</div>
    </Show>
  )
}
```

The content can also be a function. It is only called when the condition is truthy, and receives its value, which TypeScript knows is not null:

```jsx
<Show when={user} fallback={<>Loading...</>}>
  {(user) => <div>{user.name}</div>}
</Show>
```

### `<Hide>`

It is the opposite of `Show`: it hides the provided JSX when the condition is truthy, and shows the optional `fallback` instead.

```jsx
import { Hide } from 'react-jsx-flow'

const Component = () => {
  const shouldHide = true

  return (
    <Hide when={shouldHide} fallback={<>Loading...</>}>
      <div>Desired Content</div>
    </Hide>
  )
}
```

### `<Switch>/<Match>`

They are used together to pick one of several contents. `Switch` renders the first `Match` whose condition is truthy and ignores the others. When no condition is truthy, a fallback provided in `Switch` can be used.

```jsx
import { Switch, Match } from 'react-jsx-flow'

const Component = () => {
  return (
    <Switch fallback={<>Loading...</>}>
      <Match when={false}>
        <div>I'm currently hidden</div>
      </Match>
      <Match when={true}>I'm currently shown</Match>
    </Switch>
  )
}
```

Like `Show`, `Match` accepts a function that receives the value of its condition.
