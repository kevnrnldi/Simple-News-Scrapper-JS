import path from 'path';
import fs from 'fs';
import http from 'http';
import { fileURLToPath } from 'url';
import { json } from 'stream/consumers';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const host = 'localhost';
const port = 3000;

const dataPath = path.join(__dirname, 'data', 'data.json');
const htmlPath = path.join(__dirname, 'index.html');

const requestListener = function(req, res) {

    const myUrl = new URL(req.url, `http://${req.headers.host}`);

    const keyword = myUrl.searchParams.get('cari');
    // const url = req.url;
    console.log(`Permintaan masuk ke URL: ${myUrl}`);

    if(myUrl.pathname === '/') {
        fs.readFile(dataPath, 'utf8', (err, data) => {
            if(err){
                console.log('data error : ', err);
                res.writeHead(500);
                res.end('Internal Server Error');
                return;
            }
            const jsonData = JSON.parse(data);
            let panggilData  = jsonData;
            if(keyword){
                panggilData = jsonData.filter(item => {
                    return item.title.toLowerCase().includes(keyword.toLowerCase());
                })
            }
            let listItemsHTML = '';
            panggilData.forEach(item => {
                listItemsHTML += `<li><a href="${item.url}" target="_blank">${item.title}</a></li>`;
            });
            
            // res.writeHead(200, {'Content-Type': 'text/html'});
            // let html = '<h1>Data Artikel</h1>';
            // html += '<ul style="list-style-type: none; padding: 0; margin: 0">';
            // jsonData.forEach(item => {
            //     html += `<li><h3>${item.title}</h3></li>`;
            //     html += `<li><a href="${item.url}"><button>Read More</button></a></li>`;
            // });
            // html += '</ul>';
            // res.end(html);
            fs.readFile(htmlPath, 'utf8', (err, htmlTemplate) => {
                if(err){
                res.writeHead(500);
                res.end('Internal Server Error');
                return;
                }
                const finalHtml = htmlTemplate.replace(``, listItemsHTML);
                res.writeHead(200, {'Content-Type': 'text/html'});
                res.end(finalHtml);
                
                
                
                
                
            });
        });
      }  else {
                res.writeHead(404);
                 res.end('<h1>404 Not Found</h1>');
                }
    }


const server = http.createServer(requestListener);
server.listen(port, host, () => {
    console.log(`Server berjalan di http://${host}:${port}`);
});