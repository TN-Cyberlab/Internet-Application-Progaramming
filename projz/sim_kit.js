
let username = "mascot";
let password = "toast";
let acc_balance = 25000;
let Pin = 2000;
let transactions = [];

let Login_name = prompt("Enter your username");
let Login_pass = prompt("Enter your password");

if (username === Login_name && password === Login_pass) {

    console.log("Successful login");

    let running = true;

    while (running) {

        console.log(
            "1. Check account balance\n" +
            "2. Deposit money\n" +
            "3. Withdraw money\n" +
            "4. Transfer money\n" +
            "5. View transaction history\n" +
            "6. Exit application"
        );

        let choice = Number(prompt("Enter your next choice:"));

        switch (choice) {

            case 1:
                console.log("Your account balance is " + acc_balance);
                break;

            case 2:
                let depo = Number(prompt("Enter the amount to deposit"));
                let x = Number(prompt("Enter your account PIN"));

                if (Pin === x) {
                    if (depo > 0) {
                        acc_balance += depo;

                        console.log(
                            "Successfully deposited " + depo +
                            ". New balance: " + acc_balance
                        );

                        transactions.push(
                            "Deposited " + depo +
                            ". Balance: " + acc_balance
                        );
                    } else {
                        console.log("Invalid deposit amount");
                    }
                } else {
                    console.log("Incorrect PIN");
                }
                break;

            case 3:
                let withdraw = Number(prompt("Enter the amount to withdraw"));
                let y = Number(prompt("Enter your account PIN"));

                if (Pin === y) {
                    if (withdraw > 0 && withdraw <= acc_balance) {

                        acc_balance -= withdraw;

                        console.log(
                            "You have withdrawn " + withdraw +
                            ". Current balance: " + acc_balance
                        );

                        transactions.push(
                            "Withdrew " + withdraw +
                            ". Balance: " + acc_balance
                        );

                    } else {
                        console.log("Insufficient funds or invalid amount");
                    }
                } else {
                    console.log("Incorrect PIN");
                }
                break;

            case 4:
                let number = prompt("Enter the recipient's phone number");
                let transfer = Number(prompt("Enter the amount to send"));
                let t = Number(prompt("Enter your account PIN"));

                if (Pin === t) {
                    if (transfer > 0 && transfer <= acc_balance && number.trim() !== "") {

                        acc_balance -= transfer;

                        console.log(
                            "Successfully sent " + transfer +
                            " to " + number +
                            ". New balance: " + acc_balance
                        );

                        transactions.push(
                            "Transferred " + transfer +
                            " to " + number +
                            ". Balance: " + acc_balance
                        );

                    } else {
                        console.log("Invalid recipient or insufficient funds");
                    }
                } else {
                    console.log("Incorrect PIN");
                }
                break;

            case 5:
                if (transactions.length === 0) {
                    console.log("No transactions made");
                } else {
                    console.log("TRANSACTION HISTORY");

                      for (let i = 0 ; i < transactions.length ; i++)                                                                       
               {
                         console.log(transactions[i])
               }
                }
                break;

            case 6:
                console.log("Thank you for using our application");                                   // transactions.length is the total count of all transactions and i is the position of transactions in array
                running = false;
                break;

            default:
                console.log("Invalid choice. Please select 1-6");
        }
    }

}
   else {
    console.log("Invalid username or password");
       }
