from pydantic import BaseModel, EmailStr

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    user_id: str | None = None

class UserRegister(BaseModel):
    name: str
    email: EmailStr
    password: str
    sensitivity_category: str = "General"

class UserLogin(BaseModel):
    email: EmailStr
    password: str
