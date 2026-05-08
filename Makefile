
push:
	@echo "Adding all changes to git..."
	@git add .
	@echo "Committing changes..."
	@git commit -m "$(m)"
	@echo "Pushing to remote repository..."
	@git push

init:
	@echo "Pulling latest changes from remote repository..."
	@git pull origin main
	@echo "Latest changes pulled from remote repository."
	@echo "Installing dependencies..."
	@npm install
	@echo "Dependencies installed successfully."

run-auth:
	@echo "Starting authentication service..."
	@cd Auth_System && npm install && npm run dev

run-adapter:
	@echo "Starting adapter service..."
	cd Adapter_System && npm install && npm run dev

run-student:
	@echo "Starting student service..."
	@cd Student_System && npm install && npm run dev
