        const name = "Muhammad Isbah";
        let age = 22;
        let isStudent = true;

        console.log("My name is:",name);
        console.log(age);
        console.log(isStudent);

        const readline = require("readline");
        const terminalInterface = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });

            function getGrade(score) {
            if (score < 0 || score > 100) {
                return "Invalid score. Please enter a score between 0 and 100.";
            }else if (score >= 90) {
                return "A";
            }else if (score >= 80) {
                return "B";
            }else if (score >= 70) {
                return "C";
            } else if (score >= 60) {
                return "D";
            } else if (score >= 50) {
                return "E";
            } else {
                return "F";
            }
        } 
        terminalInterface.question("Enter your score (0-100): ",(userInputText) => {
        const numericScore = Number(userInputText.trim());
        const letterGrade = getGrade(numericScore);

        console.log(letterGrade);
        terminalInterface.close();
        });

