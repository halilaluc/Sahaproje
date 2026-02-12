from fastapi import FastAPI, APIRouter, HTTPException, Depends, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone, timedelta
from passlib.context import CryptContext
import jwt
import asyncio
import resend

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Password hashing
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# JWT Settings
SECRET_KEY = os.environ.get('JWT_SECRET', 'your-secret-key-change-in-production')
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60 * 24 * 7  # 7 days

# Email Settings
RESEND_API_KEY = os.environ.get('RESEND_API_KEY', '')
SENDER_EMAIL = os.environ.get('SENDER_EMAIL', 'onboarding@resend.dev')
if RESEND_API_KEY:
    resend.api_key = RESEND_API_KEY

# Security
security = HTTPBearer()

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# ============= Models =============
class UserCreate(BaseModel):
    first_name: str
    last_name: str
    email: EmailStr
    phone: str
    password: str


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class User(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    first_name: str
    last_name: str
    email: EmailStr
    phone: str
    role: str = "user"  # user or admin
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class Token(BaseModel):
    access_token: str
    token_type: str
    user: User


class AppointmentCreate(BaseModel):
    date: str  # YYYY-MM-DD format
    time: str  # HH:MM format (24-hour)


class Appointment(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str
    user_name: str
    user_email: str
    user_phone: str
    date: str
    time: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


# ============= Auth Helpers =============
def verify_password(plain_password, hashed_password):
    return pwd_context.verify(plain_password, hashed_password)


def get_password_hash(password):
    return pwd_context.hash(password)


def create_access_token(data: dict):
    to_encode = data.copy()
    expire = datetime.now(timezone.utc) + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt


async def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)):
    try:
        token = credentials.credentials
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        user_id: str = payload.get("sub")
        if user_id is None:
            raise HTTPException(status_code=401, detail="Invalid authentication credentials")
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token has expired")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Invalid token")
    
    user_doc = await db.users.find_one({"id": user_id}, {"_id": 0, "password": 0})
    if user_doc is None:
        raise HTTPException(status_code=401, detail="User not found")
    
    # Convert ISO string to datetime if needed
    if isinstance(user_doc.get('created_at'), str):
        user_doc['created_at'] = datetime.fromisoformat(user_doc['created_at'])
    
    return User(**user_doc)


# ============= Email Helpers =============
async def send_email_async(recipient_email: str, subject: str, html_content: str):
    """Send email using Resend API (non-blocking)"""
    if not RESEND_API_KEY:
        logger.warning(f"Email not sent to {recipient_email}: RESEND_API_KEY not configured")
        return {"status": "skipped", "message": "Email service not configured"}
    
    params = {
        "from": SENDER_EMAIL,
        "to": [recipient_email],
        "subject": subject,
        "html": html_content
    }
    
    try:
        email = await asyncio.to_thread(resend.Emails.send, params)
        logger.info(f"Email sent to {recipient_email}: {email.get('id')}")
        return {"status": "success", "email_id": email.get("id")}
    except Exception as e:
        logger.error(f"Failed to send email to {recipient_email}: {str(e)}")
        return {"status": "error", "message": str(e)}


