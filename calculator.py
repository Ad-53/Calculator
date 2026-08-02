'''
This is where the code for the calculator goes
'''


def add(numA, numB):
    return str(numA + numB)

def subtract(numA, numB):
    return str(numA - numB)

def multiply(numA, numB):
    return str(numA * numB)

def divide(numA, numB):
    if numB == 0:
        return 'Cannot Divide by Zero'
    else:
        return str(numA / numB)    

def correctType(num:str):
    '''
    converts a string number into a float or int
    '''
    return float(num) if '.' in num else int (num)