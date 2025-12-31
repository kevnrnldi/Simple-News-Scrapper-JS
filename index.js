import puppeteer from "puppeteer";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const url = "https://gamebrott.com/berita/"
const dataPath = path.join(__dirname, "data", 'data.json')


 function saveData (data) {
                try {
                    fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
                    console.log("Data berhasil disimpan ke " , dataPath);
                } catch (e) {
                    console.log("error : ", e)
                }
            }


const main = async () => {
    let browser;
        try {
        browser = await puppeteer.launch({headless: true});

        const page = await browser.newPage();


        await page.goto(url, {waitUntil: "domcontentloaded"});
            try {
                await page.waitForSelector("article.jeg_post", {timeout: 10000});
            } catch (e) {
                console.log("website lambat atau belum ada update terbaru");
                return;
            }

            // ambil artikel
            const allArticle = await page.evaluate(() => {
                const articles = document.querySelectorAll("article.jeg_post");
                 return Array.from(articles).slice(0, 5).map((article) => {
                const linkElement = article.querySelector("h3.jeg_post_title a");


                const title = linkElement?.textContent?.trim();
                const url = linkElement?.href;
                
                return {
                    title,
                    url
            }
        })
    })  
        
        saveData(allArticle);
        console.log("jumlah data : ", allArticle.length)
    } catch (e) {
        console.log('terjadi error : ',e)
    } finally {
        if(browser) await browser.close();
        }   
    }

main()

setInterval(() => {
    main()
},100000)