def generate_appointment_email(user_name: str, date: str, time: str) -> str:
    """Generate HTML email template for appointment confirmation"""
    from datetime import datetime as dt
    from datetime import timezone
    
    # Parse date for better formatting
    try:
        date_obj = dt.strptime(date, '%Y-%m-%d')
        formatted_date = date_obj.strftime('%d %B %Y')
        day_name = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'][date_obj.weekday()]
    except:
        formatted_date = date
        day_name = ""
    
    html = f"""
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
    </head>
    <body style="margin: 0; padding: 0; font-family: 'Inter', Arial, sans-serif; background-color: #f8fafc;">
        <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f8fafc; padding: 40px 0;">
            <tr>
                <td align="center">
                    <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">
                        <!-- Header -->
                        <tr>
                            <td style="background-color: #10B981; padding: 40px 30px; text-align: center;">
                                <h1 style="margin: 0; color: #ffffff; font-size: 28px; font-weight: bold;">✓ Randevunuz Onaylandı</h1>
                            </td>
                        </tr>
                        
                        <!-- Content -->
                        <tr>
                            <td style="padding: 40px 30px;">
                                <p style="margin: 0 0 20px 0; color: #334155; font-size: 16px; line-height: 1.6;">
                                    Merhaba <strong>{user_name}</strong>,
                                </p>
                                <p style="margin: 0 0 30px 0; color: #334155; font-size: 16px; line-height: 1.6;">
                                    Halı saha randevunuz başarıyla oluşturuldu. Randevu detaylarınız aşağıdadır:
                                </p>
                                
                                <!-- Appointment Details -->
                                <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f1f5f9; border-radius: 12px; padding: 30px; margin-bottom: 30px;">
                                    <tr>
                                        <td>
                                            <table width="100%" cellpadding="8" cellspacing="0">
                                                <tr>
                                                    <td style="color: #64748b; font-size: 14px; padding: 8px 0;">📅 Tarih:</td>
                                                    <td style="color: #0f172a; font-size: 16px; font-weight: bold; text-align: right; padding: 8px 0;">
                                                        {formatted_date}<br>
                                                        <span style="font-size: 14px; font-weight: normal; color: #64748b;">{day_name}</span>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td style="color: #64748b; font-size: 14px; padding: 8px 0;">🕐 Saat:</td>
                                                    <td style="color: #0f172a; font-size: 16px; font-weight: bold; text-align: right; padding: 8px 0;">{time}</td>
                                                </tr>
                                            </table>
                                        </td>
                                    </tr>
                                </table>
                                
                                <p style="margin: 0 0 20px 0; color: #334155; font-size: 14px; line-height: 1.6;">
                                    Randevunuzu dashboard'unuzdan görüntüleyebilir ve gerekirse iptal edebilirsiniz.
                                </p>
                                
                                <p style="margin: 0; color: #64748b; font-size: 13px; line-height: 1.6;">
                                    <em>Lütfen randevu saatinizden 10 dakika önce sahada olunuz.</em>
                                </p>
                            </td>
                        </tr>
                        
                        <!-- Footer -->
                        <tr>
                            <td style="background-color: #f8fafc; padding: 30px; text-align: center; border-top: 1px solid #e2e8f0;">
                                <p style="margin: 0 0 10px 0; color: #64748b; font-size: 13px;">
                                    İyi oyunlar dileriz! ⚽
                                </p>
                                <p style="margin: 0; color: #94a3b8; font-size: 12px;">
                                    © 2024 Halı Saha Randevu. Tüm hakları saklıdır.
                                </p>
                            </td>
                        </tr>
                    </table>
                </td>
            </tr>
        </table>
    </body>
    </html>
    """
    return html


# ============= Auth Routes =============
@api_router.post("/auth/register", response_model=Token)
async def register(user_input: UserCreate):
    # Check if user already exists
    existing_user = await db.users.find_one({"email": user_input.email})
    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    # Create user
    hashed_password = get_password_hash(user_input.password)
    user_data = user_input.model_dump()
    user_data.pop('password')
    
    user = User(**user_data)
    user_doc = user.model_dump()
    user_doc['password'] = hashed_password
    user_doc['created_at'] = user_doc['created_at'].isoformat()
    
    await db.users.insert_one(user_doc)
    
    # Create token
    access_token = create_access_token(data={"sub": user.id})
    
    return Token(access_token=access_token, token_type="bearer", user=user)


