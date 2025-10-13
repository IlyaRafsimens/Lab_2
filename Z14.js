function isCircleSorted(arr) {
  if(arr.length <= 1) return true;
  let disorderCount = 0;
  
  for (let i = 0; i < arr.length; i++) {
        const current = arr[i];
        const next = arr[(i + 1) % arr.length]; 
    if (current > next) 
      {
        disorderCount++;
      }
    
    if (disorderCount > 1) return false;
    }
  return true;
  }