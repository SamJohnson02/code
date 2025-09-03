#!/bin/bash

encrypt_file() {
    echo -n "Enter a password for encryption: "
    read -s password
    echo
    openssl enc -aes-256-cbc -salt -in "$1" -out "$1.enc" -pass pass:$password
    echo "File '$1' encrypted as '$1.enc'."
}

decrypt_file() {
    echo -n "Enter the decryption password: "
    read -s password
    echo
    openssl enc -d -aes-256-cbc -in "$1" -out "${1%.enc}" -pass pass:$password
    echo "File '$1' decrypted as '${1%.enc}'."
}

if [ "$#" -ne 2 ]; then
    echo "Usage: $0 <file> <e/d>"
    exit 1
fi

case "$2" in
    "e")
        encrypt_file "$1"
        ;;
    "d")
        decrypt_file "$1"
        ;;
    *)
        echo "Invalid option. Use 'e' to encrypt or 'd' to decrypt."
        exit 1
        ;;
esac

#./encrypt.sh word.txt e (encrypt)
#./encrypt.sh word.txt.enc d (decrypt)
#5

