provider "aws" {
  region = "us-east-1"
}

resource "aws_vpc" "main" {
  cidr_block = "10.0.0.0/16"
}

resource "aws_subnet" "public" {
  vpc_id     = aws_vpc.main.id
  cidr_block = "10.0.1.0/24"
}

resource "aws_security_group" "web" {
  vpc_id = aws_vpc.main.id
}

resource "aws_instance" "web" {
  ami                    = "ami-0abcdef1234567890"
  instance_type          = "t3.micro"
  subnet_id              = aws_subnet.public.id
  vpc_security_group_ids = [aws_security_group.web.id]
}

resource "aws_s3_bucket" "assets" {
  bucket = "example-assets-bucket"
}

resource "aws_db_instance" "db" {
  identifier        = "example-db"
  engine            = "postgres"
  instance_class    = "db.t3.micro"
  allocated_storage = 20
  vpc_security_group_ids = [aws_security_group.web.id]
}
