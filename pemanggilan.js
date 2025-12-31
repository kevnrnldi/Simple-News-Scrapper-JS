import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dataPath = path.join(__dirname, 'data', 'data.json');


const main = () =>  {
        fs.readFile(dataPath, 'utf8', (err, data) => {
            if (err) {
                console.log('error : ', err);
            } else {
                const jsonData = JSON.parse(data);
                console.log(jsonData);


                let htmlString = '<ul id = "data">'
                
                jsonData.forEach(item => {
                    htmlString = '<li><h3>' + item.title + '</h3></li>' + '<li><a href="' + item.url + '"><button>Read More</button></a></li>' + htmlString;
                });
                htmlString += '</ul>'


            }
        })


    } 


main()