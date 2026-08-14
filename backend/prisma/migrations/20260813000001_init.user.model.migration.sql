-- Migration: init.user.model
-- Created: 2026-08-13T00:00:00Z
-- Purpose: Create the User model for Matripuntos authentication.

-- Create the User table
CREATE TABLE "User" (
    id         TEXT NOT NULL,
    name       TEXT NOT NULL,
    email      TEXT NOT NULL UNIQUE,
    passwordHash TEXT NOT NULL,
    userCode   TEXT NOT NULL UNIQUE,
    createdAt  TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updatedAt  TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "User_pkey" PRIMARY KEY (id)
);

-- Create indexes for unique constraints (already covered by UNIQUE, but explicit)
CREATE INDEX "User_email_idx" ON "User"(email);
CREATE INDEX "User_userCode_idx" ON "User"(userCode);

-- Comment: Email is normalized before insertion (trim + lowercase) in the AuthService.
-- Comment: userCode is generated cryptographically securely (6 uppercase alphanumeric chars).
-- Comment: passwordHash is never stored in plain text; always hashed with Argon2id.

-- Enable UUID extension if needed (standard PostgreSQL)
-- CREATE EXTENSION IF NOT EXISTS "uuid-extension";