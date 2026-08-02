'''
This is where the fastAPI intergration goes
'''
from fastapi import FastAPI
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

from calculator import add, subtract, multiply, divide, correctType 

app = FastAPI()

#makes it so the static files load when running the website
app.mount("/static", StaticFiles(directory="static"), "static")

#displays the website
@app.get("/")
async def root():
    return FileResponse("template/index.html")

@app.post("/api/calculate")
async def calculate(data:dict):
    numA = float(data['numA']) if '.' in data['numA'] else int(data['numA'])
    numB = float(data['numB']) if '.' in data['numB'] else int(data['numB'])
    operator = data['operator']

    result = {'result': ''}
    if operator == '+':
        result['result'] = add(numA, numB)
    elif operator == '-':
        result['result'] = subtract(numA, numB)
    elif operator == '*':
        result['result'] = multiply(numA, numB)
    elif operator == '/':
        result['result'] = divide(numA, numB)


    return result