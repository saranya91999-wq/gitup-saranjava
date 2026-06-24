from signal import signal
from signal import signal
from tokenize import String


empName = "SARANYA"
empAge = 26
empDept = "IT"
empSalary = 40000

employee = {
    "name": empName,
    "age": empAge,
    "department": empDept,
    "salary": empSalary
}

print("Employee Details:")
print(employee)

if employee["salary"] > 30000:
    print("Eligible for Bonus")
else:
    print("Not Eligible")



# TASK 2: Supermarket Billing (converted to Python)

product_name = "iPhone 16 Pro"
product_price = 100000
quantity = 2

total_bill = product_price * quantity
final_amount = total_bill

if total_bill > 5000:
    final_amount = total_bill - (total_bill * 10 / 100)

print("Product:", product_name)
print("Total Bill:", total_bill)
print("Final Amount:", final_amount)



# TASK 3: Student Result Portal

student_name = "Naveen"
marks = 85

if marks >= 90:
    grade = "Grade A"
elif marks >= 75:
    grade = "Grade B"
elif marks >= 50:
    grade = "Grade C"
else:
    grade = "Fail"

print("Student Name:", student_name)
print("Marks:", marks)
print("Grade:", grade)



# TASK 4: Bank ATM Eligibility (converted to Python)

userName = "Naveen"
balance = 50000
withdrawal = 20000

print("User Name:", userName)
print("Account Balance:", balance)
print("Withdrawal Amount:", withdrawal)

if withdrawal <= balance:
    print("Transaction Successful")
else:
    print("Insufficient Balance")


# TASK 5: Login Validation

username = "saran"
password = "12345"

enteredUsername = "Krish"
enteredPassword = "12345"

if (
    enteredUsername == username and
    enteredPassword == password
):
    print("Login Successful")
else:
    print("Invalid Username or Password")


# TASK 6: Online Food Order (converted to Python)

foods = [
    "Rolls",
    "Chilli",
    "Pasta",
    "Toast",
    "Fried Rice",
    "Soft Drinks",
    "Ice Cream"
]

print("First Item:", foods[0])
print("Last Item:", foods[-1])
print("Total Items:", len(foods))

print("Food Menu:")
for food in foods:
    print(food)




# TASK 7: Company Employee Directory

employeeDirectory = {
    "name": "Ajay Kumar",
    "age": 26,
    "department": "CA",
    "salary": 150000,
    "experience": "5 Years"
}

for key in employeeDirectory:
    print(key + " : " + str(employeeDirectory[key]))





# TASK 8: Traffic Signal System

signal = "red"

if signal == "red":
    print("Stop")
elif signal == "yellow":
    print("Ready")
elif signal == "green":
    print("Go")
else:
    print("Invalid Signal")



# TASK 9: Age Category Checker

age = 27

if age >= 0 and age <= 12:
    print("Child")
elif age >= 13 and age <= 19:
    print("Teenager")
elif age >= 20 and age <= 59:
    print("Adult")
else:
    print("Senior Citizen")








# TASK 10: Employee Attendance

employeeName = "SARANYA"
attendance = "Present"

att = attendance.lower()
if att == "present":
    message = "Welcome {employeeName}\nAttendance: Present"
elif att == "absent":
    message = "Attendance: Absent"
else:
    message = "Invalid Attendance Input"

print(message)