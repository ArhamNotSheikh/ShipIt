terraform {
  backend "s3" {
    bucket       = "shipit-tf-state-8e0c20675fa7286c1014ae5ce7"
    key          = "shipit/terraform.tfstate"
    region       = "us-east-1"
    encrypt      = true
    use_lockfile = true
  }
}

