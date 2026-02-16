package models

import (
	"gorm.io/gorm"
)

type Category struct {
	gorm.Model
	Name        string    `gorm:"type:varchar(100);not null" json:"name"`
	Slug        string    `gorm:"type:varchar(100);unique;not null" json:"slug"`
	Description string    `gorm:"type:text" json:"description"`
	Projects    []Project `gorm:"foreignKey:CategoryID" json:"projects,omitempty"`
}

func (Category) TableName() string {
	return "categories"
}
