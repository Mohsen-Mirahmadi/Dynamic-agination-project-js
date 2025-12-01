const $ = document;
const items = [
    {id : 1 , name : 'mohsen' , family : 'mirahmadi',} ,
    {id : 2 , name : 'ali' , family : 'hassani',} ,
    {id : 3 , name : 'hassan' , family : 'sanaii',} ,
    {id : 4 , name : 'hossein' , family : 'ghotbi',} ,
    {id : 5 , name : 'sajad' , family : 'molaie',} ,

    {id : 6 , name : 'mohammad' , family : 'zibaie',} ,
    {id : 7 , name : 'jaefar' , family : 'karimi',} ,
    {id : 8 , name : 'reza' , family : 'mohebi',} ,
    {id : 9 , name : 'taghi' , family : 'cnaiy',} ,
    {id : 10 , name : 'naghi' , family : 'maemoli',} ,

    {id : 11 , name : 'mojtaba' , family : 'nikonejad',} ,
    {id : 12 , name : 'mehdi' , family : 'ghasemi',} ,
    {id : 13 , name : 'shayan' , family : 'hassani',} ,
    {id : 14 , name : 'aria' , family : 'eilami',} ,
    {id : 15 , name : 'korosh' , family : 'yaghmaei',} ,

    {id : 16 , name : 'sepideh' , family : 'jafary',} ,
]
let listItem = $.querySelector('#list')
let pageNumber = $.querySelector('#pagination')
let currentPage = 1;
let rows = 5 ;
function displayItmes(item , wraper , rowsPerPeage , page){
    let end = rowsPerPeage * page;
    let start = end - rowsPerPeage;
    let arryList = item.slice(start , end)
    arryList.forEach(function(model){
        let divElem = $.createElement('div')
        divElem.classList.add('item')
        divElem.innerHTML = model.name + ' ' + model.family;
        wraper.append(divElem)
    })
}
function numberPages(item , wraper , rowsPerPeage , page){
    let conter = Math.ceil((item.length / rowsPerPeage))
    for(let i = 1 ; i <= conter ; i++){
        let btnElem = $.createElement('button');
        btnElem.innerHTML = i;
        btnElem.value = i;
        if(i == page){
            btnElem.classList.add('active')
            displayItmes(items , listItem , rows , currentPage)
        }
        btnElem.addEventListener('click' , function(){
            page = btnElem.value;
            listItem.innerHTML = '';
            let allbtn = wraper.querySelectorAll('button')
            allbtn.forEach(function(b){
                b.classList.remove('active')
            })
            btnElem.classList.add('active')
            displayItmes(items , listItem , rows , page)
        })
        wraper.append(btnElem)
    }
    
}
numberPages(items , pageNumber , rows , currentPage)



