import string

password= input("Enter password: ")

upper_case= any([1 if c in string.ascii_uppercase else 0 for c in password])
lower_case= any([1 if c in string.ascii_lowercase else 0 for c in password])
special= any([1 if c in string.punctuation else 0 for c in password])
digits= any([1 if c in string.digits else 0 for c in password])

characters=[upper_case, lower_case, special, digits]

length=len(password)

with open('common_passwords.csv', 'r') as f:
    Book1=f.read().splitlines()
    if password in Book1:
        print("Password has already been Used or is very common. Try again\n Score: 0\5")

score=0

if length > 6:
    score +=1
if length > 10:
    score +=1
print(f"Password length is {str(length)}, Adding {str(score)} points!")

if sum(characters)>1:
    score+=1
if sum(characters)>2:
    score+=1
if sum(characters)>3:
    score+=1
print(f"Password has {str(sum(characters))} different character types, adding {str(sum(characters)-1)} points!")

if score < 3:
    print(f"The password is weak! Score: {str(score)}/5\n")
elif score == 3:
    print(f"The password is OK! Score: {str(score)}/5\n")
elif score > 3:
    print(f"The password is Strong! Score: {str(score)}/5\n")

if score<3:
    print("Suggestions to improve your Password.\n")
    if len(password)<=6:
        print("Make your password longer(more than 6 characters).\n") 
    if not any(c.isupper() for c in password):
        print("Include upper case letters.\n")
    if not any(c.islower() for c in password):
         print("Include lower case letters.\n")
    if not any(c in string.punctuation for c in password):
        print("Include special characters like(#,@,%,$,!,?).\n")
    if not any(c.isdigit() for c in password):
        print("Add numbers.\n")