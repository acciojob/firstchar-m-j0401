function firstChar(text) {
  // your code here
	let ans=''
	let cnt=0;
	for(let t of text)
		{
			if(t!=' ')
			{
				ans=t;
				break;
			}
			else
			{
				cnt++;
			}
		}
	if(cnt===text.length)
	{
		ans=' ';
	}
	console.log(ans);
}

// Do not change the code below
//Uncomment the following line to show the prompt popup
//const text = prompt("Enter text:");
alert(firstChar(text));
