function updateCategory(pref, category, weight){

 const item = pref.categories.find(c => c.category === category)

 if(item){
   item.score += weight
 }else{
   pref.categories.push({
     category,
     score: weight
   })
 }

}