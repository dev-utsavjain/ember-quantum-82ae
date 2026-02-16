package handlers

import (
	"encoding/json"
	"net/http"

	"backend/db"
	"backend/models"
	"backend/utils"
	"backend/views"
)

func HandleContact(w http.ResponseWriter, r *http.Request) {
	var req views.ContactRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		utils.SendError(w, "Invalid request body", http.StatusBadRequest)
		return
	}

	if utils.IsEmpty(req.Name) || utils.IsEmpty(req.Email) || utils.IsEmpty(req.Message) {
		utils.SendError(w, "Name, email, and message are required", http.StatusBadRequest)
		return
	}

	if !utils.IsValidEmail(req.Email) {
		utils.SendError(w, "Invalid email format", http.StatusBadRequest)
		return
	}

	contact := models.Contact{
		Name:    req.Name,
		Email:   req.Email,
		Subject: req.Subject,
		Message: req.Message,
	}

	if err := db.DB.Create(&contact).Error; err != nil {
		utils.SendError(w, "Failed to save contact message", http.StatusInternalServerError)
		return
	}

	utils.SendSuccess(w, map[string]interface{}{
		"message": "Contact message sent successfully",
	})
}
