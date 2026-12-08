p=int(input("Enter Your Principal amount:- "))
r=float(input("Enter rate of interest:- "))
t=float(input("Enter Time(In years):- "))
interest = (p*r*t)/100
total=p + interest
print("Your interest is:-",interest)
print("Your total payable amount is:-",total)