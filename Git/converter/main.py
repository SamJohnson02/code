import os
from PIL import Image

def convert_to_jpg(source_dir, dest_dir):
    # Ensure the destination directory exists
    if not os.path.exists(dest_dir):
        os.makedirs(dest_dir)

    # Loop through all files in the source directory
    for filename in os.listdir(source_dir):
        # Get the file path
        file_path = os.path.join(source_dir, filename)
        
        # Open the image file
        with Image.open(file_path) as img:
            # Convert the image to RGB (necessary for converting to JPG)
            img = img.convert('RGB')
            
            # Create the new filename with .jpg extension
            base_filename = os.path.splitext(filename)[0]
            new_filename = base_filename + '.jpg'
            new_file_path = os.path.join(dest_dir, new_filename)
            
            # Save the image as a JPG
            img.save(new_file_path, 'JPEG')
            print(f"Converted {filename} to {new_filename}")

# Define source and destination directories
source_directory = '/Users/samjohnson/Code/SourceXY'
destination_directory = f'/Users/samjohnson/Code/DestinationXY'

# Call the conversion function
convert_to_jpg(source_directory, destination_directory)
