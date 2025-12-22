// convert.js

const fs = require('fs');
const path = require('path');

// Use the correct import based on the version of marked
const { marked } = require('marked'); // For v1.x and above
// const marked = require('marked'); // Use this if you're on v0.7.x or lower

const markdownFilePath = process.argv[2];
const htmlOutputPath = process.argv[3] || 'output.html';

if (!markdownFilePath) {
  console.error('Please provide a Markdown file path as the first argument.');
  process.exit(1);
}

const convertMarkdownToHtml = (inputFilePath, outputFilePath) => {
  fs.readFile(inputFilePath, 'utf8', (err, data) => {
    if (err) {
      console.error(`Error reading ${inputFilePath}:`, err);
      return;
    }

    // Convert Markdown to HTML
    const htmlContent = marked(data);

    // Write HTML to output file
    fs.writeFile(outputFilePath, htmlContent, (err) => {
      if (err) {
        console.error(`Error writing to ${outputFilePath}:`, err);
        return;
      }
      console.log(`Converted ${inputFilePath} to ${outputFilePath}`);
    });
  });
};

// Run the conversion
convertMarkdownToHtml(markdownFilePath, htmlOutputPath);