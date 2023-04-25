'use strict'

const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const inputFilePath = 'src/assets/icons/logo.png';
const outputDirectory = 'src/assets/icons';

const sizes = [72, 96, 128, 144, 152, 192, 384, 512];

sizes.forEach((size) => {
  sharp(inputFilePath)
    .resize(size, size)
    .toFile(path.join(outputDirectory, `icon-${size}x${size}.png`))
    .then(() => {
      console.log(`Generated icon-${size}x${size}.png`);
    })
    .catch((error) => {
      console.error(`Error generating icon-${size}x${size}.png:`, error);
    });
});
