Terminal 1 — Backend

cd "C:\Users\Shyam A\Downloads\voyage IQ (1)\backend"
.\venv\Scripts\Activate.ps1
uvicorn api:app --host 127.0.0.1 --port 8000

--------------------------------------------------------------
Terminal 2 — Frontend

cd "C:\Users\Shyam A\Downloads\voyage IQ (1)\frontend"
npm run dev