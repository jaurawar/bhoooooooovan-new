#!/bin/bash

# BhoovanMart Git Push Helper
# Run this script after you have installed Git.

echo "Initializing Git Repository..."
git init

echo "Adding all files..."
git add .

echo "Committing..."
git commit -m "Initial commit of BhoovanMart - Swadeshi E-commerce Platform"

echo "Renaming branch to main..."
git branch -M main

echo "Adding Remote: https://github.com/jaurawar/bhoooooooovan-new.git"
git remote add origin https://github.com/jaurawar/bhoooooooovan-new.git

echo "Pushing to GitHub..."
git push -u origin main
