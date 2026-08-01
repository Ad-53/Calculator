'''
This is where the fastAPI intergration goes
'''
from fastapi import FastAPI
from fastapi.responses import FileResponse


app = FastAPI()

@app.get("/")
async def root():
    return FileResponse("template/index.html")
