# Angular Assignment

*Note: You can view the screenshots of the running application in the [output.md](./output.md) file.*

This is a simple Angular application that contains a login page and a dashboard with a user table.

## How to Run the App

1. Make sure you have Node installed.
2. Open your terminal and clone the repository:
   ```bash
   git clone https://github.com/LokeshReddy-A/Angular_Assignment_A-Lokesh-Reddy.git
   ```
3. Navigate into the project folder:
   ```bash
   cd Angular_Assignment_A-Lokesh-Reddy
   ```
4. Install the required dependencies:
   ```bash
   npm install
   ```
5. Run the application:
   ```bash
   npm run start
   ```
6. Open your browser and go to `http://localhost:4200` to see the app.

## Implemented Features

- **Login Page**: A reactive form where you can enter a Name, Email, and Password. It validates everything (like making sure the password is at least 6 characters and the email format is correct) and redirects to the dashboard when valid.
- **Dashboard**: Shows a list of users fetched from a dummy API.
- **User Table**: Displays ID, Username, Name, Email, Phone, and City in a table format. Clicking a row prints a simple message showing who you clicked.
- **Search Bar**: Allows you to filter the user list by their Username or ID.
- **Lazy Loading**: The login and dashboard pages are split into separate routes using load children concepts.

## Concepts Used

I used several Angular concepts that were taught recently to build this:

- **Routing (Path, Component, Load Children)**: Set up standard routing paths for `/login` and `/dashboard` using lazy loading so they load separately. 
- **Navigate to different view**: Used `Router.navigate` inside the component instead of `routerLink` to switch pages after a successful login.
- **Reactive Forms**: Used `FormGroup` and `FormControl` for the login page to handle validation easily.
- **Simple API Call**: Used Angular's `HttpClient` inside a service to fetch the users from the jsonplaceholder API.
- **Parent to Child Communication**: Used `@Input()` decorator so the Dashboard component can pass the users list down to the User Table component.
- **Child to Parent Communication**: Used `@Output()` and `EventEmitter` in the User Table so when you click a row, it sends the user data back up to the Dashboard.
- **Sibling Communication (Behavior Subject)**: Used a `BehaviorSubject` in the service to pass the search query from the Search component over to the User Table component so it can filter the list.
- **Replay Subject**: Used `ReplaySubject` to cache the users list after the first API call, so if you go back and forth between pages, it doesn't have to fetch them again.
- **Async Subject**: Added an `AsyncSubject` just to log a message when the very first data load completes.
