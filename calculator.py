'''
This is where the code for the calculator goes
'''

def add(numA, numB):
    return numA + numB

def subtract(numA, numB):
    return numA - numB

def multiply(numA, numB):
    return numA * numB

def divide(numA, numB):
    if numB == 0:
        return 'Cannot Divide by Zero'
    else:
        return numA / numB    