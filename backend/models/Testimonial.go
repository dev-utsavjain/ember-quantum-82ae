package models

type Testimonial struct {
	ID        uint    `json:"id" gorm:"primaryKey"`
	Name      string  `json:"name"`
	Role      string  `json:"role"`
	Company   string  `json:"company"`
	Content   string  `json:"content"`
	ProjectID *uint   `json:"project_id"`
	Project   Project `json:"project" gorm:"foreignKey:ProjectID"`
	CreatedAt string  `json:"created_at"`
	UpdatedAt string  `json:"updated_at"`
}