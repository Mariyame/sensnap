# Features

Each product feature gets its own folder here. A feature owns its UI, state and logic,
and is assembled into pages from `src/app`.

```
features/
  text-input/        # type, paste, scan or upload the text (step 1)
  word-selection/    # tap a word or drag across an idiom (step 2)
  meaning-result/    # meaning in context, explanation, example, illustration (step 3)
  word-list/         # words the learner saved
```

Inside a feature:

```
text-input/
  components/        # React components used only by this feature
  hooks/             # useSomething.ts
  lib/               # pure functions (easy to unit test)
  types.ts           # types shared inside the feature
  index.ts           # the only file other code imports from
```

Rule: a feature may import from `components/ui`, `lib` and `config`, but never from another
feature's internal files. Shared code moves up to `src/lib` or `src/components`.
