#!/usr/bin/env python3
def login(username, password):
    if username == "admin" and password == "secret":
        return {"status": "success", "token": "fake-jwt-token"}
    return {"status": "error", "message": "Invalid credentials"}

def logout(session_id):
    return {"status": "success", "message": "Logged out"}

def register(username, password, email):
    return {"status": "success", "message": "User registered"}
