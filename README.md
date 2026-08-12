 Show Explorer

Show Explorer is a simple web application that allows users to search for TV shows and view useful information about them.

The user can enter the name of a TV show and get its rating, genres, release year, summary, and image.

## Features

- Search for TV shows
- Display show information in cards
- Show rating
- Show genres
- Show release year
- Show summary
- Display show image
- Loading message
- Error messages
- Responsive design

## Project Architecture

The project uses Layered Architecture.

The application is divided into different layers, and each layer has a specific responsibility.

### Data Layer

The `data` folder is responsible for communicating with the external API.

```text
data/showApi.js

This file sends requests to the TVmaze API and gets the show data.

Logic Layer

The logic folder contains the business logic of the application.

logic/showRules.js

This layer is responsible for processing the show data, such as getting the rating, genres, release year, and cleaning the summary.

UI Layer

The ui folder is responsible for displaying the data on the page.

ui/showUI.js

It creates the show cards and displays the information to the user.

Utils Layer

The utils folder contains reusable functions used by different parts of the project.

utils/result.js
utils/safeFetch.js

These files contain the Result Pattern and Safe Fetch Pattern.

Why I Chose Layered Architecture

I chose Layered Architecture because it makes the project easier to organize and understand.

Each part of the application has its own responsibility. For example, the API code is separated from the UI code, and the business logic is separated from both.

This also makes it easier to modify one part of the project without affecting the other parts.

Result Pattern

The Result Pattern is used to handle successful and failed operations in a consistent way.

When an operation is successful, the application returns:

Result.success(data)

When an operation fails, it returns:

Result.failure(error)

This makes it easier to handle errors without using different error-handling methods in every file.

Safe Fetch Pattern

The Safe Fetch Pattern is implemented in:

utils/safeFetch.js

It is responsible for handling API requests and catching possible errors.

It handles:

Network errors
HTTP errors
Successful API responses

This keeps the API request code cleaner and avoids repeating the same try/catch code in different places.

API

This project uses the TVmaze API to get TV show information.

TVmaze API:
https://www.tvmaze.com/api

Technologies Used
HTML
CSS
JavaScript
Fetch API
TVmaze API
Git
GitHub
Project Structure
show-explorer/
│
├── data/
│   └── showApi.js
│
├── logic/
│   └── showRules.js
│
├── ui/
│   └── showUI.js
│
├── utils/
│   ├── result.js
│   └── safeFetch.js
│
├── index.html
├── styles.css
├── main.js
└── README.md
How to Run the Project
Download or clone the repository.
Open the project in VS Code.
Install the Live Server extension.
Open index.html using Live Server.
Enter the name of a TV show.
Click the Search button.
Git

Git was used to track the project development.

The commits were created step by step to show the progress of the project, starting from the project structure and then adding the Result Pattern, Safe Fetch Pattern, API layer, business logic, UI, and styling.