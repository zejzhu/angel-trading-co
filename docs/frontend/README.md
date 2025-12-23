# Documentation For Frontend
The folder named `frontend` contains the frontend code for the project. The frontend is built with React, Vite, Typescript, and Tailwind CSS.

## Technologies
- React
- Vite
- Typescript
- Javascript
- Tailwind CSS
- Netlify

## Structure
The structure of the `frontend` is divided into 4 main components:

1. `api` - A subdirectory composed of the APIs for the project. It defines methods to get relevant data.
2. `components` - A subdirectory consisting of the components for the project. Each subdirectory identifies a different feature for the website.
3. `src` - A subdirectory consisting of the source code and routes of the project. It defines the application itself, default UI, and imports all the necessary files to build the application from the `components` subdirectory.
4. `utils` - A subdirectory composed of the utility and helper functions. The functions to properly format images and store media into AWS S3 are located here.

There are other important files in the root directory of the frontend:
- The `node_modules` subdirectory contains the dependencies such libraries and packages required by the project.
- The `public` subdirectory contain static assets/files that are served directly to the Clerk client. These are needed by the browser to render the web application.
- The `tailwind.config.js` file contains all the specific UI/UX design choices used for the project. The theme is defined and modified here for consistency across the project.
- The `postcss.config.js`, `ts.config.json`, `tsconfig.node.json`, `vite.config.js` configuration files can be ignored.
- The `package.json` and `pnpm-lock.yaml` store references to the dependencies in `node_modules` that should be included during build time.

## Adding a Component
In the `components` subdirectory, create a new directory with a relevant name for the feature. All files required to build the UI for the feature should be located in this directory. Ensure that the `src` subdirectory is updated in order to properly import the new feature. Follow the conventions that already exists in the subdirectory when importing the component.

## Adding an API
To integrate an API into the project, either add new file in the `api` subdirectory or utilize the API driver codes located in `api/api.ts`. All API endpoints must require a Clerk token for authentication.

## Fetch and Update Data
To retrieve and modify data, utilize the tanstack/react-query library. More specifically, the `useQuery` function should be used for fetching data and `useMutation` for updating data.

## Defining New UI Design
To add additional colors, resize headers, and modify specific sections of the project, edit the `tailwind.config.js` file to apply these changes consistently throughout the project. We suggest to refrain from hard coding any sizing, colors, etc. in the `components` subdirectory as it may alter the view across devices and cause inconsistency in theme throughout the project.

## Adding a Dependency
To add a dependency, run the command `pnpm add [dependency]` on the command line. 

Some key things to note:
- The `frontend/utils` subdirectory is for generic, frontend-wide utility functions that update and edit information present across all aspects of the project 
    - example: `window.tsx`
- The `frontnend/components/utils` is a utility folder for generating UIs that exist across all components.
    - example: `renderRating.tsx`