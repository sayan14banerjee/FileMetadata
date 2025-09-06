# File Metadata Microservice

This is a full stack JavaScript application that provides a File Metadata Microservice. It allows users to upload files and returns metadata about the uploaded files, including the file name, type, and size.

## Project Structure

```
file-metadata-microservice
├── server
│   ├── controllers
│   │   └── fileController.js
│   ├── middleware
│   │   └── multerConfig.js
│   ├── routes
│   │   └── fileRoutes.js
│   ├── views
│   │   └── index.html
│   ├── public
│   │   └── css
│   │       └── style.css
│   └── index.js
├── client
│   ├── src
│   │   └── app.js
│   └── public
│       ├── index.html
│       └── css
│           └── style.css
├── package.json
└── README.md
```

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```
   cd file-metadata-microservice
   ```

3. Install the dependencies:
   ```
   npm install
   ```

## Usage

1. Start the server:
   ```
   npm start
   ```

2. Open your browser and go to `http://localhost:3000` to access the file upload interface.

3. Use the form to upload a file. The server will respond with the file's metadata in JSON format.

## Technologies Used

- Node.js
- Express.js
- Multer (for file uploads)
- CORS (for cross-origin requests)

## Contributing

Feel free to submit issues or pull requests for improvements or bug fixes. 

## License

This project is licensed under the MIT License.# FileMetadata
