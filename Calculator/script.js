const form=document.querySelector('form')
// console.log(form)

form.addEventListener('submit',function(e)
{
e.preventDefault();
const height=parseInt(document.querySelector('#h').value)
const weight=parseInt(document.querySelector('#w').value)
const result=document.querySelector('h2')
if(height==='' || height<0 || isNaN(height))
{
result.innerHTML=`Enter a valid number`;
}
 else if(weight==='' || weight<0 || isNaN(weight))
{
result.innerHTML=`Enter a valid number`;
}else
{
    const bmi=(weight/(height*height).toFixed(2))
    result.innerHTML=`<span>${bmi}</span>`
}
})