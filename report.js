
function showFood(food) {
  const detail = document.getElementById("food-detail");

  const foods = {
    champon: {
      name: "長崎ちゃんぽん",
      text: "長崎県を代表する郷土料理。野菜や魚介類、お肉などを炒め、特製スープと麺を合わせたボリューム満点の料理です。"
    },
    toruko: {
      name: "トルコライス",
      text: "ピラフ、ナポリタン、とんかつにデミグラスソースやカレーがかかった、長崎生まれのご当地グルメです。お店ごとに組み合わせやソースが違うので、食べ比べも楽しめます。"
    },
    hatoshi: {
      name: "ハトシ",
      text: "明治時代に中国（広東）から長崎へ伝わった料理で、「ハトシ」は広東語で「エビのトースト」を意味します。外はカリッと軽く、中はエビの旨みがぎゅっと詰まっていて、食べ歩きにもぴったりです。"
    },
    milkseki: {
      name: "ミルクセーキ",
      text: "優しい甘さとひんやりシャリシャリした口あたりで、昔から地元の喫茶店で愛されている定番スイーツです。"
    }
  };

  detail.innerHTML =
    "<h3>" + foods[food].name + "</h3>" +
    "<p>" + foods[food].text + "</p>";

  detail.style.display = "block";

  detail.scrollIntoView({
    behavior: "smooth",
    block: "nearest"
  });
}
