# Recap Project 4: Theme Creator

In this project, you will create an interactive Color Theme Creator app.

This is an individual project, so please create new project following this [guide to setup your repository](./docs/github-respository-template.md).

## Overview

In this project, we will create an Color Theme Creator app.
Users can add new color theme, edit and delete them. They can also copy the color hexa code of it.

![wireframes](./docs/wireframes.excalidraw.png)

## API

For issue `#7: Fetch API to Check If Contrast Is Okay`, you will be using [are my colors accessible api](https://www.aremycolorsaccessible.com/api-page).

```bash
https://www.aremycolorsaccessible.com/api-page
```

When I open the app, I can see a single theme displayed.
Each color in the theme is represented by a color card.
Each color card displays:
hex value of the color
the role of the color
the color itself in the background color of the element
the font in the respective contrastText color
💡 Check if your colors are accessible: Contrast Checker

Tasks
Set up a React component for displaying a single color card.
Display hex value, role and contrastText on each color card.
Style color cards to accurately represent the colors.
Map color cards for each color in the theme.