@api_router.post("/auth/login", response_model=Token)
async def login(user_input: UserLogin):
    user_doc = await db.users.find_one({"email": user_input.email}, {"_id": 0})
    if not user_doc:
        raise HTTPException(status_code=401, detail="Invalid email or password")
    
    if not verify_password(user_input.password, user_doc['password']):
        raise HTTPException(status_code=401, detail="Invalid email or password")
    
    # Remove password from response
    user_doc.pop('password')
    
    # Convert ISO string to datetime if needed
    if isinstance(user_doc.get('created_at'), str):
        user_doc['created_at'] = datetime.fromisoformat(user_doc['created_at'])
    
    user = User(**user_doc)
    access_token = create_access_token(data={"sub": user.id})
    
    return Token(access_token=access_token, token_type="bearer", user=user)


@api_router.get("/auth/me", response_model=User)
async def get_me(current_user: User = Depends(get_current_user)):
    return current_user


# ============= Appointment Routes =============
@api_router.post("/appointments", response_model=Appointment)
async def create_appointment(appointment_input: AppointmentCreate, current_user: User = Depends(get_current_user)):
    # Check if appointment already exists
    existing = await db.appointments.find_one({
        "date": appointment_input.date,
        "time": appointment_input.time
    })
    
    if existing:
        raise HTTPException(status_code=400, detail="This time slot is already booked")
    
    # Create appointment
    appointment = Appointment(
        user_id=current_user.id,
        user_name=f"{current_user.first_name} {current_user.last_name}",
        user_email=current_user.email,
        user_phone=current_user.phone,
        date=appointment_input.date,
        time=appointment_input.time
    )
    
    appointment_doc = appointment.model_dump()
    appointment_doc['created_at'] = appointment_doc['created_at'].isoformat()
    
    await db.appointments.insert_one(appointment_doc)
    
    # Send confirmation email (non-blocking)
    email_html = generate_appointment_email(
        user_name=f"{current_user.first_name} {current_user.last_name}",
        date=appointment_input.date,
        time=appointment_input.time
    )
    asyncio.create_task(send_email_async(
        recipient_email=current_user.email,
        subject=f"Randevu Onayı - {appointment_input.date} {appointment_input.time}",
        html_content=email_html
    ))
    
    return appointment


@api_router.get("/appointments", response_model=List[Appointment])
async def get_my_appointments(current_user: User = Depends(get_current_user)):
    appointments = await db.appointments.find({"user_id": current_user.id}, {"_id": 0}).sort("date", 1).to_list(1000)
    
    # Convert ISO string to datetime
    for apt in appointments:
        if isinstance(apt.get('created_at'), str):
            apt['created_at'] = datetime.fromisoformat(apt['created_at'])
    
    return appointments


@api_router.get("/appointments/all", response_model=List[Appointment])
async def get_all_appointments(current_user: User = Depends(get_current_user)):
    # Only admin can access
    if current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Admin access required")
    
    appointments = await db.appointments.find({}, {"_id": 0}).sort("date", 1).to_list(1000)
    
    # Convert ISO string to datetime
    for apt in appointments:
        if isinstance(apt.get('created_at'), str):
            apt['created_at'] = datetime.fromisoformat(apt['created_at'])
    
    return appointments


@api_router.get("/appointments/availability/{date}")
async def get_availability(date: str):
    """Get booked time slots for a specific date"""
    appointments = await db.appointments.find({"date": date}, {"_id": 0, "time": 1}).to_list(1000)
    booked_times = [apt["time"] for apt in appointments]
    return {"date": date, "booked_times": booked_times}


@api_router.delete("/appointments/{appointment_id}")
async def delete_appointment(appointment_id: str, current_user: User = Depends(get_current_user)):
    appointment = await db.appointments.find_one({"id": appointment_id})
    
    if not appointment:
        raise HTTPException(status_code=404, detail="Appointment not found")
    
    # Only the owner or admin can delete
    if appointment["user_id"] != current_user.id and current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Not authorized to delete this appointment")
    
    await db.appointments.delete_one({"id": appointment_id})
    
    return {"message": "Appointment deleted successfully"}


# ============= Root Route =============
@api_router.get("/")
async def root():
    return {"message": "Halı Saha Randevu API"}


# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()