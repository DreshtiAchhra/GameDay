Code Review: Dreshti

Dreshti, you have a foundational grasp of how HTML and JavaScript connect, and your use of arrays and objects is on the right track. However, your submission feels very rushed. Critical functions are left completely empty, variable references are mismatched, and your Java module is just a basic file-reading skeleton. Let's look at the logical gaps.

Currency Converter (Web)
I know the guidance was to omit the actual API keys, but your fetch() calls are entirely empty. You still need to provide the endpoint URL string (like https://api.exchangerate-api.com/v6/YOUR_KEY/latest/USD) so the application architecture is intact.  Without a URL string, the code throws a fatal error on line 1 and stops executing.

Additionally, you have a variable reference error in your converter function. You wrote let input = number.value. However, at the top of your file, you saved that DOM element to the variable num, not number. It should be num.value. These small attention-to-detail errors will break entire applications.

Student Dashboard (Web)
There are three distinct logical flaws happening here:

First, missing initial render. When the page loads, the table is completely empty. You wrote a displayStudent() function, but you only call it after someone clicks the "Sort By Marks" button. You must call displayStudent() when the script first loads so users can actually see the initial data.

Second, the sorting duplication bug. Your displayStudent() function appends rows to the table but never clears the old ones. If I click the Sort button three times, your list of 4 students becomes a list of 12 students. You must add table.innerHTML = "" at the top of your display function to wipe the slate clean before drawing the new sorted data.

Third, incomplete search logic. You set up the event listener for the search bar, and you correctly wrote the if (elem.Name.includes(e.target.value)) condition. But you left the inside of the if block completely empty. The app detects the match, but does absolutely nothing with it.

Weather Analysis Engine (Java)
Your JavaDataAnalyzer successfully reads the CSV file and prints the raw data to the console. However, that is just the setup. You missed the core requirements of the backend assignment.

You need to skip lines with "MISSING" or negative humidity. You need to handle string inputs like "Thirty" using a try-catch block to catch the NumberFormatException. Finally, you need to parse the valid rows into a custom WeatherRecord object.  Printing the raw text file does not demonstrate backend data processing.

Next Steps:
Your top priority is filling in the blanks. Put the URL templates into your fetch() calls. Finish writing the logic inside your search loop so the dashboard actually filters data. Once your frontend functions are complete, open up your Java environment and build out the data validation and object mapping logic. We can only grade the logic you actually write down.