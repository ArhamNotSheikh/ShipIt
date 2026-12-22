resource "aws_instance" "site" {
    ami="user_data.ami.ubuntu.id"
    instance_type="t3.micro"

    tags={
        name="shiftit app"
    }
}