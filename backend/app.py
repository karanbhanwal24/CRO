from flask import Flask,request,jsonify
import requests
from bs4 import BeautifulSoup

app=Flask(__name__)

def audit(url):
    html=requests.get(url,timeout=10,headers={"User-Agent":"Mozilla/5.0"}).text
    soup=BeautifulSoup(html,"html.parser")
    title=soup.title.string if soup.title else ""
    imgs=len(soup.find_all("img"))
    products=len(soup.select('a[href*="/products/"]'))
    atc=len(soup.find_all(string=lambda s:s and "add to cart" in s.lower()))
    rec=[]
    if atc==0:
        rec.append({"opportunity":"Improve Add to Cart visibility",
                    "evidence":"No visible 'Add to Cart' text found on homepage",
                    "impact":9,"confidence":8,"effort":3})
    if imgs<5:
        rec.append({"opportunity":"Increase visual merchandising",
                    "evidence":f"Only {imgs} images detected",
                    "impact":6,"confidence":7,"effort":2})
    if products<4:
        rec.append({"opportunity":"Feature more products",
                    "evidence":f"{products} product links detected",
                    "impact":7,"confidence":6,"effort":2})
    for r in rec:
        r["priority"]=round(r["impact"]*r["confidence"]/r["effort"],2)
        r["experiment"]={
            "hypothesis":f"If {r['opportunity'].lower()}, conversion rate should improve.",
            "primary_kpi":"Conversion Rate",
            "duration":"14 days"
        }
    rec=sorted(rec,key=lambda x:x["priority"],reverse=True)
    return {
        "title":title,
        "evidence":{
            "images":imgs,
            "product_links":products,
            "homepage_add_to_cart_mentions":atc
        },
        "recommendations":rec,
        "competitor_comparison":"Placeholder: crawl a second URL and compare evidence."
    }

@app.post("/audit")
def run():
    return jsonify(audit(request.json["url"]))

if __name__=="__main__":
    app.run(debug=True)
