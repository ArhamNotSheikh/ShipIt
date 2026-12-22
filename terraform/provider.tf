terraform{
    required_providers{
        aws={
            source="hasicorp/aws"
            version="~>5.0"
        }
        
        required_version=">=1.2"
    }
}

provider "aws" {
    region="us-east-1"
}