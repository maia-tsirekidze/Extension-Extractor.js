// Extension Extractor
// Given a string representing a filename, return the extension of the file.

// The extension is the part of the filename that comes after the last period (.).
// If the filename does not contain a period or ends with a period, return "none".
// The extension should be returned as-is, preserving case.
function getExtension(filename) {
   
   let dot = filename.split('.')
  
   
  if (filename.length == 0 || dot.length == 1 ){
    return 'none'
  }
 let result = dot.pop()
 if (result.length == 0  ){
    return 'none'
  }
  return result;
}
console.log(getExtension("README."))
